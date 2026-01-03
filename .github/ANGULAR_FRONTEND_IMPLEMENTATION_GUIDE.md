- [ ] Dashboard module
- [ ] User management module
- [ ] Course management module
- [ ] Assignment module
- [ ] Material module

### **Phase 5: Shared Components** ✅
- [ ] Header/Footer/Sidebar
- [ ] Loading spinner
- [ ] Error messages
- [ ] Confirmation dialogs
- [ ] Reusable components

### **Phase 6: Testing** ✅
- [ ] Unit tests for services
- [ ] Component tests
- [ ] Integration tests
- [ ] E2E tests

### **Phase 7: Deployment** ✅
- [ ] Build optimization
- [ ] Environment configuration
- [ ] Docker configuration
- [ ] CI/CD pipeline

---

## 🎯 Success Criteria

✅ **Functional Requirements:**
- All CRUD operations working
- JWT authentication functioning
- Role-based access control implemented
- File upload/download working
- Real-time updates (if implemented)

✅ **Quality Requirements:**
- 80%+ test coverage
- No console errors
- Responsive design (mobile/tablet/desktop)
- Accessibility (WCAG 2.1 AA)
- Performance (Lighthouse score > 90)

✅ **User Experience:**
- Intuitive navigation
- Fast page loads
- User-friendly error messages
- Loading states visible
- Success notifications

---

## 📚 Additional Resources

