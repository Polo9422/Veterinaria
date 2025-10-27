import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { MascotasService } from './mascotas.service';
//import { mascotasIniciales } from '../data';

@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @Get()
  listar() {
    return this.mascotasService.listar();
  }
  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.mascotasService.obtenerPorId(id);
  }
  @Put(':id')
  modificar(@Param('id') id: string, @Body() modificarDatos: any) {
    return this.mascotasService.modificar(id, modificarDatos);
  } 
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.mascotasService.eliminar(id);
  }
  @Post('registrar')
  registrarMascota(@Body() mascota: any) {
    return this.mascotasService.registrarMascota(mascota);
  }
}
