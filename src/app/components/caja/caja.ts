import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ClienteService } from '../../services/cliente';
import { VentaService } from '../../services/venta';
import { DetalleVentaService } from '../../services/detalle-venta';
import { ProductoService } from '../../services/producto';
import { Cliente } from '../../models/cliente';
import { Venta } from '../../models/venta';
import { DetalleVenta } from '../../models/detalle-venta';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-caja',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './caja.html',
  styleUrl: './caja.css'
})
export class CajaComponent implements OnInit {

  private clienteService = inject(ClienteService);
  private ventaService = inject(VentaService);
  private detalleService = inject(DetalleVentaService);
  private productoService = inject(ProductoService);

  clientes: Cliente[] = [];
  hoy: Date = new Date();
  productos: Producto[] = [];
  cajaAbierta: boolean = false;
  ventaActual: Venta | null = null;
  
  clienteSeleccionado: number | null = null;
  productoSeleccionado: Producto | null = null;
  cantidad: number = 1;
  carrito: DetalleVenta[] = [];

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  cargarDatosIniciales() {
    this.clienteService.listarClientes().subscribe(data => this.clientes = data);
    this.productoService.listarProductos().subscribe(data => this.productos = data);
  }

  abrirCaja() {
    if (!this.clienteSeleccionado) {
      alert(" Selecciona un cliente primero.");
      return;
    }

    const clienteObj = this.clientes.find(c => c.idCliente === this.clienteSeleccionado);

    this.ventaActual = {
      idVenta: 0, 
      fecha: new Date().toISOString(), 
      estado: 'EN PROCESO',
      total: 0,
      cliente: clienteObj
    };

    this.cajaAbierta = true;
    this.carrito = [];
  }

  agregarProducto() {
    if (!this.productoSeleccionado) return;

    if (this.productoSeleccionado.stock < this.cantidad) {
      alert(" Stock insuficiente.");
      return;
    }

    const detalleTemporal: DetalleVenta = {
      producto: this.productoSeleccionado,
      cantidad: this.cantidad,
      precioVenta: this.productoSeleccionado.precio,
      subTotal: this.productoSeleccionado.precio * this.cantidad,
      venta: undefined 
    };

    this.carrito.push(detalleTemporal);

    this.productoSeleccionado.stock -= this.cantidad;
    this.productoSeleccionado = null;
    this.cantidad = 1;
  }

  actualizarCarrito() {
    if (this.ventaActual?.idVenta) {
      this.detalleService.listarPorVenta(this.ventaActual.idVenta).subscribe(data => {
        this.carrito = data;
      });
    }
  }

 quitarProducto(index: number) {
    if(confirm("¿Quitar producto del carrito?")) {
        const itemEliminado = this.carrito[index];
        const productoEnCatalogo = this.productos.find(p => p.idProducto === itemEliminado.producto?.idProducto);
        
        if (productoEnCatalogo) {
            productoEnCatalogo.stock += itemEliminado.cantidad;
        }

        this.carrito.splice(index, 1);
    }
  }
  cerrarCaja() {
    if (this.carrito.length === 0) {
      alert(" El carrito está vacío.");
      return;
    }

    const total = this.calcularTotal();

    if (confirm(`¿Confirmar venta por S/ ${total}?`)) {
      
      this.ventaService.crearVenta(this.clienteSeleccionado!).subscribe({
        
        next: (ventaGuardada) => {
          const peticionesDetalles = this.carrito.map(item => {
            item.venta = ventaGuardada;
            return this.detalleService.agregar(item);
          });
          forkJoin(peticionesDetalles).subscribe({
            next: () => {
              this.finalizarProceso(ventaGuardada.idVenta!);
              this.resetearCaja();
            },
            error: (e) => alert("Error guardando productos: " + e.message)
          });
        },
        
        error: (e) => alert("Error al crear la venta: " + e.message)
      });
    }
  }

  resetearCaja() {
    this.cajaAbierta = false;        
    this.ventaActual = null;         
    this.clienteSeleccionado = null;  
    this.carrito = [];               
    this.productoSeleccionado = null; 
    this.cantidad = 1;
    
    this.cargarDatosIniciales(); 
  }

  finalizarProceso(idVenta: number) {
    
    this.ventaService.cerrarVenta(idVenta).subscribe(() => {
        
        alert(`¡Venta #${idVenta} finalizada con éxito!`);

        this.cajaAbierta = false; 
        this.ventaActual = null;          
        this.clienteSeleccionado = null; 
        this.carrito = [];              
        this.cantidad = 1;              
        this.productoSeleccionado = null; 
        
        this.cargarDatosIniciales(); 
    });
  }
  
crearNuevaVenta() {
    this.ventaService.crearVenta(this.clienteSeleccionado!).subscribe({
      next: (venta) => {
        this.ventaActual = venta;
        this.cajaAbierta = true;
        this.carrito = []; 
        alert(`Nuevo Ticket Abierto: #${venta.idVenta}`);
      },
      error: (e) => alert(" Error al crear venta: " + e.message)
    });
  }
  calcularTotal(): number {
    return this.carrito.reduce((sum, item) => sum + (item.subTotal || 0), 0);
  }
  
}