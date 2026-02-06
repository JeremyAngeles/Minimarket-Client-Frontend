import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';
import { Producto } from '../models/producto';
@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  private http = inject(HttpClient);
 
  private url = 'http://localhost:8080/categoria-app/categorias';

  constructor() { }


  listar(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }


  guardar(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(this.url, categoria);
  }


  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

 
  buscarPorNombre(nombre: string): Observable<Categoria[]> {
  
    return this.http.get<Categoria[]>(`${this.url}/buscar-nombre-categoria?nombre=${nombre}`);
  }
  

  listarProductosPorCategoria(id: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.url}/${id}/productos`);
  }
}
