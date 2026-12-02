import { Component, computed, inject, signal } from '@angular/core';
import { Header } from './components/header';
import { Login } from './components/login';
import { ProductoCard } from './components/producto-card';
import { CarritoPanel } from './components/carrito-panel';
import { Producto } from './models/producto';
import { AuthService } from './services/auth.service';
import { CarritoService } from './services/carrito.service';
import { MensajeService } from './services/mensaje.service';
import { ProductoService } from './services/producto.service';

@Component({
  selector: 'app-root',
  imports: [Header, ProductoCard, CarritoPanel, Login],
  templateUrl: './app.html',
})
export class App {
  private productoService = inject(ProductoService);
  private carrito = inject(CarritoService);
  protected mensajes = inject(MensajeService);
  protected auth = inject(AuthService);

  protected productos = signal<Producto[]>([]);
  protected categoriaActiva = signal('');
  protected panelAbierto = signal(false);
  protected estado = signal<'cargando' | 'listo' | 'error'>('cargando');

  protected filtrados = computed(() =>
    this.categoriaActiva()
      ? this.productos().filter((p) => p.categoria === this.categoriaActiva())
      : this.productos()
  );

  constructor() {
    this.cargarProductos();
  }

  private cargarProductos(): void {
    this.productoService.listar().subscribe({
      next: (lista) => {
        this.productos.set(lista);
        this.estado.set('listo');
      },
      error: (err) => {
        console.error(err);
        this.estado.set('error');
      },
    });
  }

  protected agregar(p: Producto): void {
    this.carrito.agregar(p);
    this.mensajes.mostrar(`✅ ${p.nombre} agregado al carrito`);
  }
}
