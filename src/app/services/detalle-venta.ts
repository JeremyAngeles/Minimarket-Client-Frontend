import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { DetalleVenta } from '../models/detalle-venta';

@Injectable({
  providedIn: 'root'
})
export class DetalleVentaService {
  private http = inject(HttpClient);
  private urlBase = 'http://localhost:8080/detalleVenta-app';

  agregar(detalle: DetalleVenta): Observable<DetalleVenta> {
    return this.http.post<DetalleVenta>(`${this.urlBase}/detalle-ventas`, detalle);
  }

  listarPorVenta(idVenta: number): Observable<DetalleVenta[]> {
    return this.http.get<DetalleVenta[]>(`${this.urlBase}/ventas/${idVenta}/detalles`);
  }

  eliminar(idDetalle: number): Observable<any> {
    return this.http.delete(`${this.urlBase}/detalle-ventas/${idDetalle}`);
  }
}