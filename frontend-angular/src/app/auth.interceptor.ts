import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { API_URL } from './api.config';
import { AuthService } from './services/auth.service';

// Agrega "Authorization: Bearer <token>" a cada petición al backend
// y, si el servidor responde 401 con sesión activa, cierra la sesión local.
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token();

  const peticion =
    token && req.url.startsWith(API_URL) && !req.headers.has('Authorization')
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

  return next(peticion).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && token && !req.url.includes('/auth/')) {
        auth.limpiarSesion();
      }
      return throwError(() => err);
    })
  );
};
