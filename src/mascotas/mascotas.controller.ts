import { Controller, Get } from '@nestjs/common';
import { MascotasService } from './mascotas.service';
//import { mascotasIniciales } from '../data';

@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @Get()
  listar() {
    return this.mascotasService.listar();
  }
}
