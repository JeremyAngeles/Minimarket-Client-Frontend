import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';
import { Categoria } from '../models/categoria';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8080/producto-app/productos';
  private urlCategoria = 'http://localhost:8080/categoria-app/categorias';

  constructor() { }

  listarProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.url);
  }

  agregarProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(this.url, producto);
  }

  buscarProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.url}/${id}`);
  }

  modificarProducto(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.url}/${id}`, producto);
  }

  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  // BÚSQUEDAS
  buscarPorNombre(nombre: string): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/buscar-por-nombre?nombre=${nombre}`);
  }

  buscarPorPrecio(min: number, max: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/buscar-precio?precioMin=${min}&precioMax=${max}`);
  }

  buscarStockBajo(stock: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/buscar-stock-bajo?stock=${stock}`);
  }

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.urlCategoria);
  }
}