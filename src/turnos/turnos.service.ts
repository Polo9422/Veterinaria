import { Injectable } from '@nestjs/common';
import { turnosIniciales } from 'src/data';
import { turnosModel } from './turnosModel';

@Injectable()
export class TurnosService {
  private turnos = [...turnosIniciales];

  listar() {
    return this.turnos;
  }
  obtenerPorId(id: string) {
    return this.turnos.find(turno => turno.mascotaId === id);
  }
  eliminar(id: string) {
    const index = this.turnos.findIndex(turno => turno.mascotaId === id);
    if (index !== -1) {
      this.turnos.splice(index, 1);
    }
    return { mensaje: 'Turno eliminado' };
  }
  modificar(id: string, modificarDatos: any) {
    const turno = this.turnos.find(turno => turno.mascotaId === id);
    if (turno) {
      Object.assign(turno, modificarDatos);
    }
    return turno;
  }
  registrarTurno(turno: turnosModel) {
    let newTurno = {
      "mascotaId": turno.mascotaId,
      "fecha": turno.fecha,
      "situacion": turno.situacion,
    };
    this.turnos.push(newTurno);
    return newTurno;
  }
}
