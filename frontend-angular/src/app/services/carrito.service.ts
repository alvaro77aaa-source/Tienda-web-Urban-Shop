import { Injectable, computed, signal } from '@angular/core';
import { ItemCarrito } from '../models/item-carrito';
import { Producto } from '../models/producto';

const CLAVE = 'carrito'; // misma clave que usaba el JS puro

@Injectable({ providedIn: 'root' })
export class CarritoService {
  readonly items = signal<ItemCarrito[]>(this.leer());

  readonly total = computed(() =>
    this.items().reduce((suma, i) => suma + i.precio * i.cantidad, 0)
  );
  readonly unidades = computed(() =>
    this.items().reduce((suma, i) => suma + i.cantidad, 0)
  );

  agregar(p: Producto): void {
    const actual = this.items();
    const existe = actual.some((i) => i.id === p.id);
    this.actualizar(
      existe
        ? actual.map((i) => (i.id === p.id ? { ...i, cantidad: i.cantidad + 1 } : i))
        : [...actual, { id: p.id, nombre: p.nombre, precio: p.precio, cantidad: 1 }]
    );
  }

  cambiarCantidad(id: number, delta: number): void {
    this.actualizar(
      this.items()
        .map((i) => (i.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0)
    );
  }

  quitar(id: number): void {
    this.actualizar(this.items().filter((i) => i.id !== id));
  }

  vaciar(): void {
    this.actualizar([]);
  }

  private actualizar(nuevos: ItemCarrito[]): void {
    this.items.set(nuevos);
    try {
      localStorage.setItem(CLAVE, JSON.stringify(nuevos));
    } catch {
      /* localStorage no disponible: el carrito sigue funcionando en memoria */
    }
  }

  private leer(): ItemCarrito[] {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    } catch {
      return [];
    }
  }
}
