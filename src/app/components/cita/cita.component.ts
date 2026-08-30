import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonButton
} from '@ionic/angular';

import { Cita } from '../../models/cita';

@Component({
  selector: 'app-cita',
  templateUrl: './cita.component.html',
  styleUrls: ['./cita.component.scss'],
  standalone: true,
  imports: [
    IonCard,
    IonCardContent,
    IonButton
  ]
})
export class CitaComponent {

  @Input() cita!: Cita;

  @Input() mostrarEliminar: boolean = false;

  @Output() solicitarEliminar = new EventEmitter<number>();

  eliminar(): void {
    this.solicitarEliminar.emit(this.cita.id);
  }
}
