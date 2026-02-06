import { Routes } from '@angular/router';
import { CajaComponent } from './components/caja/caja'; 
import { ProductoListaComponent } from './components/producto-lista/producto-lista';
import { ProductoFormComponent } from './components/producto-form/producto-form';

import { ClienteListaComponent } from './components/cliente-lista/cliente-lista';
import { ClienteFormComponent } from './components/cliente-form/cliente-form';
import { ClienteVentasComponent } from './components/cliente-ventas/cliente-ventas';
import { CategoriaManagerComponent } from './components/categoria-manager/categoria-manager';
import { VentaComponent } from './components/venta/venta';
export const routes: Routes = [
    { path: '', redirectTo: 'productos', pathMatch: 'full' },
    
    // RUTAS DE PRODUCTOS
    { path: 'productos', component: ProductoListaComponent },
    { path: 'producto-form', component: ProductoFormComponent },
    { path: 'producto-editar/:id', component: ProductoFormComponent },

    // RUTAS DE CLIENTES 
    { path: 'clientes', component: ClienteListaComponent },
    { path: 'cliente-form', component: ClienteFormComponent },
    { path: 'cliente-editar/:id', component: ClienteFormComponent },
    {path: 'cliente-ventas/:id', component: ClienteVentasComponent},
    
    { path: 'categorias', component: CategoriaManagerComponent },
    { path: 'ventas', component: VentaComponent },
    { path: 'caja', component: CajaComponent },
];