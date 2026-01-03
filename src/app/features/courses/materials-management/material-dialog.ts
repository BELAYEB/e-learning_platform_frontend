import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { MaterialService, MaterialRequest } from '../../../core/services/material.service';

export interface MaterialDialogData {
  courseId: number;
}

@Component({
  selector: 'app-material-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './material-dialog.html',
  styleUrl: './material-dialog.scss'
})
export class MaterialDialog implements OnInit {
  materialForm!: FormGroup;
  loading = signal(false);
  materialTypes = ['PDF', 'VIDEO', 'DOCUMENT'];

  constructor(
    private fb: FormBuilder,
    private materialService: MaterialService,
    private toastr: ToastrService,
    public dialogRef: MatDialogRef<MaterialDialog>,
    @Inject(MAT_DIALOG_DATA) public data: MaterialDialogData
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Initialize form
   */
  initForm(): void {
    this.materialForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      storagePath: ['', [Validators.required]],
      type: ['PDF', [Validators.required]]
    });
  }

  /**
   * Submit form
   */
  onSubmit(): void {
    if (this.materialForm.invalid) {
      this.markFormGroupTouched(this.materialForm);
      return;
    }

    this.loading.set(true);
    const formValue = this.materialForm.value;
    const materialData: MaterialRequest = {
      courseId: this.data.courseId,
      title: formValue.title,
      storagePath: formValue.storagePath,
      type: formValue.type
    };

    this.materialService.createMaterial(this.data.courseId, materialData).subscribe({
      next: () => {
        this.toastr.success('Material uploaded successfully', 'Success');
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.toastr.error('Failed to upload material', 'Error');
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
    const control = this.materialForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }
}
