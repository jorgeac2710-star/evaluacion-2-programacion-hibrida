import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton
} from '@ionic/angular';

@Component({
  selector: 'app-cita-form',
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.scss'],
  imports: [
    FormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton
  ]
})
export class CitaFormComponent {

  frase: string = '';
  autor: string = '';

  @Output() nuevaCita = new EventEmitter<{
    frase: string;
    autor: string;
  }>();

  agregar(formulario: NgForm): void {

    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }

    const datos = {
      frase: this.frase.trim(),
      autor: this.autor.trim()
    };

    this.frase = '';
    this.autor = '';

    formulario.resetForm();

    this.nuevaCita.emit(datos);
  }
}