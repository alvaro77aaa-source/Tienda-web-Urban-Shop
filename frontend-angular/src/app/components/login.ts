import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <section class="login-pagina">
      <div class="login-card">
        <div class="login-logo">👟 UrbanShop</div>
        <h2>{{ modo() === 'login' ? 'Iniciar sesión' : 'Crear cuenta' }}</h2>

        <form (submit)="enviar($event)" novalidate>
          @if (modo() === 'registro') {
            <input type="text" placeholder="Tu nombre" autocomplete="name"
                   [value]="nombre()" (input)="nombre.set($any($event.target).value)" />
          }
          <input type="email" placeholder="Correo electrónico" autocomplete="email"
                 [value]="email()" (input)="email.set($any($event.target).value)" />
          <input type="password" placeholder="Contraseña" autocomplete="current-password"
                 [value]="password()" (input)="password.set($any($event.target).value)" />

          @if (error()) {
            <p class="login-error">⚠️ {{ error() }}</p>
          }

          <button type="submit" class="btn-comprar" [disabled]="enviando()">
            {{ enviando() ? 'Procesando...' : modo() === 'login' ? 'Ingresar' : 'Registrarme' }}
          </button>
        </form>

        <p class="login-alterna">
          @if (modo() === 'login') {
            ¿No tienes cuenta?
            <button type="button" class="link" (click)="cambiarModo()">Regístrate</button>
          } @else {
            ¿Ya tienes cuenta?
            <button type="button" class="link" (click)="cambiarModo()">Inicia sesión</button>
          }
        </p>
      </div>
    </section>
  `,
})
export class Login {
  private auth = inject(AuthService);

  protected modo = signal<'login' | 'registro'>('login');
  protected nombre = signal('');
  protected email = signal('');
  protected password = signal('');
  protected error = signal('');
  protected enviando = signal(false);

  protected cambiarModo(): void {
    this.modo.set(this.modo() === 'login' ? 'registro' : 'login');
    this.error.set('');
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    const nombre = this.nombre().trim();
    const email = this.email().trim();
    const password = this.password();

    if (this.modo() === 'registro' && !nombre) {
      this.error.set('Ingresa tu nombre');
      return;
    }
    if (!email || !password) {
      this.error.set('Ingresa tu correo y contraseña');
      return;
    }

    this.error.set('');
    this.enviando.set(true);

    const peticion =
      this.modo() === 'login'
        ? this.auth.login({ email, password })
        : this.auth.registrar({ nombre, email, password });

    peticion.subscribe({
      next: () => {
        // AuthService ya guardó la sesión: App deja de mostrar el login
        this.enviando.set(false);
        this.password.set('');
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.error.set(
          err.status === 0
            ? 'No se pudo conectar al backend. Revisa la IP en api.config.ts y que el backend esté corriendo'
            : (err.error?.message ?? 'Ocurrió un error, intenta de nuevo')
        );
      },
    });
  }
}
