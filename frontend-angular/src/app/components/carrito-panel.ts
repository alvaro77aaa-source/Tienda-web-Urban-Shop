import { Component, inject, input, output, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { CarritoService } from '../services/carrito.service';
import { MensajeService } from '../services/mensaje.service';
import { PedidoService } from '../services/pedido.service';

@Component({
  selector: 'app-carrito-panel',
  imports: [DecimalPipe],
  template: `
    <aside class="panel-carrito" [class.oculto]="!abierto()">
      <div class="panel-header">
        <h2>🛒 Tu Carrito</h2>
        <button class="btn-cerrar" (click)="cerrar.emit()">✖</button>
      </div>

      <div class="lista-carrito">
        @for (i of carrito.items(); track i.id) {
          <div class="item-carrito">
            <div>
              <strong>{{ i.nombre }}</strong><br />
              S/ {{ i.precio | number: '1.2-2' }} c/u
            </div>
            <div class="cantidad-controls">
              <button class="btn-cant" (click)="carrito.cambiarCantidad(i.id, -1)">−</button>
              <span>{{ i.cantidad }}</span>
              <button class="btn-cant" (click)="carrito.cambiarCantidad(i.id, 1)">+</button>
              <button class="btn-quitar" (click)="carrito.quitar(i.id)">🗑</button>
            </div>
          </div>
        } @empty {
          <p class="carrito-vacio">Tu carrito está vacío 🛒</p>
        }
      </div>

      <div class="panel-footer">
        <p class="total">Total: <span>S/ {{ carrito.total() | number: '1.2-2' }}</span></p>
        <p class="comprador">Comprando como <strong>{{ auth.sesion()?.nombre }}</strong><br />{{ auth.sesion()?.email }}</p>
        <button class="btn-comprar" [disabled]="enviando()" (click)="finalizarCompra()">
          ✅ Finalizar Compra
        </button>
      </div>
    </aside>
  `,
})
export class CarritoPanel {
  protected carrito = inject(CarritoService);
  protected auth = inject(AuthService);
  private pedidos = inject(PedidoService);
  private mensajes = inject(MensajeService);

  abierto = input(false);
  cerrar = output<void>();

  protected enviando = signal(false);

  protected finalizarCompra(): void {
    if (this.carrito.items().length === 0) {
      this.mensajes.mostrar('⚠️ Tu carrito está vacío');
      return;
    }
    const sesion = this.auth.sesion();
    if (!sesion) {
      this.mensajes.mostrar('⚠️ Inicia sesión para comprar');
      return;
    }
    const cliente = sesion.nombre;

    const pedido = {
      cliente,
      email: sesion.email,
      total: this.carrito.total(),
      detalle: this.carrito.items().map((i) => `${i.nombre} x${i.cantidad}`).join(', '),
    };

    this.enviando.set(true);
    this.pedidos.crear(pedido).subscribe({
      next: (creado) => {
        this.carrito.vaciar();
        this.enviando.set(false);
        this.cerrar.emit();
        this.mensajes.mostrar(`🎉 Pedido #${creado.id} registrado. ¡Gracias por tu compra, ${cliente}!`);
      },
      error: (err) => {
        console.error(err);
        this.enviando.set(false);
        this.mensajes.mostrar('⚠️ No se pudo registrar el pedido');
      },
    });
  }
}
