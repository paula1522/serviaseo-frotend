import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-mensaje',
  templateUrl: './mensaje.component.html',
  styleUrls: ['./mensaje.component.css']
})
export class MensajeComponent implements OnChanges {
  @Input() mensaje = '';
  @Input() tipo: 'success' | 'danger' | 'info' = 'info';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['mensaje'] && changes['mensaje'].currentValue) {
      setTimeout(() => this.limpiar(), 5000);
    }
  }

  limpiar(): void {
    this.mensaje = '';
  }

  cerrar(): void {
    this.mensaje = '';
  }
}