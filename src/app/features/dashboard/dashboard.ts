import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/auth/services/auth.service';
import { CourseService, CourseResponse } from '../../core/services/course.service';
import { UserService, UserResponse } from '../../core/services/user.service';
import { AssignmentService, AssignmentResponse } from '../../core/services/assignment.service';
import { EnrollmentService } from '../../core/services/enrollment.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatMenuModule,
    MatToolbarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  loading = signal(false);
  courses = signal<CourseResponse[]>([]);
  users = signal<UserResponse[]>([]);
  assignments = signal<AssignmentResponse[]>([]);

  // Statistics
  stats = signal({
    totalCourses: 0,
    totalStudents: 0,
    totalAssignments: 0,
    enrolledCourses: 0
  });

  constructor(
    private authService: AuthService,
    private courseService: CourseService,
    private userService: UserService,
    private assignmentService: AssignmentService,
    private enrollmentService: EnrollmentService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  get user() {
    return this.authService.getCurrentUser();
  }

  get isAdmin(): boolean {
    return this.user?.role === 'ADMIN';
  }

  get isTutor(): boolean {
    return this.user?.role === 'TUTOR';
  }

  get isStudent(): boolean {
    return this.user?.role === 'STUDENT';
  }

  /**
   * Get current date for template comparisons
   */
  getCurrentDate(): Date {
    return new Date();
  }

  /**
   * Load dashboard data based on user role
   */
  loadDashboardData(): void {
    this.loading.set(true);

    if (this.isAdmin) {
      this.loadAdminData();
    } else if (this.isTutor) {
      this.loadTutorData();
    } else if (this.isStudent) {
      this.loadStudentData();
    }
  }

  /**
   * Load admin dashboard data
   */
  private loadAdminData(): void {
    // Load all users
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.stats.update(s => ({
          ...s,
          totalStudents: users.filter(u => u.role === 'STUDENT').length
        }));
      },
      error: (error) => {
        this.toastr.error('Failed to load users', 'Error');
        console.error('Error loading users:', error);
      }
    });

    // Load all courses
    this.courseService.getAllCourses().subscribe({
      next: (courses) => {
        this.courses.set(courses);
        this.stats.update(s => ({ ...s, totalCourses: courses.length }));
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load courses', 'Error');
        console.error('Error loading courses:', error);
        this.loading.set(false);
      }
    });
  }

  /**
   * Load tutor dashboard data
   */
  private loadTutorData(): void {
    const tutorId = this.user?.id;
    if (!tutorId) return;

    // Load tutor's courses
    this.courseService.getCoursesByTutor(tutorId).subscribe({
      next: (courses) => {
        this.courses.set(courses);
        this.stats.update(s => ({ ...s, totalCourses: courses.length }));

        // Load assignments for first course (if exists)
        if (courses.length > 0) {
          this.loadAssignments(courses[0].id);
        } else {
          this.loading.set(false);
        }
      },
      error: (error) => {
        this.toastr.error('Failed to load courses', 'Error');
        console.error('Error loading courses:', error);
        this.loading.set(false);
      }
    });
  }

  /**
   * Load student dashboard data
   */
  private loadStudentData(): void {
    const studentId = this.user?.id;
    if (!studentId) return;

    // Load enrolled courses
    this.courseService.getAllCourses().subscribe({
      next: (courses) => {
        // In a real app, filter by enrolled courses
        this.courses.set(courses);
        this.stats.update(s => ({ ...s, enrolledCourses: courses.length }));

        // Load assignments for first enrolled course (if exists)
        if (courses.length > 0) {
          this.loadAssignments(courses[0].id);
        } else {
          this.loading.set(false);
        }
      },
      error: (error) => {
        this.toastr.error('Failed to load courses', 'Error');
        console.error('Error loading courses:', error);
        this.loading.set(false);
      }
    });
  }

  /**
   * Load assignments for a course
   */
  private loadAssignments(courseId: number): void {
    this.assignmentService.getAssignmentsByCourse(courseId).subscribe({
      next: (assignments) => {
        this.assignments.set(assignments);
        this.stats.update(s => ({ ...s, totalAssignments: assignments.length }));
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading assignments:', error);
        this.loading.set(false);
      }
    });
  }

  /**
   * Navigate to course details
   */
  viewCourse(courseId: number): void {
    // Navigate to course edit page for now (can create separate details page later)
    if (this.isAdmin || this.isTutor) {
      this.router.navigate(['/admin/courses/edit', courseId]);
    } else {
      this.toastr.info('Course details page - Coming soon!', 'Info');
    }
  }

  /**
   * Create new course (Admin/Tutor only)
   */
  createCourse(): void {
    this.router.navigate(['/admin/courses/new']);
  }

  /**
   * Manage users (Admin only)
   */
  manageUsers(): void {
    this.router.navigate(['/admin/users']);
  }

  /**
   * View assignment details
   */
  viewAssignment(assignmentId: number): void {
    this.toastr.info('Assignment details page - Coming soon!', 'Info');
  }

  /**
   * Enroll in course (Student only)
   */
  enrollInCourse(courseId: number): void {
    const studentId = this.user?.id;
    if (!studentId) return;

    this.enrollmentService.enrollStudent(courseId, { studentId }).subscribe({
      next: () => {
        this.toastr.success('Successfully enrolled in course!', 'Success');
        this.loadDashboardData();
      },
      error: (error) => {
        this.toastr.error('Failed to enroll in course', 'Error');
        console.error('Error enrolling:', error);
      }
    });
  }

  /**
   * Logout user
   */
  logout(): void {
    this.authService.logout();
    this.toastr.info('Logged out successfully', 'Info');
    this.router.navigate(['/auth/login']);
  }
}
