import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { ToastrService } from 'ngx-toastr';
import { AssignmentService, AssignmentResponse } from '../../../core/services/assignment.service';
import { AuthService } from '../../../core/auth/services/auth.service';
import { AssignmentDialog } from './assignment-dialog';

@Component({
  selector: 'app-assignment-management',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatDialogModule,
    MatToolbarModule,
    MatChipsModule
  ],
  templateUrl: './assignment-management.html',
  styleUrl: './assignment-management.scss'
})
export class AssignmentManagement implements OnInit {
  courseId = signal<number>(0);
  assignments = signal<AssignmentResponse[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['title', 'dueDate', 'maxScore', 'actions'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assignmentService: AssignmentService,
    private authService: AuthService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('courseId');
    if (id) {
      this.courseId.set(+id);
      this.loadAssignments();
    }
  }

  /**
   * Load assignments for course
   */
  loadAssignments(): void {
    this.loading.set(true);
    this.assignmentService.getAssignmentsByCourse(this.courseId()).subscribe({
      next: (data) => {
        this.assignments.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load assignments', 'Error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Open create assignment dialog
   */
  createAssignment(): void {
    const dialogRef = this.dialog.open(AssignmentDialog, {
      width: '600px',
      data: { courseId: this.courseId() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAssignments();
      }
    });
  }

  /**
   * Open edit assignment dialog
   */
  editAssignment(assignment: AssignmentResponse): void {
    const dialogRef = this.dialog.open(AssignmentDialog, {
      width: '600px',
      data: { courseId: this.courseId(), assignment }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadAssignments();
      }
    });
  }

  /**
   * Delete assignment
   */
  deleteAssignment(assignmentId: number): void {
    if (confirm('Are you sure you want to delete this assignment?')) {
      this.assignmentService.deleteAssignment(this.courseId(), assignmentId).subscribe({
        next: () => {
          this.toastr.success('Assignment deleted successfully', 'Success');
          this.loadAssignments();
        },
        error: (error) => {
          this.toastr.error('Failed to delete assignment', 'Error');
        }
      });
    }
  }

  /**
   * View assignment submissions
   */
  viewSubmissions(assignmentId: number): void {
    this.router.navigate(['/courses', this.courseId(), 'assignments', assignmentId, 'submissions']);
  }

  /**
   * Go back to course view
   */
  goBack(): void {
    this.router.navigate(['/courses', this.courseId()]);
  }

  /**
   * Check if assignment is overdue
   */
  isOverdue(dueDate: string): boolean {
    return new Date(dueDate) < new Date();
  }
}
