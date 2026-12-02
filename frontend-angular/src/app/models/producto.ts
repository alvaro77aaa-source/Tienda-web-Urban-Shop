// Misma estructura que la entidad Producto.java del backend
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: 'CALZADO' | 'ROPA' | 'ACCESORIO';
  precio: number;
  talla: string;
  stock: number;
  imagenUrl: string;
}
