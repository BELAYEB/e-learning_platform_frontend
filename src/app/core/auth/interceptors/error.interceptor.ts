import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Unauthorized - logout and redirect to login
        authService.logout();
        router.navigate(['/auth/login']);
        console.error('Session expired. Please login again.');
      } else if (error.status === 403) {
        // Forbidden - insufficient permissions
        console.error('You do not have permission to access this resource.');
        router.navigate(['/dashboard']);
      } else if (error.status === 404) {
        // Not found
        console.error('Resource not found.');
      } else if (error.status === 409) {
        // Conflict (e.g., duplicate email)
        console.error(error.error.message || 'Conflict error occurred.');
      } else if (error.status === 500) {
        // Server error
        console.error('Internal server error. Please try again later.');
      } else if (error.status === 0) {
        // Network error
        console.error('Network error. Please check your connection.');
      }

      return throwError(() => error);
    })
  );
};
