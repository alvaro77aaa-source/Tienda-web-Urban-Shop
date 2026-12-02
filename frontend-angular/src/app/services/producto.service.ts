import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api.config';
import { Producto } from '../models/producto';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/productos`;

  // GET http://localhost:8080/api/productos
  listar(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url);
  }

  // GET http://localhost:8080/api/productos/categoria/CALZADO
  porCategoria(categoria: string): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/categoria/${categoria}`);
  }

  // GET http://localhost:8080/api/productos/1
  obtener(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.url}/${id}`);
  }
}
