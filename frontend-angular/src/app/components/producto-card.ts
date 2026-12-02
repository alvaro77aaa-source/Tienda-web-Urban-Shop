import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-producto-card',
  imports: [DecimalPipe],
  template: `
    <div class="card">
      <div class="card-img">{{ producto().imagenUrl || '📦' }}</div>
      <div class="card-body">
        <span class="card-categoria">{{ producto().categoria }}</span>
        <h3 class="card-nombre">{{ producto().nombre }}</h3>
        <p class="card-desc">{{ producto().descripcion }}</p>
        <span class="card-talla">Talla: {{ producto().talla }} | Stock: {{ producto().stock }}</span>
        <span class="card-precio">S/ {{ producto().precio | number: '1.2-2' }}</span>
        <button class="btn-agregar" (click)="agregar.emit(producto())">🛒 Agregar al carrito</button>
      </div>
    </div>
  `,
})
export class ProductoCard {
  producto = input.required<Producto>();
  agregar = output<Producto>();
}
