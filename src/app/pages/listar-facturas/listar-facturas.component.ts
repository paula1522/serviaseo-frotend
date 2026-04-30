import { Component, OnInit } from '@angular/core';
import { FacturaService } from '../../core/services/factura.service';
import { FacturaListado } from '../../core/models/factura.model';

@Component({
  selector: 'app-listar-facturas',
  templateUrl: './listar-facturas.component.html',
  styleUrls: ['./listar-facturas.component.css']
})
export class ListarFacturasComponent implements OnInit {

  facturas: any[] = [];
  detalleFactura: any = null;
  mostrarModal = false;
  mensaje = '';
  mensajeTipo: 'success' | 'danger' = 'success';

  // columnas de la tabla
  columnas = [
    { campo: 'idFactura', titulo: 'ID' },
    { campo: 'numeroFactura', titulo: 'Número' },
    { campo: 'cliente', titulo: 'Cliente' },
    { campo: 'totalFormateado', titulo: 'Total' },   // $ 20.000
    { campo: 'estado', titulo: 'Estado' },
    { campo: 'emailEnviado', titulo: 'Email enviado' }
  ];

  // acciones (botones por fila)
  acciones = [
    { texto: 'Detalle', icono: 'bi bi-eye', onClick: (fila: any) => this.verDetalle(fila.idFactura) },
    { texto: 'Enviar Email', icono: 'bi bi-envelope', onClick: (fila: any) => this.enviarEmail(fila) }
  ];

  constructor(private facturaService: FacturaService) {}

  ngOnInit(): void {
    this.cargarFacturas();
  }

  // carga listado
  cargarFacturas(): void {
    this.facturaService.listarFacturas().subscribe({
      next: (data: FacturaListado[]) => {
        // añade total formateado
        this.facturas = data.map(f => ({
          ...f,
          totalFormateado: `$ ${Math.round(f.total).toLocaleString('es-CO')}`
        }));
      },
      error: (err) => {
        console.error(err);
        this.mostrarMensaje('Error al cargar facturas', 'danger');
      }
    });
  }

  // abre modal con detalle
  verDetalle(idFactura: number): void {
    this.facturaService.detalleFactura(idFactura).subscribe({
      next: (data) => {
        this.detalleFactura = data;
        this.mostrarModal = true;
      },
      error: (err) => {
        console.error(err);
        this.mostrarMensaje('No se pudo cargar el detalle', 'danger');
      }
    });
  }

  // envía email si no se ha enviado antes
  enviarEmail(fila: any): void {
    const emailEnviadoStr = String(fila.emailEnviado).toLowerCase();
    const yaEnviado = emailEnviadoStr === 'sí' || emailEnviadoStr === 'si' || emailEnviadoStr === 'true';

    if (yaEnviado) {
      this.mostrarMensaje(`Correo para factura ${fila.idFactura} ya fue enviado.`, 'danger');
      return;
    }
    // si no se ha enviado, llama al servicio
    this.facturaService.enviarEmail(fila.idFactura).subscribe({
      next: () => {
        this.mostrarMensaje(`Correo enviado exitosamente para factura ${fila.idFactura}`, 'success');
        this.cargarFacturas();
      },
      error: (err) => {
        const msg = err.error?.message || 'Error al enviar correo';
        this.mostrarMensaje(msg, 'danger');
      }
    });
  }

  // cierra modal
  cerrarModal(): void {
    this.mostrarModal = false;
    this.detalleFactura = null;
  }

  // muestra mensaje temporal
  private mostrarMensaje(texto: string, tipo: 'success' | 'danger'): void {
    this.mensaje = texto;
    this.mensajeTipo = tipo;
    setTimeout(() => this.mensaje = '', 4000);
  }

  // trackby para productos
  trackByProducto(index: number, item: any): number {
    return item.idProducto || index;
  }
}