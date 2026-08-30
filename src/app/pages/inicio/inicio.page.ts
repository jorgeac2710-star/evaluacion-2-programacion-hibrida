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
import { ConfiguracionService } from '../../services/configuracion';
import { CitaComponent } from '../../components/cita/cita.component';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonContent,
    IonButton,
    CitaComponent
  ]
})
export class InicioPage implements OnInit {

  citaAleatoria: Cita | null = null;
  permitirEliminar: boolean = false;

  constructor(
    private citasService: CitasService,
    private configuracionService: ConfiguracionService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    void this.cargarCita();
    void this.cargarConfiguracion();
  }

  ionViewWillEnter(): void {
    void this.cargarCita();
    void this.cargarConfiguracion();
  }

  async cargarCita(): Promise<void> {

    this.citaAleatoria =
      await this.citasService.getCitaAleatoria();

    this.changeDetectorRef.detectChanges();
  }

  async cargarConfiguracion(): Promise<void> {

    this.permitirEliminar =
      await this.configuracionService
        .getPermitirEliminarInicio();

    this.changeDetectorRef.detectChanges();
  }

  async eliminarCita(id: number): Promise<void> {

    await this.citasService.eliminarCita(id);

    await this.cargarCita();
  }

  irGestion(): void {
    this.router.navigate(['/gestion']);
  }

  irConfiguracion(): void {
    this.router.navigate(['/configuracion']);
  }
}