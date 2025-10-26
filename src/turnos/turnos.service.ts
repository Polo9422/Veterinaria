import { Injectable } from '@nestjs/common';
import { turnosIniciales } from 'src/data';

@Injectable()
export class TurnosService {
  private turnos = [...turnosIniciales];

  listar() {
    return this.turnos;
  }
}
