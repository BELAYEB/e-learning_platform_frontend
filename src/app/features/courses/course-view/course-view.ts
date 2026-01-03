import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { CourseService, CourseResponse } from '../../../core/services/course.service';
import { AssignmentService, AssignmentResponse } from '../../../core/services/assignment.service';
import { MaterialService, MaterialResponse } from '../../../core/services/material.service';
import { EnrollmentService } from '../../../core/services/enrollment.service';
import { AuthService } from '../../../core/auth/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-course-view',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatChipsModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatTableModule
  ],
  templateUrl: './course-view.html',
  styleUrl: './course-view.scss'
})
export class CourseView implements OnInit {
  loading = signal(false);
  course = signal<CourseResponse | null>(null);
  assignments = signal<AssignmentResponse[]>([]);
  materials = signal<MaterialResponse[]>([]);
  isEnrolled = signal(false);
  courseId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private assignmentService: AssignmentService,
    private materialService: MaterialService,
    private enrollmentService: EnrollmentService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.courseId = parseInt(id);
      this.loadCourseData();
    } else {
      this.router.navigate(['/dashboard']);
    }
  }

  get user() {
    return this.authService.getCurrentUser();
  }

  get isStudent(): boolean {
    return this.user?.role === 'STUDENT';
  }

  get isTutor(): boolean {
    return this.user?.role === 'TUTOR';
  }

  get isAdmin(): boolean {
    return this.user?.role === 'ADMIN';
  }

  /**
   * Load all course data
   */
  loadCourseData(): void {
    this.loading.set(true);

    this.courseService.getCourseById(this.courseId).subscribe({
      next: (course) => {
        this.course.set(course);
        this.loadAssignments();
        this.loadMaterials();
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load course', 'Error');
        console.error('Error loading course:', error);
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      }
    });
  }

  /**
   * Load course assignments
   */
  loadAssignments(): void {
    this.assignmentService.getAssignmentsByCourse(this.courseId).subscribe({
      next: (assignments) => {
        this.assignments.set(assignments);
      },
      error: (error) => {
        console.error('Error loading assignments:', error);
      }
    });
  }

  /**
   * Load course materials
   */
  loadMaterials(): void {
    this.materialService.getMaterialsByCourse(this.courseId).subscribe({
      next: (materials) => {
        this.materials.set(materials);
      },
      error: (error) => {
        console.error('Error loading materials:', error);
      }
    });
  }

  /**
   * Enroll in course
   */
  enrollInCourse(): void {
    const studentId = this.user?.id;
    if (!studentId) return;

    this.enrollmentService.enrollStudent(this.courseId, { studentId }).subscribe({
      next: () => {
        this.toastr.success('Successfully enrolled in course!', 'Success');
        this.isEnrolled.set(true);
      },
      error: (error) => {
        this.toastr.error('Failed to enroll in course', 'Error');
        console.error('Error enrolling:', error);
      }
    });
  }

  /**
   * Navigate to assignment submission
   */
  submitAssignment(assignmentId: number): void {
    this.router.navigate(['/courses', this.courseId, 'assignments', assignmentId, 'submit']);
  }

  /**
   * Download material
   */
  downloadMaterial(materialId: number): void {
    this.toastr.info('Download functionality - Coming soon!', 'Info');
  }

  /**
   * Edit course (Tutor/Admin only)
   */
  editCourse(): void {
    this.router.navigate(['/admin/courses/edit', this.courseId]);
  }

  /**
   * Manage assignments (Tutor only)
   */
  manageAssignments(): void {
    this.router.navigate(['/courses', this.courseId, 'assignments']);
  }

  /**
   * Manage materials (Tutor only)
   */
  manageMaterials(): void {
    this.router.navigate(['/courses', this.courseId, 'materials']);
  }

  /**
   * Navigate back
   */
  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
