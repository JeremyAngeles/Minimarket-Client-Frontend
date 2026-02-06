import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { VentaService } from '../../services/venta';
import { DetalleVentaService } from '../../services/detalle-venta';
import { ClienteService } from '../../services/cliente';
import { ProductoService } from '../../services/producto';

import { Venta } from '../../models/venta';
import { DetalleVenta } from '../../models/detalle-venta';
import { Cliente } from '../../models/cliente';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-venta',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './venta.html',
  styleUrl: './venta.css'
})
export class VentaComponent implements OnInit {

  private ventaService = inject(VentaService);
  private detalleService = inject(DetalleVentaService);
  private clienteService = inject(ClienteService);
  private productoService = inject(ProductoService);
  private cd = inject(ChangeDetectorRef);

  clientes: Cliente[] = [];
  ventas: Venta[] = [];
  productos: Producto[] = [];

  filtroEstado: string = 'TODOS';
  fechaInicio: string = '';
  fechaFin: string = '';

  clienteSeleccionado: number | null = null;
  ventaActual: Venta | null = null; 
  carrito: DetalleVenta[] = [];
  productoSeleccionado: Producto | null = null;
  cantidad: number = 1;

  ngOnInit(): void {
    this.clienteService.listarClientes().subscribe(d => this.clientes = d);
    this.productoService.listarProductos().subscribe(d => this.productos = d);
    this.cargarTodas();
  }

  cargarTodas() {
    this.ventaService.listarVentas().subscribe({
      next: (data) => {
        this.ventas = data;
        this.cd.detectChanges();
      }
    });
  }

  cerrarVenta(idVenta: number | undefined) {
    if (!idVenta) return; 

    if (confirm("¿Confirmar que esta venta ha sido pagada y desea CERRARLA?")) {
      this.ventaService.cerrarVenta(idVenta).subscribe({
        next: () => {
          alert(" Venta cerrada exitosamente.");
          this.cargarTodas();
        },
        error: (e) => alert("Error al cerrar: " + e.message)
      });
    }
  }

  aplicarFiltros() {
    if (this.fechaInicio && this.fechaFin) {
      const inicioFijo = this.fechaInicio + 'T00:00:00';
      const finFijo    = this.fechaFin    + 'T23:59:59';

      this.ventaService.buscarPorFechas(inicioFijo, finFijo).subscribe(data => {
        this.procesarFiltroEstado(data);
      });
    } 
    else if (this.filtroEstado !== 'TODOS') {
      this.ventaService.buscarPorEstado(this.filtroEstado).subscribe(data => {
        this.ventas = data;
        this.cd.detectChanges();
      });
    } 
    else {
      this.cargarTodas();
    }
  }

  procesarFiltroEstado(data: Venta[]) {
    if (this.filtroEstado !== 'TODOS') {
      this.ventas = data.filter(v => v.estado === this.filtroEstado);
    } else {
      this.ventas = data;
    }
    this.cd.detectChanges();
  }

  limpiar() {
    this.fechaInicio = '';
    this.fechaFin = '';
    this.filtroEstado = 'TODOS';
    this.cargarTodas();
  }

  eliminarVenta(idVenta: number | undefined) {
    if (!idVenta) return;

    if (confirm("¿Estás seguro de eliminar esta venta? Esta acción no se puede deshacer.")) {
      this.ventaService.eliminar(idVenta).subscribe({
        next: () => {
          alert(" Venta eliminada correctamente.");
          this.cargarTodas();
        },
        error: (e) => alert("Error al eliminar: " + e.message)
      });
    }
  }

  volverALista() {
    this.ventaActual = null;
    this.clienteSeleccionado = null;
    this.carrito = [];
    this.cargarTodas(); 
  }

  iniciarVenta() {
    if (this.clienteSeleccionado) {
      this.ventaService.buscarVentaActiva(this.clienteSeleccionado).subscribe({
        next: (ventaEncontrada) => {
          this.ventaActual = ventaEncontrada;
          this.actualizarCarrito();
          alert(` Editando Venta #${ventaEncontrada.idVenta}`);
        },
        error: () => {
          this.crearNuevaVenta();
        }
      });
    }
  }

  crearNuevaVenta() {
    this.ventaService.crearVenta(this.clienteSeleccionado!).subscribe(data => {
      this.ventaActual = data;
    });
  }

  agregarAlCarrito() {
    if (!this.ventaActual || !this.productoSeleccionado) return;

    const detalle: DetalleVenta = {
      cantidad: this.cantidad,
      venta: { idVenta: this.ventaActual.idVenta } as Venta,
      producto: { idProducto: this.productoSeleccionado.idProducto } as Producto
    };

    this.detalleService.agregar(detalle).subscribe(() => {
      this.actualizarCarrito();
      this.productoSeleccionado = null;
      this.cantidad = 1;
    });
  }

  actualizarCarrito() {
    if (this.ventaActual?.idVenta) {
      this.detalleService.listarPorVenta(this.ventaActual.idVenta).subscribe(data => {
        this.carrito = data;
      });
    }
  }

  eliminarDelCarrito(idDetalle: number) {
    this.detalleService.eliminar(idDetalle).subscribe(() => {
      this.actualizarCarrito();
    });
  }

  finalizar() {
    if(this.ventaActual?.idVenta) {
        this.ventaService.cerrarVenta(this.ventaActual.idVenta).subscribe(() => {
            alert("Venta Guardada/Finalizada.");
            this.volverALista();
        });
    }
  }
}