### **Official Documentation:**
- [Angular Documentation](https://angular.io/docs)
- [Angular Material](https://material.angular.io/)
- [RxJS Documentation](https://rxjs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### **Best Practices:**
- [Angular Style Guide](https://angular.io/guide/styleguide)
- [Angular Performance Guide](https://angular.io/guide/performance-best-practices)
- [Material Design Guidelines](https://material.io/design)

---

## 🚀 Getting Started

### **Quick Start Commands:**

```bash



# 1. Install dependencies
cd elearning-frontend
npm install @angular/material @angular/cdk jwt-decode ngx-toastr

# 2. Generate core structure
ng generate module core
ng generate service core/auth/services/auth
ng generate guard core/auth/guards/auth

# 3. Start development server
ng serve --open

# 4. Build for production
ng build --configuration production
```

---

## 📝 Notes

- This guide provides a **comprehensive blueprint** for implementing the Angular frontend
- **Customize** components and styling based on specific design requirements
- **Extend** functionality as needed for additional features
- **Follow Angular best practices** throughout development
- **Test thoroughly** before deploying to production

---

## ✅ Final Checklist

- [ ] All services implemented and tested
- [ ] All components created and styled
- [ ] Authentication flow working
- [ ] API integration complete
- [ ] Routing configured
- [ ] Guards protecting routes
- [ ] Interceptors handling requests
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Responsive design verified
- [ ] Tests written and passing
- [ ] Documentation complete
- [ ] Ready for deployment

---

**This comprehensive guide provides everything needed to build a production-ready Angular frontend for the E-Learning Platform Spring Boot backend!** 🎉

**Date:** December 24, 2025  
**Version:** 1.0.0  
**Status:** ✅ Complete
# 🎯 Complete Angular Frontend Implementation Guide

## E-Learning Platform - Angular 18+ Frontend

**Target Backend:** Spring Boot E-Learning Platform API  
**Angular Version:** 18+  
**Last Updated:** December 24, 2025

---

## 📋 Table of Contents

1. [Project Context](#project-context)
2. [Project Setup & Configuration](#project-setup--configuration)
3. [Core Module Structure](#core-module-structure)
4. [Models & Interfaces](#models--interfaces)
5. [Feature Modules & Components](#feature-modules--components)
6. [Routing Configuration](#routing-configuration)
7. [Environment Configuration](#environment-configuration)
8. [Styling & Theming](#styling--theming)
9. [Testing Configuration](#testing-configuration)
10. [Additional Features](#additional-features)
11. [Implementation Checklist](#implementation-checklist)
12. [Success Criteria](#success-criteria)

---

## 📋 Project Context

You are building a complete **Angular 18+ frontend** for the **E-Learning Platform** Spring Boot backend. The backend has **30+ RESTful endpoints** across **5 controllers** managing:

- **Users** (11 endpoints)
- **Courses** (7 endpoints)
- **Assignments** (4 endpoints)
- **Submissions** (1 endpoint)
- **Materials** (5 endpoints)
- **Grading** (1 endpoint)
- **Enrollments** (1 endpoint)

**Backend Base URL:** `http://localhost:8080/api`  
**Authentication:** JWT-based with Bearer tokens  
**Roles:** ADMIN, TUTOR, STUDENT

---

## 1️⃣ Project Setup & Configuration

### **Step 1: Generate New Angular Project**

```bash
# Create new Angular project with routing and SCSS
ng new elearning-frontend --routing --style=scss --strict

# Navigate to project directory
cd elearning-frontend
```

### **Step 2: Install Required Dependencies**

```bash
# Angular Material & CDK
npm install @angular/material @angular/cdk

# JWT Decode Library
npm install jwt-decode

# Toast Notifications
npm install ngx-toastr

# Flex Layout (Optional but recommended)
npm install @angular/flex-layout

# Chart.js for dashboards
npm install chart.js ng2-charts

# HTTP Client (Already included in Angular 18+)
# Angular Forms (Already included)
```

### **Step 3: Configure Angular Material**

```bash
# Add Angular Material
ng add @angular/material

# Choose theme: Indigo-Pink
# Setup global typography styles: Yes
# Include browser animations: Yes
```

### **Step 4: Project Structure**

```
elearning-frontend/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── auth/
│   │   │   │   ├── guards/
│   │   │   │   ├── interceptors/
│   │   │   │   └── services/
│   │   │   ├── models/
│   │   │   └── services/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── users/
│   │   │   ├── courses/
│   │   │   ├── assignments/
│   │   │   └── materials/
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   ├── directives/
│   │   │   └── pipes/
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── assets/
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   └── styles.scss
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 2️⃣ Core Module Structure

### **A. Authentication Module**

#### **Generate Authentication Components and Services:**

```bash
# Generate authentication module
ng generate module core/auth

# Generate authentication service
ng generate service core/auth/services/auth

# Generate token storage service
ng generate service core/auth/services/token-storage

# Generate auth guard
ng generate guard core/auth/guards/auth

# Generate role guard
ng generate guard core/auth/guards/role

# Generate auth interceptor
ng generate interceptor core/auth/interceptors/auth

# Generate error interceptor
ng generate interceptor core/auth/interceptors/error
```

#### **Auth Service Implementation:**

**File:** `src/app/core/auth/services/auth.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { TokenStorageService } from './token-storage.service';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role: 'STUDENT' | 'TUTOR' | 'ADMIN';
}

export interface AuthResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  token: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/users`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private tokenStorage: TokenStorageService
  ) {
    // Load user from token on service initialization
    const token = this.tokenStorage.getToken();
    if (token && !this.tokenStorage.isTokenExpired()) {
      const decoded = this.tokenStorage.decodeToken();
      if (decoded) {
        this.currentUserSubject.next({
          id: decoded.id,
          username: decoded.username,
          email: decoded.sub,
          role: decoded.role
        });
      }
    }
  }

  /**
   * Login user
   */
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        this.tokenStorage.saveToken(response.token);
        this.currentUserSubject.next({
          id: response.id,
          username: response.username,
          email: response.email,
          role: response.role
        });
      })
    );
  }

  /**
   * Register new user
   */
  register(userData: RegisterRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  /**
   * Logout user
   */
  logout(): void {
    this.tokenStorage.removeToken();
    this.currentUserSubject.next(null);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.tokenStorage.getToken();
    return token !== null && !this.tokenStorage.isTokenExpired();
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return user ? roles.includes(user.role) : false;
  }
}
```

#### **Token Storage Service Implementation:**

**File:** `src/app/core/auth/services/token-storage.service.ts`

```typescript
import { Injectable } from '@angular/core';
import jwtDecode from 'jwt-decode';

const TOKEN_KEY = 'auth_token';

interface DecodedToken {
  sub: string; // email
  role: string;
  id: number;
  username: string;
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {

  constructor() {}

  /**
   * Save JWT token to localStorage
   */
  saveToken(token: string): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.setItem(TOKEN_KEY, token);
  }

  /**
   * Get JWT token from localStorage
   */
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /**
   * Remove JWT token from localStorage
   */
  removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  /**
   * Decode JWT token
   */
  decodeToken(): DecodedToken | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    try {
      return jwtDecode<DecodedToken>(token);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(): boolean {
    const decoded = this.decodeToken();
    if (!decoded) {
      return true;
    }

    const expiryTime = decoded.exp * 1000; // Convert to milliseconds
    return Date.now() >= expiryTime;
  }

  /**
   * Get token expiry date
   */
  getTokenExpiryDate(): Date | null {
    const decoded = this.decodeToken();
    if (!decoded) {
      return null;
    }

    return new Date(decoded.exp * 1000);
  }
}
```

#### **Auth Guard Implementation:**

**File:** `src/app/core/auth/guards/auth.guard.ts`

```typescript
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    if (this.authService.isAuthenticated()) {
      return true;
    }

    // Store the attempted URL for redirecting after login
    this.router.navigate(['/auth/login'], {
      queryParams: { returnUrl: state.url }
    });
    return false;
  }
}
```

#### **Role Guard Implementation:**

**File:** `src/app/core/auth/guards/role.guard.ts`

```typescript
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const requiredRoles = route.data['roles'] as string[];

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    if (this.authService.hasAnyRole(requiredRoles)) {
      return true;
    }

    // Redirect to unauthorized page or dashboard
    this.router.navigate(['/dashboard']);
    return false;
  }
}
```

#### **Auth Interceptor Implementation:**

**File:** `src/app/core/auth/interceptors/auth.interceptor.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { environment } from '../../../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private tokenStorage: TokenStorageService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get token from storage
    const token = this.tokenStorage.getToken();

    // Clone request and add authorization header if token exists
    if (token && !this.tokenStorage.isTokenExpired()) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }

    return next.handle(req);
  }
}
```

#### **Error Interceptor Implementation:**

**File:** `src/app/core/auth/interceptors/error.interceptor.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          // Unauthorized - logout and redirect to login
          this.authService.logout();
          this.router.navigate(['/auth/login']);
          this.toastr.error('Session expired. Please login again.', 'Unauthorized');
        } else if (error.status === 403) {
          // Forbidden - insufficient permissions
          this.toastr.error('You do not have permission to access this resource.', 'Access Denied');
          this.router.navigate(['/dashboard']);
        } else if (error.status === 404) {
          // Not found
          this.toastr.error('Resource not found.', 'Error');
        } else if (error.status === 409) {
          // Conflict (e.g., duplicate email)
          this.toastr.error(error.error.message || 'Conflict error occurred.', 'Error');
        } else if (error.status === 500) {
          // Server error
          this.toastr.error('Internal server error. Please try again later.', 'Server Error');
        } else if (error.status === 0) {
          // Network error
          this.toastr.error('Network error. Please check your connection.', 'Connection Error');
        }

        return throwError(() => error);
      })
    );
  }
}
```

---

### **B. API Services Module**

#### **Generate API Services:**

```bash
# Generate services for all backend controllers
ng generate service core/services/user
ng generate service core/services/course
ng generate service core/services/enrollment
ng generate service core/services/assignment
ng generate service core/services/submission
ng generate service core/services/material
ng generate service core/services/grading
```

#### **User Service Implementation:**

**File:** `src/app/core/services/user.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface UserRequest {
  username: string;
  email: string;
  password: string;
  role: string;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  active: boolean;
}

export interface ChangePasswordRequest {
  email: string;
  currentPassword: string;
  newPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  /**
   * Get all users (Admin only)
   */
  getAllUsers(): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(this.apiUrl);
  }

  /**
   * Get user by ID
   */
  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get user by email
   */
  getUserByEmail(email: string): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/email/${email}`);
  }

  /**
   * Update user
   */
  updateUser(id: number, user: UserRequest): Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.apiUrl}/${id}`, user);
  }

  /**
   * Delete user
   */
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  /**
   * Activate user
   */
  activateUser(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/activate`, {});
  }

  /**
   * Deactivate user
   */
  deactivateUser(id: number): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/deactivate`, {});
  }

  /**
   * Change password
   */
  changePassword(request: ChangePasswordRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/change-password`, request);
  }
}
```

#### **Course Service Implementation:**

**File:** `src/app/core/services/course.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CourseRequest {
  title: string;
  description: string;
  tutorId: number;
  capacity: number;
}

export interface CourseResponse {
  id: number;
  title: string;
  description: string;
  tutorId: number;
  capacity: number;
  enrolledCount?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Get all courses
   */
  getAllCourses(): Observable<CourseResponse[]> {
    return this.http.get<CourseResponse[]>(this.apiUrl);
  }

  /**
   * Get course by ID
   */
  getCourseById(id: number): Observable<CourseResponse> {
    return this.http.get<CourseResponse>(`${this.apiUrl}/${id}`);
  }

  /**
   * Get courses by tutor
   */
  getCoursesByTutor(tutorId: number): Observable<CourseResponse[]> {
    return this.http.get<CourseResponse[]>(`${this.apiUrl}/tutor/${tutorId}`);
  }

  /**
   * Create course
   */
  createCourse(course: CourseRequest): Observable<CourseResponse> {
    return this.http.post<CourseResponse>(this.apiUrl, course);
  }

  /**
   * Update course
   */
  updateCourse(id: number, course: CourseRequest): Observable<CourseResponse> {
    return this.http.put<CourseResponse>(`${this.apiUrl}/${id}`, course);
  }

  /**
   * Delete course
   */
  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
```

#### **Enrollment Service Implementation:**

**File:** `src/app/core/services/enrollment.service.ts`

```typescript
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
```

#### **Assignment Service Implementation:**

**File:** `src/app/core/services/assignment.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AssignmentRequest {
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
}
```

#### **Submission Service Implementation:**

**File:** `src/app/core/services/submission.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface SubmissionRequest {
  studentId: number;
  content: string;
  attachmentPath?: string;
}

export interface SubmissionResponse {
  id: number;
  studentId: number;
  content: string;
  attachmentPath?: string;
  submittedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class SubmissionService {
  private apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  /**
   * Submit assignment
   */
  submitAssignment(
    courseId: number,
    assignmentId: number,
    submission: SubmissionRequest
  ): Observable<SubmissionResponse> {
    return this.http.post<SubmissionResponse>(
      `${this.apiUrl}/${courseId}/assignments/${assignmentId}/submissions`,
      submission
    );
  }
}
```

#### **Material Service Implementation:**

**File:** `src/app/core/services/material.service.ts`

```typescript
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
```

#### **Grading Service Implementation:**

**File:** `src/app/core/services/grading.service.ts`

```typescript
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
```

---

## 3️⃣ Models & Interfaces

### **Generate Model Interfaces:**

```bash
# Generate model files
ng generate interface core/models/user
ng generate interface core/models/course
ng generate interface core/models/enrollment
ng generate interface core/models/assignment
ng generate interface core/models/submission
ng generate interface core/models/material
ng generate interface core/models/grading
```

**Note:** Most models are already defined in the service files above. You can consolidate them into dedicated model files if preferred for better organization.

---

## 4️⃣ Feature Modules & Components

### **A. Authentication Module**

#### **Generate Auth Components:**

```bash
# Generate auth module with routing
ng generate module features/auth --routing

# Generate login component
ng generate component features/auth/login

# Generate register component
ng generate component features/auth/register

# Generate change password component
ng generate component features/auth/change-password
```

#### **Login Component Implementation:**

**File:** `src/app/features/auth/login/login.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  hidePassword = true;
  returnUrl: string = '/dashboard';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    // Get return url from route parameters or default to '/dashboard'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';

    // Initialize form
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  /**
   * Submit login form
   */
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      return;
    }

    this.loading = true;
    const { email, password } = this.loginForm.value;

    this.authService.login({ email, password }).subscribe({
      next: (response) => {
        this.toastr.success('Login successful!', 'Welcome');
        this.router.navigate([this.returnUrl]);
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error('Invalid email or password', 'Login Failed');
      },
      complete: () => {
        this.loading = false;
      }
    });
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
    const control = this.loginForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('email')) {
      return 'Invalid email format';
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }
}
```

**File:** `src/app/features/auth/login/login.component.html`

```html
<div class="login-container">
  <mat-card class="login-card">
    <mat-card-header>
      <mat-card-title>E-Learning Platform</mat-card-title>
      <mat-card-subtitle>Login to your account</mat-card-subtitle>
    </mat-card-header>

    <mat-card-content>
      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
        <!-- Email Field -->
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Email</mat-label>
          <input 
            matInput 
            type="email" 
            formControlName="email" 
            placeholder="Enter your email"
            autocomplete="email">
          <mat-icon matPrefix>email</mat-icon>
          <mat-error *ngIf="loginForm.get('email')?.invalid">
            {{ getErrorMessage('email') }}
          </mat-error>
        </mat-form-field>

        <!-- Password Field -->
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Password</mat-label>
          <input 
            matInput 
            [type]="hidePassword ? 'password' : 'text'" 
            formControlName="password"
            placeholder="Enter your password"
            autocomplete="current-password">
          <mat-icon matPrefix>lock</mat-icon>
          <button 
            mat-icon-button 
            matSuffix 
            type="button"
            (click)="hidePassword = !hidePassword">
            <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
          </button>
          <mat-error *ngIf="loginForm.get('password')?.invalid">
            {{ getErrorMessage('password') }}
          </mat-error>
        </mat-form-field>

        <!-- Remember Me -->
        <mat-checkbox formControlName="rememberMe" class="remember-me">
          Remember me
        </mat-checkbox>

        <!-- Submit Button -->
        <button 
          mat-raised-button 
          color="primary" 
          type="submit" 
          class="full-width submit-btn"
          [disabled]="loading">
          <mat-spinner *ngIf="loading" diameter="20"></mat-spinner>
          <span *ngIf="!loading">Login</span>
        </button>

        <!-- Register Link -->
        <div class="register-link">
          Don't have an account? 
          <a routerLink="/auth/register">Register here</a>
        </div>
      </form>
    </mat-card-content>
  </mat-card>
</div>
```

**File:** `src/app/features/auth/login/login.component.scss`

```scss
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  max-width: 450px;
  width: 100%;
  padding: 20px;

  mat-card-header {
    text-align: center;
    margin-bottom: 30px;

    mat-card-title {
      font-size: 28px;
      font-weight: 600;
      color: #3f51b5;
    }

    mat-card-subtitle {
      font-size: 14px;
      color: #666;
      margin-top: 8px;
    }
  }
}

.full-width {
  width: 100%;
  margin-bottom: 15px;
}

.remember-me {
  margin-bottom: 20px;
}

.submit-btn {
  height: 48px;
  font-size: 16px;
  margin-top: 10px;

  mat-spinner {
    display: inline-block;
    margin-right: 10px;
  }
}

.register-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;

  a {
    color: #3f51b5;
    text-decoration: none;
    font-weight: 500;

    &:hover {
      text-decoration: underline;
    }
  }
}
```

#### **Register Component Implementation:**

**File:** `src/app/features/auth/register/register.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
  loading = false;
  hidePassword = true;
  hideConfirmPassword = true;

  roles = [
    { value: 'STUDENT', label: 'Student' },
    { value: 'TUTOR', label: 'Tutor' }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      role: ['STUDENT', [Validators.required]],
      agreeToTerms: [false, [Validators.requiredTrue]]
    }, { validators: this.passwordMatchValidator });
  }

  /**
   * Password match validator
   */
  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) {
      return null;
    }

    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  /**
   * Submit registration form
   */
  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.markFormGroupTouched(this.registerForm);
      return;
    }

    this.loading = true;
    const { username, email, password, role } = this.registerForm.value;

    this.authService.register({ username, email, password, role }).subscribe({
      next: () => {
        this.toastr.success('Registration successful! Please login.', 'Success');
        this.router.navigate(['/auth/login']);
      },
      error: (error) => {
        this.loading = false;
        this.toastr.error(error.error.message || 'Registration failed', 'Error');
      },
      complete: () => {
        this.loading = false;
      }
    });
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
    const control = this.registerForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('email')) {
      return 'Invalid email format';
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    return '';
  }
}
```

---

### **B. Dashboard Module**

#### **Generate Dashboard Components:**

```bash
# Generate dashboard module
ng generate module features/dashboard --routing

