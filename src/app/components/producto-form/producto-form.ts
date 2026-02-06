import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css'
})
export class ProductoFormComponent implements OnInit {

  productoService = inject(ProductoService);
  categoriaService = inject(CategoriaService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  
  producto: Producto = {
    nombre: '',
    precio: 0,
    stock: 0,
    categoria: undefined 
  };

  categorias: Categoria[] = []; 
  esEdicion: boolean = false;

  ngOnInit(): void {
    this.categoriaService.listar().subscribe(data => this.categorias = data);
    this.route.params.subscribe(params => {
      const id = params['id'];
      if(id) {
        this.esEdicion = true;
        this.productoService.buscarProducto(id).subscribe(data => {
          this.producto = data;
        });
      }
    });
  }

  guardar() {
    console.log("ENVIANDO A JAVA:", this.producto);
    if(!this.producto.categoria) {
      alert("Debes seleccionar una categoría");
      return;
    }

    if (this.esEdicion) {
      this.productoService.modificarProducto(this.producto.idProducto!, this.producto).subscribe({
        next: () => this.router.navigate(['/productos']),
        error: (e) => alert("Error al actualizar el producto")
      });
    } else {
      this.productoService.agregarProducto(this.producto).subscribe({
        next: () => this.router.navigate(['/productos']),
        error: (e) => alert("Error al crear el producto")
      });
    }
  }
  compararCategoria(o1: Categoria, o2: Categoria): boolean {
    if (o1 === undefined && o2 === undefined) return true;
    return o1 === null || o2 === null || o1 === undefined || o2 === undefined ? false : o1.idCategoria === o2.idCategoria;
  }
}