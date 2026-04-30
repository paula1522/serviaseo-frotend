export interface ProductoFactura {
  idProducto: number;
  cantidad: number;
}

export interface CrearFacturaRequest {
  idCliente: number;          
  idEmpleado: number;
  idTipoLimpieza: number;
  productos: { id_producto: number; cantidad: number }[];
  impuesto: number;
}

export interface FacturaListado {
  idFactura: number;
  numeroFactura: string;
  fechaEmision: string;
  cliente: string;
  empleado: string;
  tipoLimpieza: string;
  total: number;
  estado: string;
  emailEnviado: string;
  fechaEnvioEmail: string | null;
}