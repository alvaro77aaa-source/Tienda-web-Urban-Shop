import { Component, inject, input, output } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { CarritoService } from '../services/carrito.service';

@Component({
  selector: 'app-header',
  template: `
    <header class="header">
      <div class="logo">👟 UrbanShop</div>
      <nav class="filtros">
        @for (f of filtros; track f.valor) {
          <button
            class="btn-filtro"
            [class.activo]="categoriaActiva() === f.valor"
            (click)="categoriaChange.emit(f.valor)"
          >
            {{ f.texto }}
          </button>
        }
      </nav>
      <div class="acciones">
        <button class="btn-carrito" (click)="abrirCarrito.emit()">
          🛒 Carrito <span>{{ carrito.unidades() }}</span>
        </button>
        <span class="usuario">👤 {{ auth.sesion()?.nombre }}</span>
        <button class="btn-salir" (click)="auth.logout()">Salir</button>
      </div>
    </header>
  `,
})
export class Header {
  protected carrito = inject(CarritoService);
  protected auth = inject(AuthService);

  // Padre -> hijo
  categoriaActiva = input('');
  // Hijo -> padre
  categoriaChange = output<string>();
  abrirCarrito = output<void>();

  protected filtros = [
    { texto: 'Todo', valor: '' },
    { texto: 'Calzado', valor: 'CALZADO' },
    { texto: 'Ropa', valor: 'ROPA' },
    { texto: 'Accesorios', valor: 'ACCESORIO' },
  ];
}
