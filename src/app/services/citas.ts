import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';

import {
  CapacitorSQLite,
  SQLiteConnection,
  SQLiteDBConnection
} from '@capacitor-community/sqlite';

import { Cita } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  private sqlite: SQLiteConnection;
  private db: SQLiteDBConnection | null = null;

  private readonly nombreBD = 'citas_db';

  // Solo se utiliza como respaldo durante ionic serve
  private readonly claveWeb = 'citas_web';

  private inicializado: boolean = false;

  private citasIniciales: Cita[] = [
    {
      id: 1,
      frase:
        'El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.',
      autor:
        'Ralph Waldo Emerson'
    },
    {
      id: 2,
      frase:
        'La felicidad no es algo hecho. Proviene de tus propias acciones.',
      autor:
        'Dalai Lama'
    },
    {
      id: 3,
      frase:
        'Nuestra mayor gloria no está en no caer nunca, sino en levantarnos cada vez que caemos.',
      autor:
        'Confucio'
    },
    {
      id: 4,
      frase:
        'La vida es lo que pasa mientras estás ocupado haciendo otros planes.',
      autor:
        'John Lennon'
    }
  ];

  constructor() {

    this.sqlite =
      new SQLiteConnection(CapacitorSQLite);
  }


  async inicializarBaseDatos(): Promise<void> {

    if (this.inicializado) {
      return;
    }

    // En navegador se utiliza almacenamiento
    // de respaldo para desarrollo.
    
    if (!Capacitor.isNativePlatform()) {

      this.inicializarWeb();

      this.inicializado = true;

      return;
    }


    // En Android/iOS se utilizo SQLite real.

    const consistencia =
      await this.sqlite
        .checkConnectionsConsistency();

    const existeConexion =
      await this.sqlite.isConnection(
        this.nombreBD,
        false
      );


    if (
      consistencia.result &&
      existeConexion.result
    ) {

      this.db =
        await this.sqlite.retrieveConnection(
          this.nombreBD,
          false
        );

    } else {

      this.db =
        await this.sqlite.createConnection(
          this.nombreBD,
          false,
          'no-encryption',
          1,
          false
        );
    }


    await this.db.open();


    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS citas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        frase TEXT NOT NULL,
        autor TEXT NOT NULL
      );
    `);


    await this.insertarCitasInicialesSQLite();

    this.inicializado = true;
  }

  // SQLITE - ANDROID / IOS

  private async insertarCitasInicialesSQLite():
    Promise<void> {

    if (!this.db) {
      return;
    }


    const resultado =
      await this.db.query(
        'SELECT COUNT(*) AS total FROM citas;'
      );


    const total =
      Number(
        resultado.values?.[0]?.total ?? 0
      );


    if (total > 0) {
      return;
    }


    for (const cita of this.citasIniciales) {

      await this.db.run(
        `
        INSERT INTO citas (frase, autor)
        VALUES (?, ?);
        `,
        [
          cita.frase,
          cita.autor
        ]
      );
    }
  }

  // RESPALDO PARA IONIC SERVE

  private inicializarWeb(): void {

    const datos =
      localStorage.getItem(this.claveWeb);


    if (datos === null) {

      localStorage.setItem(
        this.claveWeb,
        JSON.stringify(this.citasIniciales)
      );
    }
  }


  private obtenerCitasWeb(): Cita[] {

    const datos =
      localStorage.getItem(this.claveWeb);


    if (datos === null) {
      return [];
    }


    try {

      return JSON.parse(datos) as Cita[];

    } catch {

      return [];
    }
  }


  private guardarCitasWeb(
    citas: Cita[]
  ): void {

    localStorage.setItem(
      this.claveWeb,
      JSON.stringify(citas)
    );
  }

  // MÉTODOS PÚBLICOS
  
  async getCitas(): Promise<Cita[]> {

    await this.inicializarBaseDatos();


    if (!Capacitor.isNativePlatform()) {

      return this.obtenerCitasWeb();
    }


    if (!this.db) {
      return [];
    }


    const resultado =
      await this.db.query(`
        SELECT id, frase, autor
        FROM citas
        ORDER BY id;
      `);


    return (resultado.values ?? []).map(
      fila => ({
        id: Number(fila.id),
        frase: String(fila.frase),
        autor: String(fila.autor)
      })
    );
  }


  async getCitaAleatoria():
    Promise<Cita | null> {

    await this.inicializarBaseDatos();


    if (!Capacitor.isNativePlatform()) {

      const citas =
        this.obtenerCitasWeb();


      if (citas.length === 0) {
        return null;
      }


      const posicion =
        Math.floor(
          Math.random() * citas.length
        );


      return citas[posicion];
    }


    if (!this.db) {
      return null;
    }


    const resultado =
      await this.db.query(`
        SELECT id, frase, autor
        FROM citas
        ORDER BY RANDOM()
        LIMIT 1;
      `);


    if (
      !resultado.values ||
      resultado.values.length === 0
    ) {
      return null;
    }


    const fila =
      resultado.values[0];


    return {
      id: Number(fila.id),
      frase: String(fila.frase),
      autor: String(fila.autor)
    };
  }


  async agregarCita(
    frase: string,
    autor: string
  ): Promise<void> {

    await this.inicializarBaseDatos();


    if (!Capacitor.isNativePlatform()) {

      const citas =
        this.obtenerCitasWeb();


      const nuevaCita: Cita = {
        id: Date.now(),
        frase: frase,
        autor: autor
      };


      citas.push(nuevaCita);

      this.guardarCitasWeb(citas);

      return;
    }


    if (!this.db) {
      return;
    }


    await this.db.run(
      `
      INSERT INTO citas (frase, autor)
      VALUES (?, ?);
      `,
      [
        frase,
        autor
      ]
    );
  }


  async eliminarCita(
    id: number
  ): Promise<void> {

    await this.inicializarBaseDatos();


    if (!Capacitor.isNativePlatform()) {

      let citas =
        this.obtenerCitasWeb();


      citas =
        citas.filter(
          cita => cita.id !== id
        );


      this.guardarCitasWeb(citas);

      return;
    }


    if (!this.db) {
      return;
    }


    await this.db.run(
      `
      DELETE FROM citas
      WHERE id = ?;
      `,
      [id]
    );
  }
}