import { Injectable } from '@nestjs/common';
import { mascotasIniciales } from '../data';

@Injectable()
export class MascotasService {
  private mascotas = [...mascotasIniciales];

  listar() {
    return this.mascotas;
  }
}
