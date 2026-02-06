import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Venta } from '../models/venta';

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  
  private http = inject(HttpClient);

  private url = 'http://localhost:8080/venta-app/ventas';

  crearVenta(idCliente: number): Observable<Venta> {
    return this.http.post<Venta>(`${this.url}/cliente/${idCliente}`, {});
  }

  cerrarVenta(idVenta: number): Observable<Venta> {
    return this.http.put<Venta>(`${this.url}/${idVenta}/cerrar`, {});
  }

  eliminar(idVenta: number): Observable<any> {
    return this.http.delete(`${this.url}/${idVenta}`);
  }
  
  buscarVentaActiva(idCliente: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.url}/activa/${idCliente}`);
  }

  listarVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.url);
  }

  buscarPorEstado(estado: string): Observable<Venta[]> {
    return this.http.get<Venta[]>(`${this.url}/buscar-por-estado?estado=${estado}`);
  }

  buscarPorFechas(inicio: string, fin: string): Observable<Venta[]> {
    return this.http.get<Venta[]>(`${this.url}/buscar-fechas?inicio=${inicio}&fin=${fin}`);
  }
}