# Generate dashboard components
ng generate component features/dashboard/admin-dashboard
ng generate component features/dashboard/tutor-dashboard
ng generate component features/dashboard/student-dashboard

# Generate reusable dashboard components
ng generate component features/dashboard/components/stats-card
ng generate component features/dashboard/components/recent-activity
```

---

### **C. Shared Module**

#### **Generate Shared Components:**

```bash
# Generate shared module
ng generate module shared

# Generate shared components
ng generate component shared/components/header
ng generate component shared/components/footer
ng generate component shared/components/sidebar
ng generate component shared/components/loading-spinner
ng generate component shared/components/confirmation-dialog
```

---

## 5️⃣ Routing Configuration

### **App Routing Configuration:**

**File:** `src/app/app.routes.ts`

```typescript
import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth/guards/auth.guard';
import { RoleGuard } from './core/auth/guards/role.guard';

export const routes: Routes = [
  // Redirect empty path to login
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },

  // Auth routes (lazy loaded)
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule)
  },

  // Dashboard routes (protected)
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule)
  },

  // User management routes (admin only)
  {
    path: 'users',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] },
    loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule)
  },

  // Course routes (all authenticated users)
  {
    path: 'courses',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/courses/courses.module').then(m => m.CoursesModule)
  },

  // Assignment routes
  {
    path: 'assignments',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/assignments/assignments.module').then(m => m.AssignmentsModule)
  },

  // Material routes
  {
    path: 'materials',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/materials/materials.module').then(m => m.MaterialsModule)
  },

  // Wildcard route - redirect to dashboard
  { path: '**', redirectTo: '/dashboard' }
];
```

---

## 6️⃣ Environment Configuration

### **Development Environment:**

**File:** `src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  jwtConfig: {
    tokenKey: 'auth_token',
    headerName: 'Authorization',
    tokenPrefix: 'Bearer '
  },
  uploadConfig: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: ['pdf', 'doc', 'docx', 'mp4', 'avi', 'mov']
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50]
  }
};
```

### **Production Environment:**

**File:** `src/environments/environment.prod.ts`

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.elearning-platform.com/api',
  jwtConfig: {
    tokenKey: 'auth_token',
    headerName: 'Authorization',
    tokenPrefix: 'Bearer '
  },
  uploadConfig: {
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: ['pdf', 'doc', 'docx', 'mp4', 'avi', 'mov']
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [5, 10, 25, 50]
  }
};
```

