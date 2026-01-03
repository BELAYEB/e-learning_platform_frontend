import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { AssignmentService, AssignmentRequest, AssignmentResponse } from '../../../core/services/assignment.service';

export interface AssignmentDialogData {
  courseId: number;
  assignment?: AssignmentResponse;
}

@Component({
  selector: 'app-assignment-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './assignment-dialog.html',
  styleUrl: './assignment-dialog.scss'
})
export class AssignmentDialog implements OnInit {
  assignmentForm!: FormGroup;
  loading = signal(false);
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private assignmentService: AssignmentService,
    private toastr: ToastrService,
    public dialogRef: MatDialogRef<AssignmentDialog>,
    @Inject(MAT_DIALOG_DATA) public data: AssignmentDialogData
  ) {}

  ngOnInit(): void {
    this.isEditMode = !!this.data.assignment;
    this.initForm();
  }

  /**
   * Initialize form
   */
  initForm(): void {
    this.assignmentForm = this.fb.group({
      title: [this.data.assignment?.title || '', [Validators.required, Validators.minLength(3)]],
      description: [this.data.assignment?.description || '', [Validators.required]],
      dueDate: [this.data.assignment?.dueDate ? new Date(this.data.assignment.dueDate) : '', [Validators.required]],
      maxScore: [this.data.assignment?.maxScore || 100, [Validators.required, Validators.min(1)]]
    });
  }

  /**
   * Submit form
   */
  onSubmit(): void {
    if (this.assignmentForm.invalid) {
      this.markFormGroupTouched(this.assignmentForm);
      return;
    }

    this.loading.set(true);
    const formValue = this.assignmentForm.value;
    const assignmentData: AssignmentRequest = {
      courseId: this.data.courseId,
      title: formValue.title,
      description: formValue.description,
      dueDate: formValue.dueDate.toISOString(),
      maxScore: formValue.maxScore
    };

    if (this.isEditMode) {
      // Update existing assignment
      this.assignmentService.updateAssignment(this.data.courseId, this.data.assignment!.id, assignmentData).subscribe({
        next: () => {
          this.toastr.success('Assignment updated successfully', 'Success');
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.toastr.error('Failed to update assignment', 'Error');
          this.loading.set(false);
        }
      });
    } else {
      // Create new assignment
      this.assignmentService.createAssignment(this.data.courseId, assignmentData).subscribe({
        next: () => {
          this.toastr.success('Assignment created successfully', 'Success');
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.toastr.error('Failed to create assignment', 'Error');
          this.loading.set(false);
        }
      });
    }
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
    const control = this.assignmentForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control?.hasError('min')) {
      return `${fieldName} must be at least ${control.errors?.['min'].min}`;
    }
    return '';
  }
}
