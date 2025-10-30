import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { TurnosService } from './turnos.service';

@Controller('turnos')
export class TurnosController {
  constructor(private readonly turnosService: TurnosService) {}

  @Get()
  listar() {
    return this.turnosService.listar();
  }
  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.turnosService.obtenerPorId(id);
  }
  @Put(':id')
  modificar(@Param('id') id: string, @Body() modificarDatos: any) {
    return this.turnosService.modificar(id, modificarDatos);
  }
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.turnosService.eliminar(id);
  }
  @Post('registrar')
  registrarTurno(@Body() turno: any) {
    return this.turnosService.registrarTurno(turno);
  }
}
