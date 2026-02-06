import { Cliente } from "./cliente";

export interface Venta {
    idVenta?: number;
    fecha?: string;
    total?: number;
    estado?: string;
    cliente?: Cliente;
}