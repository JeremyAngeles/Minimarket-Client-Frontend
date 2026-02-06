import { Producto } from "./producto";
import { Venta } from "./venta";

export interface DetalleVenta {
    idVentaDetalle?: number;
    cantidad: number;
    precioVenta?: number; 
    subTotal?: number;
    venta?: Venta;      
    producto?: Producto; 
}