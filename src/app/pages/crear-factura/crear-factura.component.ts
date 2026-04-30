import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FacturaService } from '../../core/services/factura.service';
import { ProductoService } from '../../core/services/producto.service';
import { TipoLimpiezaService } from '../../core/services/tipo-limpieza.service';
import { ClienteService } from '../../core/services/cliente.service';
import { Producto } from '../../core/models/producto.model';
import { TipoLimpieza } from '../../core/models/tipo-limpieza.model';
import { Cliente } from '../../core/models/cliente.model';

@Component({
  selector: 'app-crear-factura',
  templateUrl: './crear-factura.component.html',
  styleUrls: ['./crear-factura.component.css']
})
export class CrearFacturaComponent implements OnInit {

  facturaForm: FormGroup;
  productosDisponibles: Producto[] = [];
  tiposLimpieza: TipoLimpieza[] = [];
  clienteBuscado: Cliente | null = null;
  buscandoCliente = false;
  mensaje = '';
  mensajeTipo: 'success' | 'danger' = 'success';
  impuestoPorcentaje = 19;

  constructor(
    private fb: FormBuilder,
    private facturaService: FacturaService,
    private productoService: ProductoService,
    private tipoLimpiezaService: TipoLimpiezaService,
    private clienteService: ClienteService,
    private router: Router
  ) {
    this.facturaForm = this.fb.group({
      numeroDocumento: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(6)]],
      idCliente: [null, Validators.required],
      idEmpleado: [1, Validators.required],
      idTipoLimpieza: [null, Validators.required],
      productos: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.cargarProductos();
    this.cargarTiposLimpieza();
  }

  getErrorMessage(controlName: string): string {
    const control = this.facturaForm.get(controlName);
    if (!control) return '';
    if (control.hasError('required')) return 'Campo obligatorio';
    if (control.hasError('pattern')) return 'Solo números';
    if (control.hasError('minlength')) return 'Mínimo 6 dígitos';
    return '';
  }

  cargarProductos(): void {
    this.productoService.listarProductos().subscribe({
      next: (data) => this.productosDisponibles = data,
      error: () => this.mostrarError('Error al cargar productos')
    });
  }

  cargarTiposLimpieza(): void {
    this.tipoLimpiezaService.listarTipos().subscribe({
      next: (data) => this.tiposLimpieza = data,
      error: () => this.mostrarError('Error al cargar tipos de limpieza')
    });
  }

  buscarCliente(): void {
    const numDoc = this.facturaForm.get('numeroDocumento')?.value;
    if (this.facturaForm.get('numeroDocumento')?.invalid) {
      this.mensaje = 'Documento inválido (solo números, 6+ dígitos)';
      this.mensajeTipo = 'danger';
      return;
    }
    this.buscandoCliente = true;
    this.clienteService.verificar(numDoc).subscribe({
      next: (cliente) => {
        this.clienteBuscado = cliente;
        this.facturaForm.patchValue({ idCliente: cliente.idCliente });
        this.mensaje = 'Cliente encontrado';
        this.mensajeTipo = 'success';
        this.buscandoCliente = false;
      },
      error: () => {
        this.clienteBuscado = null;
        this.facturaForm.patchValue({ idCliente: null });
        this.mensaje = 'Cliente no registrado. Regístrelo primero.';
        this.mensajeTipo = 'danger';
        this.buscandoCliente = false;
      }
    });
  }

  get productosFormArray(): FormArray {
    return this.facturaForm.get('productos') as FormArray;
  }

  agregarProducto(): void {
    this.productosFormArray.push(this.fb.group({
      idProducto: [null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      precioUnitario: [{ value: 0, disabled: true }],
      subtotal: [{ value: 0, disabled: true }]
    }));
  }

  eliminarProducto(index: number): void {
    this.productosFormArray.removeAt(index);
  }

  onProductoChange(index: number): void {
    const group = this.productosFormArray.at(index) as FormGroup;
    const id = group.get('idProducto')?.value;
    const prod = this.productosDisponibles.find(p => p.idProducto === id);
    if (prod) {
      group.patchValue({ precioUnitario: prod.precioUnitario });
      this.actualizarSubtotal(index);
    }
  }

  actualizarSubtotal(index: number): void {
    const group = this.productosFormArray.at(index) as FormGroup;
    const cantidad = group.get('cantidad')?.value || 0;
    const precio = group.get('precioUnitario')?.value || 0;
    group.patchValue({ subtotal: cantidad * precio });
  }

  get subtotalProductos(): number {
    let total = 0;
    for (let i = 0; i < this.productosFormArray.length; i++) {
      total += this.productosFormArray.at(i).get('subtotal')?.value || 0;
    }
    return total;
  }

  get precioLimpieza(): number {
    const id = this.facturaForm.get('idTipoLimpieza')?.value;
    const tipo = this.tiposLimpieza.find(t => t.idTipoLimpieza === id);
    return tipo ? tipo.precioBase : 0;
  }

  get subtotalTotal(): number {
    return this.subtotalProductos + this.precioLimpieza;
  }

  get valorImpuesto(): number {
    return this.subtotalTotal * (this.impuestoPorcentaje / 100);
  }

  get totalFactura(): number {
    return this.subtotalTotal + this.valorImpuesto;
  }

  guardarFactura(): void {
    if (this.facturaForm.invalid) {
      this.mensaje = 'Complete cliente y tipo limpieza';
      this.mensajeTipo = 'danger';
      return;
    }
    if (this.productosFormArray.length === 0) {
      this.mensaje = 'Agregue al menos un producto';
      this.mensajeTipo = 'danger';
      return;
    }
    const idCliente = this.facturaForm.get('idCliente')?.value;
    if (!idCliente) {
      this.mensaje = 'Debe buscar y seleccionar un cliente válido';
      this.mensajeTipo = 'danger';
      return;
    }

    const productos = this.productosFormArray.value.map((p: any) => ({
      id_producto: p.idProducto,
      cantidad: p.cantidad
    }));

    const request = {
      idCliente: idCliente,
      idEmpleado: this.facturaForm.value.idEmpleado,
      idTipoLimpieza: this.facturaForm.value.idTipoLimpieza,
      productos: productos,
      impuesto: this.impuestoPorcentaje
    };

    console.log('📤 Enviando factura:', JSON.stringify(request, null, 2));

    this.facturaService.crearFactura(request).subscribe({
      next: (resp) => {
        this.mensaje = `Factura creada. ID: ${resp.idFactura}`;
        this.mensajeTipo = 'success';
        setTimeout(() => this.router.navigate(['/facturas']), 2000);
      },
      error: (err) => {
        console.error('❌ Error factura:', err);
        this.mensaje = err.error?.message || 'Error al crear factura';
        this.mensajeTipo = 'danger';
      }
    });
  }

  private mostrarError(texto: string): void {
    this.mensaje = texto;
    this.mensajeTipo = 'danger';
    console.error(texto);
  }
}