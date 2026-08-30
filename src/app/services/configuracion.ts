import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracionService {

  private readonly CLAVE_ELIMINAR_INICIO =
    'permitirEliminarInicio';

  constructor() { }

  async getPermitirEliminarInicio(): Promise<boolean> {

    const resultado = await Preferences.get({
      key: this.CLAVE_ELIMINAR_INICIO
    });

    if (resultado.value === null) {
      return false;
    }

    return resultado.value === 'true';
  }

  async setPermitirEliminarInicio(
    valor: boolean
  ): Promise<void> {

    await Preferences.set({
      key: this.CLAVE_ELIMINAR_INICIO,
      value: valor.toString()
    });
  }
}