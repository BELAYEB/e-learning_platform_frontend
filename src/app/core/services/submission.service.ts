import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SubmissionRequest {
  assignmentId: number;
  studentId: number;
  content: string;
  fileUrl: string;
}

export interface SubmissionResponse {
  id: number;
  assignmentId: number;
  studentId: number;
  content: string;
  fileUrl: string;
  submittedAt: string;
  score?: number;
  feedback?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SubmissionService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Submit assignment (create submission)
   */
  createSubmission(
    courseId: number,
    assignmentId: number,
    submission: SubmissionRequest
  ): Observable<SubmissionResponse> {
    return this.http.post<SubmissionResponse>(
      `${this.apiUrl}/${courseId}/assignments/${assignmentId}/submissions`,
      submission
    );
  }

  /**
   * Get submissions by assignment
   */
  getSubmissionsByAssignment(courseId: number, assignmentId: number): Observable<SubmissionResponse[]> {
    return this.http.get<SubmissionResponse[]>(
      `${this.apiUrl}/${courseId}/assignments/${assignmentId}/submissions`
    );
  }

  /**
   * Get submission by ID
   */
  getSubmissionById(courseId: number, submissionId: number): Observable<SubmissionResponse> {
    return this.http.get<SubmissionResponse>(
      `${this.apiUrl}/${courseId}/submissions/${submissionId}`
    );
  }

  /**
   * Legacy alias for createSubmission
   */
  submitAssignment(
    courseId: number,
    assignmentId: number,
    submission: SubmissionRequest
  ): Observable<SubmissionResponse> {
    return this.createSubmission(courseId, assignmentId, submission);
  }
}
