import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Pedido, PedidoNuevo } from '../models/pedido';

@Injectable({ providedIn: 'root' })
export class PedidoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/pedidos`;

  // POST http://localhost:8080/api/pedidos  (Content-Type: application/json lo pone HttpClient)
  crear(pedido: PedidoNuevo): Observable<Pedido> {
    return this.http.post<Pedido>(this.url, pedido);
  }
}
