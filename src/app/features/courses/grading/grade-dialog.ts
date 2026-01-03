import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { GradingService, GradeRequest } from '../../../core/services/grading.service';
import { AuthService } from '../../../core/auth/services/auth.service';

export interface GradeDialogData {
  courseId: number;
  submissionId: number;
  maxScore: number;
  currentScore?: number;
  currentFeedback?: string;
}

@Component({
  selector: 'app-grade-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './grade-dialog.html',
  styleUrl: './grade-dialog.scss'
})
export class GradeDialog implements OnInit {
  gradeForm!: FormGroup;
  loading = signal(false);

  constructor(
    private fb: FormBuilder,
    private gradingService: GradingService,
    private authService: AuthService,
    private toastr: ToastrService,
    public dialogRef: MatDialogRef<GradeDialog>,
    @Inject(MAT_DIALOG_DATA) public data: GradeDialogData
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialize form
   */
  initForm(): void {
    this.gradeForm = this.fb.group({
      score: [
        this.data.currentScore ?? '',
        [Validators.required, Validators.min(0), Validators.max(this.data.maxScore)]
      ],
      feedback: [this.data.currentFeedback || '', [Validators.required, Validators.minLength(10)]]
    });
  }

  /**
   * Submit grade
   */
  onSubmit(): void {
    if (this.gradeForm.invalid) {
      this.markFormGroupTouched(this.gradeForm);
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.toastr.error('Please login to grade', 'Error');
      return;
    }

    this.loading.set(true);
    const gradeData: GradeRequest = {
      tutorId: currentUser.id,
      score: this.gradeForm.value.score,
      feedback: this.gradeForm.value.feedback
    };

    this.gradingService.gradeSubmission(this.data.courseId, this.data.submissionId, gradeData).subscribe({
      next: () => {
        this.toastr.success('Submission graded successfully', 'Success');
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.toastr.error('Failed to grade submission', 'Error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Close dialog
   */
  onCancel(): void {
    this.dialogRef.close();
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
   * Get form control error message
   */
  getErrorMessage(fieldName: string): string {
    const control = this.gradeForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('min')) {
      return `${fieldName} must be at least ${control.errors?.['min'].min}`;
    }
    if (control?.hasError('max')) {
      return `${fieldName} cannot exceed ${control.errors?.['max'].max}`;
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }
}
