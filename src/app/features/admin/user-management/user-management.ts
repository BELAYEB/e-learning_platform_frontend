import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UserService, UserResponse } from '../../../core/services/user.service';
import { ToastrService } from 'ngx-toastr';
import { UserDialog } from './user-dialog';

@Component({
  selector: 'app-user-management',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatTooltipModule
  ],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss'
})
export class UserManagement implements OnInit {
  loading = signal(false);
  users = signal<UserResponse[]>([]);
  displayedColumns: string[] = ['id', 'username', 'email', 'role', 'active', 'actions'];

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Load all users
   */
  loadUsers(): void {
    this.loading.set(true);
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load users', 'Error');
        console.error('Error loading users:', error);
        this.loading.set(false);
      }
    });
  }

  /**
   * Open dialog to create new user
   */
  createUser(): void {
    const dialogRef = this.dialog.open(UserDialog, {
      width: '600px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadUsers();
      }
    });
  }

  /**
   * Open dialog to edit user
   */
  editUser(user: UserResponse): void {
    const dialogRef = this.dialog.open(UserDialog, {
      width: '600px',
      data: { mode: 'edit', user }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadUsers();
      }
    });
  }

  /**
   * Delete user
   */
  deleteUser(userId: number): void {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.userService.deleteUser(userId).subscribe({
      next: () => {
        this.toastr.success('User deleted successfully', 'Success');
        this.loadUsers();
      },
      error: (error) => {
        this.toastr.error('Failed to delete user', 'Error');
        console.error('Error deleting user:', error);
      }
    });
  }

  /**
   * Activate user
   */
  activateUser(userId: number): void {
    this.userService.activateUser(userId).subscribe({
      next: () => {
        this.toastr.success('User activated successfully', 'Success');
        this.loadUsers();
      },
      error: (error) => {
        this.toastr.error('Failed to activate user', 'Error');
        console.error('Error activating user:', error);
      }
    });
  }

  /**
   * Deactivate user
   */
  deactivateUser(userId: number): void {
    this.userService.deactivateUser(userId).subscribe({
      next: () => {
        this.toastr.success('User deactivated successfully', 'Success');
        this.loadUsers();
      },
      error: (error) => {
        this.toastr.error('Failed to deactivate user', 'Error');
        console.error('Error deactivating user:', error);
      }
    });
  }

  /**
   * Get role color for chip
   */
  getRoleColor(role: string): string {
    switch (role) {
      case 'ADMIN':
        return '#f44336';
      case 'TUTOR':
        return '#ff9800';
      case 'STUDENT':
        return '#4caf50';
      default:
        return '#9e9e9e';
    }
  }

  /**
   * Navigate back to dashboard
   */
  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
