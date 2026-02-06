import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';
import { Venta } from '../models/venta';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  
  private http = inject(HttpClient);
 
  private url = 'http://localhost:8080/cliente-app/clientes';

  constructor() { }

  // --- CRUD CLIENTES ---
  listarClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }

  agregarCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.url, cliente);
  }

  buscarCliente(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.url}/${id}`);
  }

  modificarCliente(id: number, cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.url}/${id}`, cliente);
  }

  eliminarCliente(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  listarVentasPorCliente(id: number): Observable<Venta[]> {
  
    return this.http.get<Venta[]>(`${this.url}/${id}/ventas`);
  }

  buscarPorNombre(nombre: string): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.url}/buscar-por-nombre?nombre=${nombre}`);
  }

  buscarPorTelefono(telefono: string): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.url}/buscar-por-telefono?telefono=${telefono}`);
  }
}