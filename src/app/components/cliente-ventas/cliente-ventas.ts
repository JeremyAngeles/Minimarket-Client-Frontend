import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

// SERVICIOS
import { ClienteService } from '../../services/cliente'; 
import { VentaService } from '../../services/venta';    

// MODELOS
import { Venta } from '../../models/venta';

@Component({
  selector: 'app-cliente-ventas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cliente-ventas.html', 
  styleUrl: './cliente-ventas.css'
})
export class ClienteVentasComponent implements OnInit {

  private clienteService = inject(ClienteService);
  private ventaService = inject(VentaService); 
  private route = inject(ActivatedRoute);
  private cd = inject(ChangeDetectorRef);
  
  ventas: Venta[] = [];
  idCliente: number = 0;
  cargando: boolean = true;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.idCliente = +params['id']; 
      if(this.idCliente) {
        this.cargarHistorial();
      }
    });
  }

  cargarHistorial() {
    this.cargando = true;
    this.clienteService.listarVentasPorCliente(this.idCliente).subscribe({
      next: (data) => {
        this.ventas = data;
        this.cargando = false;
        this.cd.detectChanges(); 
      },
      error: (e) => {
        console.error(e);
        this.cargando = false;
        this.cd.detectChanges();
      }
    });
  }

  forzarCierre(idVenta: number) {
    if(confirm(" ¿Estás seguro de forzar el cierre de esta venta?")) {
      
      this.ventaService.cerrarVenta(idVenta).subscribe({
        next: () => {
          alert(" Venta cerrada correctamente.");
          this.cargarHistorial(); 
        },
        error: (e) => alert("Error al cerrar: " + e.message)
      });

    }
  }

  eliminarVenta(idVenta: number) {
    if(confirm("¡CUIDADO! \n\nEstás a punto de eliminar permanentemente esta venta.\n¿Estás seguro?")) {
      
      this.ventaService.eliminar(idVenta).subscribe({
        next: () => {
          alert(" Venta eliminada correctamente.");
          this.cargarHistorial(); 
        },
        error: (e) => {
          console.error(e);
          alert(" No se pudo eliminar.\n\nPosible causa: La venta tiene productos asociados y la base de datos protege la integridad.");
        }
      });
    }
  }
}