import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; 
import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-categoria-manager',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './categoria-manager.html',
  styleUrl: './categoria-manager.css'
})
export class CategoriaManagerComponent implements OnInit {

  private categoriaService = inject(CategoriaService);
  private cd = inject(ChangeDetectorRef); 

  categorias: Categoria[] = [];
  nombreNueva: string = ''; 
  nombreBuscar: string = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar() {
    this.categoriaService.listar().subscribe(data => {
      this.categorias = data;
      this.cd.detectChanges();
    });
  }

  agregar() {
    if (!this.nombreNueva.trim()) return;

    const nueva: Categoria = { nombre: this.nombreNueva };

    this.categoriaService.guardar(nueva).subscribe({
      next: () => {
        this.nombreNueva = ''; 
        this.cargar(); 
      },
      error: () => alert("Error al guardar categoría")
    });
  }

  eliminar(id: number) {
    if(confirm("¿Borrar esta categoría?")) {
      this.categoriaService.eliminar(id).subscribe({
        next: () => this.cargar(),
        error: () => alert("No se puede eliminar (Probablemente tenga productos asociados)")
      });
    }
  }

  buscar() {
    if (this.nombreBuscar.trim()) {
      this.categoriaService.buscarPorNombre(this.nombreBuscar).subscribe(data => {
        this.categorias = data;
        this.cd.detectChanges();
      });
    } else {
      this.cargar();
    }
  }
}