---

## 7️⃣ Styling & Theming

### **Global Styles:**

**File:** `src/styles.scss`

```scss
// Import Angular Material theme
@import '@angular/material/prebuilt-themes/indigo-pink.css';

// Import Toastr styles
@import 'ngx-toastr/toastr';

// Reset and base styles
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
}

body {
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
}

// Utility classes
.full-width {
  width: 100%;
}

.text-center {
  text-align: center;
}

.mt-10 { margin-top: 10px; }
.mt-20 { margin-top: 20px; }
.mb-10 { margin-bottom: 10px; }
.mb-20 { margin-bottom: 20px; }

// Material overrides
.mat-mdc-form-field {
  width: 100%;
}

.mat-mdc-card {
  margin-bottom: 20px;
}

// Custom scrollbar
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
```

---

## 8️⃣ App Configuration

### **App Config:**

**File:** `src/app/app.config.ts`

```typescript
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

import { routes } from './app.routes';
import { AuthInterceptor } from './core/auth/interceptors/auth.interceptor';
import { ErrorInterceptor } from './core/auth/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([AuthInterceptor, ErrorInterceptor])
    ),
    provideAnimations(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true
    })
  ]
};
```

---

## 9️⃣ Testing Configuration

### **Unit Testing with Jasmine/Karma:**

```bash
# Run unit tests
ng test

# Run tests with code coverage
ng test --code-coverage
```

### **E2E Testing with Cypress:**

```bash
# Install Cypress
npm install cypress --save-dev

# Run Cypress
npx cypress open
```

---

## 🔟 Implementation Checklist

### **Phase 1: Core Setup** ✅
- [ ] Create Angular project
- [ ] Install dependencies
- [ ] Configure Angular Material
- [ ] Setup environment files
- [ ] Create project structure

### **Phase 2: Authentication** ✅
- [ ] Implement auth service
- [ ] Implement token storage
- [ ] Create auth guards
- [ ] Create interceptors
- [ ] Build login component
- [ ] Build register component

### **Phase 3: Core Services** ✅
- [ ] User service
- [ ] Course service
- [ ] Assignment service
- [ ] Material service
- [ ] Grading service
- [ ] Enrollment service

### **Phase 4: Feature Modules** ✅

