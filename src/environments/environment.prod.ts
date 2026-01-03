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
