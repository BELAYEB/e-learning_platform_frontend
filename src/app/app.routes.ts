import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { roleGuard } from './core/auth/guards/role.guard';

export const routes: Routes = [
  // Redirect empty path to login
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },

  // Auth routes
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register)
  },

  // Dashboard route (protected)
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard)
  },

  // Course routes
  {
    path: 'courses/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/courses/course-view/course-view').then(m => m.CourseView)
  },

  // Assignment Management (Tutor/Admin)
  {
    path: 'courses/:courseId/assignments',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TUTOR'] },
    loadComponent: () => import('./features/courses/assignment-management/assignment-management').then(m => m.AssignmentManagement)
  },

  // Assignment Submission (Student)
  {
    path: 'courses/:courseId/assignments/:assignmentId/submit',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['STUDENT'] },
    loadComponent: () => import('./features/courses/assignment-submission/assignment-submission').then(m => m.AssignmentSubmission)
  },

  // Grading Submissions (Tutor/Admin)
  {
    path: 'courses/:courseId/assignments/:assignmentId/submissions',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TUTOR'] },
    loadComponent: () => import('./features/courses/grading/grading').then(m => m.Grading)
  },

  // Materials Management (Tutor/Admin)
  {
    path: 'courses/:courseId/materials',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TUTOR'] },
    loadComponent: () => import('./features/courses/materials-management/materials-management').then(m => m.MaterialsManagement)
  },

  // Admin routes
  {
    path: 'admin/users',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    loadComponent: () => import('./features/admin/user-management/user-management').then(m => m.UserManagement)
  },
  {
    path: 'admin/courses/new',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TUTOR'] },
    loadComponent: () => import('./features/admin/course-form/course-form').then(m => m.CourseForm)
  },
  {
    path: 'admin/courses/edit/:id',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN', 'TUTOR'] },
    loadComponent: () => import('./features/admin/course-form/course-form').then(m => m.CourseForm)
  },

  // Wildcard route - redirect to login
  { path: '**', redirectTo: '/auth/login' }
];
