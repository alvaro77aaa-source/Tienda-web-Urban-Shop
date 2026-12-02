import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Habilita HttpClient en toda la app (equivale a usar fetch() en el JS puro)
    // y envía el token de sesión en cada petición al backend
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
  ],
};
