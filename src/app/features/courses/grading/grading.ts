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
import { SubmissionService, SubmissionResponse } from '../../../core/services/submission.service';
import { AssignmentService, AssignmentResponse } from '../../../core/services/assignment.service';
import { GradeDialog } from './grade-dialog';

@Component({
  selector: 'app-grading',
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
  templateUrl: './grading.html',
  styleUrl: './grading.scss'
})
export class Grading implements OnInit {
  courseId = signal<number>(0);
  assignmentId = signal<number>(0);
  assignment = signal<AssignmentResponse | null>(null);
  submissions = signal<SubmissionResponse[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['studentId', 'submittedAt', 'score', 'actions'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private submissionService: SubmissionService,
    private assignmentService: AssignmentService,
    private dialog: MatDialog,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('courseId');
    const assignmentId = this.route.snapshot.paramMap.get('assignmentId');

    if (courseId && assignmentId) {
      this.courseId.set(+courseId);
      this.assignmentId.set(+assignmentId);
      this.loadAssignment();
      this.loadSubmissions();
    }
  }

  /**
   * Load assignment details
   */
  loadAssignment(): void {
    this.assignmentService.getAssignmentsByCourse(this.courseId()).subscribe({
      next: (assignments) => {
        const assignment = assignments.find(a => a.id === this.assignmentId());
        if (assignment) {
          this.assignment.set(assignment);
        }
      },
      error: (error) => {
        this.toastr.error('Failed to load assignment', 'Error');
      }
    });
  }

  /**
   * Load submissions for assignment
   */
  loadSubmissions(): void {
    this.loading.set(true);
    this.submissionService.getSubmissionsByAssignment(this.courseId(), this.assignmentId()).subscribe({
      next: (data) => {
        this.submissions.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load submissions', 'Error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Open grade dialog
   */
  gradeSubmission(submission: SubmissionResponse): void {
    const dialogRef = this.dialog.open(GradeDialog, {
      width: '600px',
      data: {
        courseId: this.courseId(),
        submissionId: submission.id,
        maxScore: this.assignment()?.maxScore || 100,
        currentScore: submission.score,
        currentFeedback: submission.feedback
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadSubmissions();
      }
    });
  }

  /**
   * View submission details
   */
  viewSubmission(submission: SubmissionResponse): void {
    this.dialog.open(SubmissionDetailsDialog, {
      width: '700px',
      data: submission
    });
  }

  /**
   * Go back to assignment management
   */
  goBack(): void {
    this.router.navigate(['/courses', this.courseId(), 'assignments']);
  }

  /**
   * Get graded percentage
   */
  getGradedCount(): number {
    return this.submissions().filter(s => s.score !== null && s.score !== undefined).length;
  }

  /**
   * Check if submission is graded
   */
  isGraded(submission: SubmissionResponse): boolean {
    return submission.score !== null && submission.score !== undefined;
  }
}

/**
 * Submission Details Dialog Component
 */
@Component({
  selector: 'app-submission-details-dialog',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>Submission Details</h2>
    <mat-dialog-content>
      <div class="submission-details">
        <div class="detail-item">
          <strong>Student ID:</strong>
          <span>{{ data.studentId }}</span>
        </div>
        <div class="detail-item">
          <strong>Submitted At:</strong>
          <span>{{ data.submittedAt | date:'medium' }}</span>
        </div>
        <div class="detail-item">
          <strong>Content:</strong>
          <p class="content">{{ data.content }}</p>
        </div>
        <div class="detail-item">
          <strong>File:</strong>
          <a [href]="data.fileUrl" target="_blank" class="file-link">
            <mat-icon>link</mat-icon>
            View Submitted File
          </a>
        </div>
        @if (data.score !== null && data.score !== undefined) {
          <div class="detail-item">
            <strong>Score:</strong>
            <span class="score">{{ data.score }}</span>
          </div>
        }
        @if (data.feedback) {
          <div class="detail-item">
            <strong>Feedback:</strong>
            <p class="feedback">{{ data.feedback }}</p>
          </div>
        }
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .submission-details {
      padding: 20px 0;
    }
    .detail-item {
      margin-bottom: 16px;
      strong {
        display: block;
        margin-bottom: 4px;
      }
      .content, .feedback {
        margin: 8px 0 0 0;
        padding: 12px;
        background: #f5f5f5;
        border-radius: 4px;
        line-height: 1.6;
      }
      .file-link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: #3f51b5;
        text-decoration: none;
        &:hover {
          text-decoration: underline;
        }
      }
      .score {
        font-size: 18px;
        font-weight: bold;
        color: #4caf50;
      }
    }
  `]
})
export class SubmissionDetailsDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: SubmissionResponse) {}
}

// Need this import for the decorator
import { MAT_DIALOG_DATA, Inject } from '@angular/material/dialog';
