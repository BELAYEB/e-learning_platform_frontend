import { Component, Inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserService, UserResponse, UserUpdateRequest } from '../../../core/services/user.service';
import { ToastrService } from 'ngx-toastr';

export interface UserDialogData {
  mode: 'create' | 'edit';
  user?: UserResponse;
}

@Component({
  selector: 'app-user-dialog',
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
  template: `
    <h2 mat-dialog-title>{{ isEditMode ? 'Edit User' : 'Create New User' }}</h2>

    <mat-dialog-content>
      <form [formGroup]="userForm" class="user-form">
        <mat-form-field class="full-width">
          <mat-label>Username</mat-label>
          <input matInput formControlName="username" placeholder="Enter username">
          @if (userForm.get('username')?.hasError('required') && userForm.get('username')?.touched) {
            <mat-error>Username is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field class="full-width">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="Enter email">
          @if (userForm.get('email')?.hasError('required') && userForm.get('email')?.touched) {
            <mat-error>Email is required</mat-error>
          }
          @if (userForm.get('email')?.hasError('email') && userForm.get('email')?.touched) {
            <mat-error>Invalid email format</mat-error>
          }
        </mat-form-field>

        @if (!isEditMode) {
          <mat-form-field class="full-width">
            <mat-label>Password</mat-label>
            <input matInput type="password" formControlName="password" placeholder="Enter password">
            @if (userForm.get('password')?.hasError('required') && userForm.get('password')?.touched) {
              <mat-error>Password is required</mat-error>
            }
            @if (userForm.get('password')?.hasError('minlength') && userForm.get('password')?.touched) {
              <mat-error>Password must be at least 6 characters</mat-error>
            }
          </mat-form-field>
        }

        <mat-form-field class="full-width">
          <mat-label>Role</mat-label>
          <mat-select formControlName="role">
            <mat-option value="ADMIN">Admin</mat-option>
            <mat-option value="TUTOR">Tutor</mat-option>
            <mat-option value="STUDENT">Student</mat-option>
          </mat-select>
          @if (userForm.get('role')?.hasError('required') && userForm.get('role')?.touched) {
            <mat-error>Role is required</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()" [disabled]="loading()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSubmit()" [disabled]="loading() || userForm.invalid">
        @if (loading()) {
          <mat-spinner diameter="20"></mat-spinner>
        } @else {
          {{ isEditMode ? 'Update' : 'Create' }}
        }
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .user-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      min-width: 400px;
      padding: 20px 0;
    }

    .full-width {
      width: 100%;
    }

    mat-dialog-content {
      max-height: 60vh;
      overflow-y: auto;
    }

    mat-dialog-actions {
      padding: 16px 24px;
      margin: 0;
      gap: 8px;
    }

    mat-spinner {
      margin: 0 auto;
    }
  `]
})
export class UserDialog implements OnInit {
  userForm!: FormGroup;
  loading = signal(false);
  isEditMode: boolean = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private toastr: ToastrService,
    private dialogRef: MatDialogRef<UserDialog>,
    @Inject(MAT_DIALOG_DATA) public data: UserDialogData
  ) {
    this.isEditMode = data.mode === 'edit';
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  /**
   * Initialize form with validation
   */
  private initializeForm(): void {
    if (this.isEditMode && this.data.user) {
      // Edit mode - no password required
      this.userForm = this.fb.group({
        username: [this.data.user.username, [Validators.required]],
        email: [this.data.user.email, [Validators.required, Validators.email]],
        role: [this.data.user.role, [Validators.required]]
      });
    } else {
      // Create mode - password required
      this.userForm = this.fb.group({
        username: ['', [Validators.required]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        role: ['STUDENT', [Validators.required]]
      });
    }
  }

  /**
   * Submit form
   */
  onSubmit(): void {
    if (this.userForm.invalid) {
      this.markFormGroupTouched(this.userForm);
      return;
    }

    this.loading.set(true);

    if (this.isEditMode && this.data.user) {
      // Update user - prepare data without password
      const updateData: UserUpdateRequest = {
        username: this.userForm.value.username,
        email: this.userForm.value.email,
        role: this.userForm.value.role
      };

      this.userService.updateUser(this.data.user.id, updateData).subscribe({
        next: () => {
          this.toastr.success('User updated successfully', 'Success');
          this.dialogRef.close(true);
        },
        error: (error: Error) => {
          this.loading.set(false);
          this.toastr.error('Failed to update user', 'Error');
          console.error('Error updating user:', error);
        }
      });
    } else {
      // Create user (via register endpoint)
      this.userService.registerUser(this.userForm.value).subscribe({
        next: () => {
          this.toastr.success('User created successfully', 'Success');
          this.dialogRef.close(true);
        },
        error: (error: Error) => {
          this.loading.set(false);
          this.toastr.error('Failed to create user', 'Error');
          console.error('Error creating user:', error);
        }
      });
    }
  }

  /**
   * Cancel and close dialog
   */
  onCancel(): void {
    this.dialogRef.close(false);
  }

  /**
   * Mark all form controls as touched
   */
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      formGroup.get(key)?.markAsTouched();
    });
  }
}
