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
  IonToggle,
  IonButton
} from '@ionic/angular';

import { ConfiguracionService } from '../../services/configuracion';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonContent,
    IonToggle,
    IonButton
  ]
})
export class ConfiguracionPage implements OnInit {

  permitirEliminar: boolean = false;

  constructor(
    private configuracionService: ConfiguracionService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    void this.cargarConfiguracion();
  }

  ionViewWillEnter(): void {
    void this.cargarConfiguracion();
  }

  async cargarConfiguracion(): Promise<void> {

    this.permitirEliminar =
      await this.configuracionService
        .getPermitirEliminarInicio();

    this.changeDetectorRef.detectChanges();
  }

  async cambiarConfiguracion(
    valor: boolean
  ): Promise<void> {

    this.permitirEliminar = valor;

    await this.configuracionService
      .setPermitirEliminarInicio(valor);

    this.changeDetectorRef.detectChanges();
  }

  volver(): void {
    this.router.navigate(['/inicio']);
  }
}