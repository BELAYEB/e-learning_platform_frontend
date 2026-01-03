import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface MaterialRequest {
  courseId: number;
  title: string;
  storagePath: string;
  type: 'PDF' | 'VIDEO' | 'DOCUMENT';
}

export interface MaterialResponse {
  id: number;
  courseId: number;
  title: string;
  storagePath: string;
  type: string;
}

@Injectable({
  providedIn: 'root'
})
export class MaterialService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Get materials for course
   */
  getMaterialsByCourse(courseId: number): Observable<MaterialResponse[]> {
    return this.http.get<MaterialResponse[]>(`${this.apiUrl}/${courseId}/materials`);
  }

  /**
   * Create material
   */
  createMaterial(courseId: number, material: MaterialRequest): Observable<MaterialResponse> {
    return this.http.post<MaterialResponse>(`${this.apiUrl}/${courseId}/materials`, material);
  }

  /**
   * Delete material
   */
  deleteMaterial(courseId: number, materialId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${courseId}/materials/${materialId}`);
  }
}
