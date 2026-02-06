import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ClienteService } from '../../services/cliente';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cliente-form.html',
  styleUrl: './cliente-form.css'
})
export class ClienteFormComponent implements OnInit {

  clienteService = inject(ClienteService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  
  cliente: Cliente = {
    nombre: '',
    telefono: ''
  };

  esEdicion: boolean = false;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if(id) {
        this.esEdicion = true;
        this.clienteService.buscarCliente(id).subscribe(data => this.cliente = data);
      }
    });
  }

  guardar() {
    if (this.cliente.telefono.length !== 9) {
      alert("El teléfono debe tener exactamente 9 dígitos");
      return;
    }

    if (this.esEdicion) {
      this.clienteService.modificarCliente(this.cliente.idCliente!, this.cliente).subscribe({
        next: () => this.router.navigate(['/clientes']),
        error: () => alert("Error al editar")
      });
    } else {
      this.clienteService.agregarCliente(this.cliente).subscribe({
        next: () => this.router.navigate(['/clientes']),
        error: () => alert("Error al crear")
      });
    }
  }
}