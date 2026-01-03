# E-Learning Platform Frontend - Copilot Instructions

## Project Overview

This is an Angular 21 e-learning platform frontend with Server-Side Rendering (SSR) capabilities. The project uses standalone components (no NgModules), signals for state management, Express for SSR, and connects to a Spring Boot backend API.

**Backend Base URL:** `http://localhost:8080/api`  
**Authentication:** JWT-based with Bearer tokens  
**Roles:** ADMIN, TUTOR, STUDENT

## Architecture Patterns

### Component Structure
- **Standalone components**: All components use `imports: []` instead of NgModule declarations
- **Signals over traditional state**: Use `signal()` for reactive state (see [login.ts](../src/app/features/auth/login/login.ts))
- **File naming**: Components use `.ts`, `.html`, `.scss` extensions (e.g., `app.ts`, `app.html`, `app.scss`)
- **Component selector prefix**: All selectors use `app-` prefix (configured in [angular.json](../angular.json))

### Authentication Architecture
- **Auth Service**: [auth.service.ts](../src/app/core/auth/services/auth.service.ts) - Manages login, logout, and user state using BehaviorSubject
- **Token Storage**: [token-storage.service.ts](../src/app/core/auth/services/token-storage.service.ts) - Handles JWT token storage, decoding, and expiry checks using `jwt-decode`
- **Guards**: Functional guards using `CanActivateFn` (not class-based):
  - [auth.guard.ts](../src/app/core/auth/guards/auth.guard.ts) - Protects authenticated routes
  - [role.guard.ts](../src/app/core/auth/guards/role.guard.ts) - Enforces role-based access control
- **Interceptors**: Functional interceptors using `HttpInterceptorFn`:
  - [auth.interceptor.ts](../src/app/core/auth/interceptors/auth.interceptor.ts) - Adds Bearer token to requests
  - [error.interceptor.ts](../src/app/core/auth/interceptors/error.interceptor.ts) - Handles HTTP errors globally

### API Services Structure
All API services follow a consistent pattern:
- Located in `src/app/core/services/`
- Export request/response interfaces for type safety
- Use environment-based API URLs
- Services: User, Course, Enrollment, Assignment, Submission, Material, Grading

Example pattern:
```typescript
@Injectable({ providedIn: 'root' })
export class ExampleService {
  private apiUrl = `${environment.apiUrl}/endpoint`;
  constructor(private http: HttpClient) {}
  
  getAll(): Observable<Response[]> {
    return this.http.get<Response[]>(this.apiUrl);
  }
}
```

### Configuration Files
- **Application config**: [app.config.ts](../src/app/app.config.ts) - Uses `ApplicationConfig` with functional providers
  - Includes HTTP interceptors via `withInterceptors()`
  - Configures ngx-toastr for notifications
  - Provides animations and client hydration
- **Server config**: [app.config.server.ts](../src/app/app.config.server.ts) - Merges with app config for SSR
- **Routing**: Routes defined in [app.routes.ts](../src/app/app.routes.ts) and [app.routes.server.ts](../src/app/app.routes.server.ts)
  - Uses functional guards (`canActivate: [authGuard]`)
  - Lazy loads components with `loadComponent`
- **SSR entry**: [server.ts](../src/server.ts) uses Express with `AngularNodeAppEngine`

### Environment Configuration
- **Development**: [environment.ts](../src/environments/environment.ts) - Points to `localhost:8080/api`
- **Production**: [environment.prod.ts](../src/environments/environment.prod.ts) - Production API URL
- Contains JWT config, upload limits, and pagination settings

### Server-Side Rendering (SSR)
- SSR is enabled by default with event replay: `provideClientHydration(withEventReplay())`
- Express server in `src/server.ts` handles SSR and can host REST APIs
- Build with `ng build` generates both browser and server bundles in `dist/`
- Run SSR server: `npm run serve:ssr:elearning-frontend` (uses `dist/elearning-frontend/server/server.mjs`)

## Development Workflows

### Running the Application
```bash
npm start              # Development server on http://localhost:4200
ng serve               # Same as npm start
npm run watch          # Build with watch mode (development config)
```

### Building
```bash
npm run build          # Production build with SSR (outputs to dist/)
ng build               # Same as npm run build
```

### Testing
- Test runner: Vitest (not Karma)
- Run tests: `npm test` or use VS Code task "npm: test"
- Test files: `*.spec.ts` (see [app.spec.ts](../src/app/app.spec.ts))

