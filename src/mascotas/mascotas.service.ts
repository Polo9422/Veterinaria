import { Injectable } from '@nestjs/common';
import { mascotasIniciales } from '../data';
import { mascotasModel } from './mascotasModel';

@Injectable()
export class MascotasService {
  private mascotas = [...mascotasIniciales];

  listar() {
    return this.mascotas;
  }

  obtenerPorId(id: string) {
    return this.mascotas.find(mascota => mascota.id === id);
  }
  eliminar(id: string) {
    const index = this.mascotas.findIndex(mascota => mascota.id === id);
    if (index !== -1) {
      this.mascotas.splice(index, 1);
    }
    return { mensaje: 'Mascota eliminada' };
  }
  modificar(id: string, modificarDatos: any) {
    const mascota = this.mascotas.find(mascota => mascota.id === id);
    if (mascota) {
      Object.assign(mascota, modificarDatos);
    }
    return mascota;
  }
  registrarMascota(mascota: mascotasModel) {
    let newMascota = {
      "id": mascota.id,
      "nombre": mascota.nombre,
      "diagnostico": mascota.diagnostico,
      "vacunas": mascota.vacunas,
      "tratamiento": mascota.tratamiento,
      "turno": mascota.turno,
      "duenoId": mascota.duenoId
    }
    this.mascotas.push(newMascota);
    return newMascota;
  }
  
}