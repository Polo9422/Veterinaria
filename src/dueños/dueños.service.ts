import { Injectable } from '@nestjs/common';
import { dueñosIniciales } from 'src/data';

@Injectable()
export class DueñosService {
    private dueños = [...dueñosIniciales];
  listar() {
    return this.dueños;
  }
}
