import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-boton',
  templateUrl: './boton.component.html',
  styleUrls: ['./boton.component.css']
})
export class BotonComponent {
  @Input() texto = '';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() btnClass = 'btn-primary';
  @Input() icon = '';
@Input() disabled: boolean = false;
  @Output() onClick = new EventEmitter<void>();
}