import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { dvtModel } from './dvtModel';
import { DvtService } from './dvt.service';

@Controller('dvt')
export class DvtController {
   constructor(private readonly dvtService: DvtService) {}

   @Post('registrar')
   registrarDvt(@Body() dvt: dvtModel) {
         return this.dvtService.registrarDvt(dvt);
   }
   @Get()
   listarDvts() {
       return this.dvtService.listarDvt();
   }
   @Delete(':id')
    eliminar(@Param('id') id: string) {
    return this.dvtService.eliminar(id);
    }   
   @Get('historial/:id') 
   obtenerHistorial(@Param('id') id: any) {
       return this.dvtService.obtenerHistorial(id);
   }    
   @Put(':id')
   modificar(@Param('id') id: string, @Body() modificarDatos: any) {
       return this.dvtService.modificar(id, modificarDatos);
   }

}
