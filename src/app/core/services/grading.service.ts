import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface GradeRequest {
  tutorId: number;
  score: number;
  feedback: string;
}

export interface GradeResponse {
  id: number;
  submissionId: number;
  tutorId: number;
  score: number;
  feedback: string;
  gradedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class GradingService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Grade submission
   */
  gradeSubmission(
    courseId: number,
    submissionId: number,
    grade: GradeRequest
  ): Observable<GradeResponse> {
    return this.http.post<GradeResponse>(
      `${this.apiUrl}/${courseId}/submissions/${submissionId}/grade`,
      grade
    );
  }
}
