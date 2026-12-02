import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_URL } from '../api.config';
import { Credenciales, RegistroNuevo, Sesion } from '../models/auth';

const CLAVE = 'sesion';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private url = `${API_URL}/auth`;

  readonly sesion = signal<Sesion | null>(this.leer());
  readonly logueado = computed(() => this.sesion() !== null);
  readonly token = computed(() => this.sesion()?.token ?? null);

  // POST http://localhost:8080/api/auth/login
  login(datos: Credenciales): Observable<Sesion> {
    return this.http.post<Sesion>(`${this.url}/login`, datos).pipe(tap((s) => this.guardar(s)));
  }

  // POST http://localhost:8080/api/auth/registro
  registrar(datos: RegistroNuevo): Observable<Sesion> {
    return this.http.post<Sesion>(`${this.url}/registro`, datos).pipe(tap((s) => this.guardar(s)));
  }

  // POST http://localhost:8080/api/auth/logout (invalida el token en SQL Server)
  logout(): void {
    const token = this.token();
    if (token) {
      this.http
        .post(`${this.url}/logout`, {}, { headers: { Authorization: `Bearer ${token}` } })
        .subscribe({ error: () => {} });
    }
    this.limpiarSesion();
  }

  // Borra la sesión solo en el navegador (también lo usa el interceptor ante un 401)
  limpiarSesion(): void {
    this.guardar(null);
  }

  private guardar(sesion: Sesion | null): void {
    this.sesion.set(sesion);
    try {
      if (sesion) {
        localStorage.setItem(CLAVE, JSON.stringify(sesion));
      } else {
        localStorage.removeItem(CLAVE);
      }
    } catch {
      /* localStorage no disponible: la sesión vive solo en memoria */
    }
  }

  private leer(): Sesion | null {
    try {
      const texto = localStorage.getItem(CLAVE);
      return texto ? (JSON.parse(texto) as Sesion) : null;
    } catch {
      return null;
    }
  }
}
