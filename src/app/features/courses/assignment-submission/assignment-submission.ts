import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { ToastrService } from 'ngx-toastr';
import { AssignmentService, AssignmentResponse } from '../../../core/services/assignment.service';
import { SubmissionService, SubmissionRequest, SubmissionResponse } from '../../../core/services/submission.service';
import { AuthService } from '../../../core/auth/services/auth.service';

@Component({
  selector: 'app-assignment-submission',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './assignment-submission.html',
  styleUrl: './assignment-submission.scss'
})
export class AssignmentSubmission implements OnInit {
  courseId = signal<number>(0);
  assignmentId = signal<number>(0);
  assignment = signal<AssignmentResponse | null>(null);
  submission = signal<SubmissionResponse | null>(null);
  submissionForm!: FormGroup;
  loading = signal(false);
  submitting = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private assignmentService: AssignmentService,
    private submissionService: SubmissionService,
    private authService: AuthService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    const courseId = this.route.snapshot.paramMap.get('courseId');
    const assignmentId = this.route.snapshot.paramMap.get('assignmentId');

    if (courseId && assignmentId) {
      this.courseId.set(+courseId);
      this.assignmentId.set(+assignmentId);
      this.initForm();
      this.loadAssignment();
      this.loadSubmission();
    }
  }

  /**
   * Initialize submission form
   */
  initForm(): void {
    this.submissionForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(10)]],
      fileUrl: ['', [Validators.required]]
    });
  }

  /**
   * Load assignment details
   */
  loadAssignment(): void {
    this.loading.set(true);
    this.assignmentService.getAssignmentsByCourse(this.courseId()).subscribe({
      next: (assignments) => {
        const assignment = assignments.find(a => a.id === this.assignmentId());
        if (assignment) {
          this.assignment.set(assignment);
        }
        this.loading.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to load assignment', 'Error');
        this.loading.set(false);
      }
    });
  }

  /**
   * Load existing submission if any
   */
  loadSubmission(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) return;

    this.submissionService.getSubmissionsByAssignment(this.courseId(), this.assignmentId()).subscribe({
      next: (submissions) => {
        const mySubmission = submissions.find(s => s.studentId === currentUser.id);
        if (mySubmission) {
          this.submission.set(mySubmission);
          this.submissionForm.patchValue({
            content: mySubmission.content,
            fileUrl: mySubmission.fileUrl
          });
        }
      },
      error: (error) => {
        // No submission yet - that's okay
      }
    });
  }

  /**
   * Submit assignment
   */
  onSubmit(): void {
    if (this.submissionForm.invalid) {
      this.markFormGroupTouched(this.submissionForm);
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.toastr.error('Please login to submit', 'Error');
      return;
    }

    this.submitting.set(true);
    const submissionData: SubmissionRequest = {
      assignmentId: this.assignmentId(),
      studentId: currentUser.id,
      content: this.submissionForm.value.content,
      fileUrl: this.submissionForm.value.fileUrl
    };

    this.submissionService.createSubmission(this.courseId(), this.assignmentId(), submissionData).subscribe({
      next: (response) => {
        this.submission.set(response);
        this.toastr.success('Assignment submitted successfully!', 'Success');
        this.submitting.set(false);
      },
      error: (error) => {
        this.toastr.error('Failed to submit assignment', 'Error');
        this.submitting.set(false);
      }
    });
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
  isOverdue(): boolean {
    if (!this.assignment()) return false;
    return new Date(this.assignment()!.dueDate) < new Date();
  }

  /**
   * Check if submission is late
   */
  isLateSubmission(): boolean {
    if (!this.assignment() || !this.submission()) return false;
    return new Date(this.submission()!.submittedAt) > new Date(this.assignment()!.dueDate);
  }

  /**
   * Get status color
   */
  getStatusColor(): string {
    if (!this.submission()) return 'gray';
    if (this.submission()!.score !== null && this.submission()!.score !== undefined) {
      return 'green';
    }
    return 'orange';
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
    const control = this.submissionForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }
}
