import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { DuenosService } from './duenos.service';
import { duenosModel } from './duenosModel';

@Controller('duenos')
export class DuenosController {
  constructor() {}
  private duenosService = new DuenosService();
  @Get()
  listar() {
    return this.duenosService.listar();
  }

  @Get(':id')
  obtenerPorId(@Param('id') id: string) {
    return this.duenosService.obtenerPorId(id);
  }

  @Post('registrar')
  registrarDueño(@Body() dueno: duenosModel) {
    return this.duenosService.registrarDueño(dueno);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.duenosService.eliminar(id);
  }

  @Put(':id')
  modificar(@Param('id') id: string, @Body() modificarDatos: any) {
    return this.duenosService.modificar(id, modificarDatos);
  }

}
