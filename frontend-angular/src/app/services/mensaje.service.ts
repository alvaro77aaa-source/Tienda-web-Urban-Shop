import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MensajeService {
  readonly texto = signal('');
  readonly visible = signal(false);
  private temporizador?: ReturnType<typeof setTimeout>;

  mostrar(texto: string): void {
    this.texto.set(texto);
    this.visible.set(true);
    clearTimeout(this.temporizador);
    this.temporizador = setTimeout(() => this.visible.set(false), 3000);
  }
}
