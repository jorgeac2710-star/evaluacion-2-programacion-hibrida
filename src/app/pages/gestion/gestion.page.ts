import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { Router } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonButton
} from '@ionic/angular';

import { Cita } from '../../models/cita';
import { CitasService } from '../../services/citas';

import { CitaComponent } from '../../components/cita/cita.component';
import { CitaFormComponent } from '../../components/cita-form/cita-form.component';

@Component({
  selector: 'app-gestion',
  templateUrl: './gestion.page.html',
  styleUrls: ['./gestion.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonContent,
    IonButton,
    CitaComponent,
    CitaFormComponent
  ]
})
export class GestionPage implements OnInit {

  citas: Cita[] = [];

  constructor(
    private citasService: CitasService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    void this.cargarCitas();
  }

  ionViewWillEnter(): void {
    void this.cargarCitas();
  }

  async cargarCitas(): Promise<void> {

    this.citas =
      await this.citasService.getCitas();

    this.changeDetectorRef.detectChanges();
  }

  async agregarCita(datos: {
    frase: string;
    autor: string;
  }): Promise<void> {

    await this.citasService.agregarCita(
      datos.frase,
      datos.autor
    );

    await this.cargarCitas();
  }

  async eliminarCita(id: number): Promise<void> {

    await this.citasService.eliminarCita(id);

    await this.cargarCitas();
  }

  volver(): void {
    this.router.navigate(['/inicio']);
  }
}