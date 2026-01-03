import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AssignmentRequest {
  courseId: number;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
}

export interface AssignmentResponse {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  maxScore: number;
}

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Get assignments for course
   */
  getAssignmentsByCourse(courseId: number): Observable<AssignmentResponse[]> {
    return this.http.get<AssignmentResponse[]>(`${this.apiUrl}/${courseId}/assignments`);
  }

  /**
   * Create assignment
   */
  createAssignment(courseId: number, assignment: AssignmentRequest): Observable<AssignmentResponse> {
    return this.http.post<AssignmentResponse>(`${this.apiUrl}/${courseId}/assignments`, assignment);
  }

  /**
   * Update assignment
   */
  updateAssignment(courseId: number, assignmentId: number, assignment: AssignmentRequest): Observable<AssignmentResponse> {
    return this.http.put<AssignmentResponse>(`${this.apiUrl}/${courseId}/assignments/${assignmentId}`, assignment);
  }

  /**
   * Delete assignment
   */
  deleteAssignment(courseId: number, assignmentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${courseId}/assignments/${assignmentId}`);
  }
}
