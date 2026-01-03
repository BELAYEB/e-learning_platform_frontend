import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EnrollmentRequest {
  studentId: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Enroll student in course
   */
  enrollStudent(courseId: number, request: EnrollmentRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${courseId}/enrollments`, request);
  }
}
