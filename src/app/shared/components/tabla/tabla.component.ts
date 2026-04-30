import { Component, Input } from '@angular/core';

interface Accion {
  texto: string;
  icono: string;
  clase?: string;        
  onClick: Function;
}

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.component.html',
  styleUrls: ['./tabla.component.css']
})
export class TablaComponent {
  @Input() columnas: { campo: string; titulo: string }[] = [];
  @Input() datos: any[] = [];
  @Input() acciones: Accion[] = [];
}