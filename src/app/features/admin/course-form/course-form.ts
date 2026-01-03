import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CourseService, CourseResponse } from '../../../core/services/course.service';
import { AuthService } from '../../../core/auth/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-course-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './course-form.html',
  styleUrl: './course-form.scss'
})
export class CourseForm implements OnInit {
  courseForm!: FormGroup;
  loading = signal(false);
  isEditMode = signal(false);
  courseId?: number;
  originalTutorId?: number;

  constructor(
    private fb: FormBuilder,
    private courseService: CourseService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.checkEditMode();
  }

  /**
   * Initialize form with validation
   */
  private initializeForm(): void {
    this.courseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      capacity: [30, [Validators.required, Validators.min(1), Validators.max(500)]]
    });
  }

  /**
   * Check if in edit mode and load course data
   */
  private checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode.set(true);
      this.courseId = parseInt(id);
      this.loadCourse(this.courseId);
    }
  }

  /**
   * Load course data for editing
   */
  private loadCourse(id: number): void {
    this.loading.set(true);
    this.courseService.getCourseById(id).subscribe({
      next: (course) => {
        this.originalTutorId = course.tutorId;
        this.courseForm.patchValue({
          title: course.title,
          description: course.description,
          capacity: course.capacity
        });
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
   * Submit form
   */
  onSubmit(): void {
    if (this.courseForm.invalid) {
      this.markFormGroupTouched(this.courseForm);
      return;
    }

    this.loading.set(true);
    const user = this.authService.getCurrentUser();

    if (!user) {
      this.toastr.error('User not authenticated', 'Error');
      this.loading.set(false);
      return;
    }

    // For edit mode, use original tutorId; for create mode, use current user
    const courseData = {
      ...this.courseForm.value,
      tutorId: this.isEditMode() ? this.originalTutorId : user.id
    };

    if (this.isEditMode() && this.courseId) {
      // Update existing course
      this.courseService.updateCourse(this.courseId, courseData).subscribe({
        next: () => {
          this.toastr.success('Course updated successfully', 'Success');
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.loading.set(false);
          this.toastr.error('Failed to update course', 'Error');
          console.error('Error updating course:', error);
        }
      });
    } else {
      // Create new course
      this.courseService.createCourse(courseData).subscribe({
        next: () => {
          this.toastr.success('Course created successfully', 'Success');
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.loading.set(false);
          this.toastr.error('Failed to create course', 'Error');
          console.error('Error creating course:', error);
        }
      });
    }
  }

  /**
   * Get form control error message
   */
  getErrorMessage(fieldName: string): string {
    const control = this.courseForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control?.hasError('min')) {
      return `${fieldName} must be at least ${control.errors?.['min'].min}`;
    }
    if (control?.hasError('max')) {
      return `${fieldName} cannot exceed ${control.errors?.['max'].max}`;
    }
    return '';
  }

  /**
   * Mark all form controls as touched
   */
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      formGroup.get(key)?.markAsTouched();
    });
  }

  /**
   * Navigate back
   */
  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
