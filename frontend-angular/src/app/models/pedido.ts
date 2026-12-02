// Cuerpo que se envía en POST /api/pedidos (entidad Pedido.java)
export interface PedidoNuevo {
  cliente: string;
  email: string;
  total: number;
  detalle: string;
}

// Respuesta del backend (incluye id y fecha generados)
export interface Pedido extends PedidoNuevo {
  id: number;
  fecha: string;
}
