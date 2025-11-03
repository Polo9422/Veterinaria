import { Injectable } from '@nestjs/common';
import { turnosIniciales } from 'src/data';
import { turnosModel } from './turnosModel';
import { datosCombinados } from 'src/data'; 

@Injectable()
export class TurnosService {
  turnos = [...turnosIniciales];
  private datosCombinados = [...datosCombinados];
  private turnosIniciales = [...turnosIniciales];
  listar() {
    return this.turnos;
  }
  obtenerPorId(id: string) {
    return this.turnos.find(turno => turno.duenoId === id);
  }
  eliminar(id: string) {
    const index = this.turnos.findIndex(turno => turno.duenoId === id);
    if (index !== -1) {
      this.turnos.splice(index, 1);
    }
    return { mensaje: 'Turno eliminado' };
  }
modificar(id: string, modificarDatos: any) {
  const turno = this.turnos.find(turno => turno.duenoId == id);
  if (turno) {
    Object.assign(turno, modificarDatos);
    return { mensaje: 'Turno modificado', turno };
  } else {
    return { mensaje: 'Turno no encontrado', id };
  }
}

  registrarTurno(turno: turnosModel) {
    let newTurno = {
      "duenoId": turno.duenoId,
      "fecha": turno.fecha,
      "situacion": turno.situacion,
      "id": turno.id
    };
    this.turnos.push(newTurno);
    return newTurno;
  }

turnosProximos() {
  const hoy = new Date("2025-10-20"); // fecha fija de prueba

  const proximos = this.turnos.filter((t) => {
    if (!t.fecha) {
      console.log('Turno sin fecha:', t);
      return false;
    }
    const fechaTurno = t.fecha; 

    console.log("Comparando:", fechaTurno, ">", hoy, "→", fechaTurno > hoy);
    return fechaTurno > hoy;
  });

  console.log('Turnos próximos:', proximos);
  return proximos;
}
}
