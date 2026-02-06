import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-cliente-lista',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './cliente-lista.html',
  styleUrl: './cliente-lista.css'
})
export class ClienteListaComponent implements OnInit {

  private clienteService = inject(ClienteService);
  private cd = inject(ChangeDetectorRef);
  
  clientes: Cliente[] = [];
  nombreBuscar: string = '';
  telefonoBuscar: string = '';

  ngOnInit(): void {
    this.cargarClientes();
  }

  cargarClientes() {
    this.clienteService.listarClientes().subscribe({
      next: (data) => {
        this.clientes = data;
        this.cd.detectChanges();
      },
      error: (e) => alert("Error cargando clientes")
    });
  }

  eliminarCliente(id: number) {
    if(confirm("¿Eliminar Cliente?")) {
      this.clienteService.eliminarCliente(id).subscribe({
        next: () => this.cargarClientes(),
        error: () => alert("No se puede eliminar (Tiene ventas)")
      });
    }
  }

  buscarPorNombre() {
    if(this.nombreBuscar.trim()) {
      this.clienteService.buscarPorNombre(this.nombreBuscar).subscribe(data => {
        this.clientes = data;
        this.cd.detectChanges();
      });
    } else { this.cargarClientes(); }
  }

  buscarPorTelefono() {
    if(this.telefonoBuscar.trim()) {
      this.clienteService.buscarPorTelefono(this.telefonoBuscar).subscribe(data => {
        this.clientes = data;
        this.cd.detectChanges();
      });
    } else { this.cargarClientes(); }
  }

  limpiar() {
    this.nombreBuscar = '';
    this.telefonoBuscar = '';
    this.cargarClientes();
  }
}