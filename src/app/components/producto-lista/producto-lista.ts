import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './producto-lista.html',
  styleUrl: './producto-lista.css'
})
export class ProductoListaComponent implements OnInit {

  private productoService = inject(ProductoService);
  private categoriaService = inject(CategoriaService);
  private cd = inject(ChangeDetectorRef);
  
  productos: Producto[] = [];
  categorias: Categoria[] = []; 
  cargando: boolean = true;

  nombreBuscar: string = '';
  categoriaSeleccionada: number | null = null;
  precioMin: number | null = null; 
  precioMax: number | null = null; 

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarProductos();
  }

  cargarCategorias() {
    this.categoriaService.listar().subscribe(data => this.categorias = data);
  }

  cargarProductos() {
    this.cargando = true;
    this.productoService.listarProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.cargando = false;
        this.cd.detectChanges();
      },
      error: (e) => {
        console.error(e);
        this.cargando = false;
      }
    });
  }

  filtrarPorCategoria() {
    if (this.categoriaSeleccionada) {
      this.cargando = true;
      this.categoriaService.listarProductosPorCategoria(this.categoriaSeleccionada)
        .subscribe(data => {
          this.productos = data;
          this.cargando = false;
          this.cd.detectChanges();
        });
    } else {
      this.cargarProductos(); 
    }
  }

  buscarPorPrecio() {
    if(this.precioMin != null && this.precioMax != null) {
      this.cargando = true;
      this.productoService.buscarPorPrecio(this.precioMin, this.precioMax).subscribe({
        next: (data) => {
          this.productos = data;
          this.cargando = false;
          this.cd.detectChanges();
        },
        error: () => {
          alert("Error al filtrar. Revisa los valores.");
          this.cargando = false;
        }
      });
    } else {
      alert("Debes ingresar Precio Mínimo y Máximo");
    }
  }

  buscarPorNombre() {
    if(this.nombreBuscar.trim()) {
      this.productoService.buscarPorNombre(this.nombreBuscar).subscribe(data => {
        this.productos = data;
        this.cd.detectChanges();
      });
    } else {
      this.cargarProductos();
    }
  }

  buscarStockBajo() {
    this.productoService.buscarStockBajo(10).subscribe(data => {
      this.productos = data;
      this.cd.detectChanges();
    });
  }

  limpiarFiltros() {
    this.nombreBuscar = '';
    this.categoriaSeleccionada = null;
    this.precioMin = null;
    this.precioMax = null;
    this.cargarProductos();
  }

  eliminarProducto(id: number) {
    if(confirm("¿Estás seguro de eliminar este producto?")) {
      this.productoService.eliminarProducto(id).subscribe({
        next: () => {
          this.cargarProductos();
          alert("Producto eliminado");
        },
        error: (e) => alert("No se pudo eliminar. Probablemente tiene ventas.")
      });
    }
  }
}