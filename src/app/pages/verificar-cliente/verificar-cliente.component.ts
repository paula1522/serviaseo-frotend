import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService } from '../../core/services/cliente.service';
import { Cliente } from '../../core/models/cliente.model';

@Component({
  selector: 'app-verificar-cliente',
  templateUrl: './verificar-cliente.component.html',
  styleUrls: ['./verificar-cliente.component.css'],
})
export class VerificarClienteComponent {
  documentoForm: FormGroup;
  registroForm: FormGroup;
  clienteEncontrado: Cliente | null = null;
  buscando = false;
  registrando = false;
  mensaje = '';
  mensajeTipo: 'success' | 'danger' = 'success';

  constructor(private fb: FormBuilder, private clienteService: ClienteService) {
    // Formulario de búsqueda: solo números, mínimo 6 dígitos
    this.documentoForm = this.fb.group({
      numeroDocumento: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(6)]]
    });

    // Formulario de registro con todas las validaciones
    this.registroForm = this.fb.group({
      nombres: ['', [Validators.required, Validators.minLength(2)]],
      apellidos: ['', [Validators.required, Validators.minLength(2)]],
      tipoDocumento: ['CC', Validators.required],
      numeroDocumento: ['', [Validators.required, Validators.pattern('^[0-9]+$'), Validators.minLength(6)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{7,15}$')]],
      email: ['', [Validators.required, Validators.email]],
      direccion: ['', Validators.required]
    });
  }

  // Retorna mensaje de error específico según el campo
  getErrorMessage(controlName: string): string {
    const control = this.registroForm.get(controlName) || this.documentoForm.get(controlName);
    if (!control) return '';

    if (control.hasError('required')) return 'Campo obligatorio, Solo números (mínimo 6 dígitos)';
    if (control.hasError('pattern')) {
      if (controlName === 'numeroDocumento') return 'Solo números (mínimo 6 dígitos)';
      if (controlName === 'telefono') return 'Teléfono inválido (solo números, 7-15 dígitos)';
    }
    if (control.hasError('email')) return 'Correo electrónico inválido';
    if (control.hasError('minlength')) return 'Muy corto, mínimo 2 caracteres';
    return '';
  }

  // Verificar cliente en el backend
  verificar(): void {
    if (this.documentoForm.invalid) return;
    this.buscando = true;
    this.clienteEncontrado = null;
    const numDoc = this.documentoForm.value.numeroDocumento;

    this.clienteService.verificar(numDoc).subscribe({
      next: (cliente) => {
        this.clienteEncontrado = cliente;
        this.registroForm.patchValue(cliente);
        this.mensaje = 'Cliente encontrado';
        this.mensajeTipo = 'success';
        this.buscando = false;
      },
      error: () => {
        this.clienteEncontrado = null;
        this.registroForm.reset({ tipoDocumento: 'CC', numeroDocumento: numDoc });
        this.mensaje = 'Cliente no existe, complete el registro';
        this.mensajeTipo = 'danger';
        this.buscando = false;
      }
    });
  }

  // Registrar nuevo cliente
  registrar(): void {
    if (this.registroForm.invalid) return;
    this.registrando = true;
    const cliente: Cliente = this.registroForm.value;

    this.clienteService.registrar(cliente).subscribe({
      next: (resp) => {
        this.mensaje = `Cliente registrado exitosamente. ID: ${resp.idCliente}`;
        this.mensajeTipo = 'success';
        this.clienteEncontrado = { idCliente: resp.idCliente, ...cliente };
        this.documentoForm.patchValue({ numeroDocumento: cliente.numeroDocumento });
        this.registrando = false;
      },
      error: (err) => {
        this.mensaje = err.error?.message || 'Error al registrar';
        this.mensajeTipo = 'danger';
        this.registrando = false;
      }
    });
  }
}