### Code Generation
```bash
ng generate component component-name    # Creates standalone component with SCSS
ng generate service service-name        # Creates service with providedIn: 'root'
ng generate --help                      # List all available schematics
```

## Project-Specific Conventions

### Styling
- **Preprocessor**: SCSS (configured in [angular.json](../angular.json))
- **Global styles**: [styles.scss](../src/styles.scss)
  - Imports Angular Material indigo-pink theme
  - Imports ngx-toastr styles
  - Includes utility classes (`.full-width`, `.text-center`, spacing utilities)
  - Custom scrollbar styles
- **Component styles**: Inline with `styleUrl` property pointing to `.scss` files

### Code Formatting
- **Prettier config** in [package.json](../package.json):
  - Print width: 100 characters
  - Single quotes enabled
  - Angular parser for HTML templates

### TypeScript Configuration
- **Strict mode enabled**: All strict compiler options are on ([tsconfig.json](../tsconfig.json))
- `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noPropertyAccessFromIndexSignature` enforced
- `experimentalDecorators` enabled for Angular decorators
- Target: ES2022

### Build Configuration
- **Bundle budgets** (in [angular.json](../angular.json)):
  - Initial: 500kB warning, 1MB error
  - Component styles: 4kB warning, 8kB error
- Output mode: `server` (generates both browser and server bundles)

## Key Files & Directories

- **Application root**: [src/app/app.ts](../src/app/app.ts) - Main App component
- **Entry points**:
  - Browser: [src/main.ts](../src/main.ts)
  - Server: [src/main.server.ts](../src/main.server.ts)
  - SSR Express: [src/server.ts](../src/server.ts)
- **Core module**: `src/app/core/`
  - Authentication: `auth/services/`, `auth/guards/`, `auth/interceptors/`
  - API services: `services/`
- **Features**: `src/app/features/`
  - Auth components: `auth/login/`, `auth/register/`
  - Dashboard: `dashboard/`
- **Public assets**: `public/` directory (served as-is)
- **Source root**: `src/` (configured as `sourceRoot` in angular.json)

## Backend API Endpoints

The Spring Boot backend provides 30+ endpoints across 5 controllers:

### Users (11 endpoints)
- `POST /api/users/login` - Login user, returns JWT token
- `POST /api/users/register` - Register new user
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/email/{email}` - Get user by email
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user
- `PUT /api/users/{id}/activate` - Activate user
- `PUT /api/users/{id}/deactivate` - Deactivate user
- `POST /api/users/change-password` - Change password

### Courses (7 endpoints)
- `GET /api/courses` - Get all courses
- `GET /api/courses/{id}` - Get course by ID
- `GET /api/courses/tutor/{tutorId}` - Get courses by tutor
- `POST /api/courses` - Create course
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course

### Enrollments (1 endpoint)
- `POST /api/courses/{courseId}/enrollments` - Enroll student in course

### Assignments (4 endpoints)
- `GET /api/courses/{courseId}/assignments` - Get assignments for course
- `POST /api/courses/{courseId}/assignments` - Create assignment
- `POST /api/courses/{courseId}/assignments/{assignmentId}/submissions` - Submit assignment

### Materials (5 endpoints)
- `GET /api/courses/{courseId}/materials` - Get materials for course
- `POST /api/courses/{courseId}/materials` - Create material
- `DELETE /api/courses/{courseId}/materials/{materialId}` - Delete material

### Grading (1 endpoint)
- `POST /api/courses/{courseId}/submissions/{submissionId}/grade` - Grade submission

## Dependencies Notes

- **Angular version**: 21.0.0 (bleeding edge)
- **Node version**: Managed via `packageManager` field: npm@10.9.3
- **Express**: v5.1.0 for SSR server
- **Angular Material**: v21.0.5 (UI components)
- **jwt-decode**: v4.0.0 (JWT token decoding)
- **ngx-toastr**: v19.1.0 (Toast notifications)
- **No legacy testing**: Uses Vitest instead of Jasmine/Karma

## Implementation Status

✅ **Completed:**
- Core authentication (services, guards, interceptors)
- All API services (7 services for backend integration)
- Login component with Material UI
- Dashboard component
- Routing with guards
- Environment configuration
- HTTP interceptors for auth and error handling
- Global styles with Material theme and ngx-toastr

🚧 **To be implemented:**
- Register component
- User management module (Admin)
- Course management module (Tutor/Admin)
- Assignment submission module (Student)
- Material management module
- Role-based dashboard views
- File upload functionality
- Additional shared components (header, footer, sidebar)

