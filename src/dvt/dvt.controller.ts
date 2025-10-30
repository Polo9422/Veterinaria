import { Body, Controller, Get, Post } from '@nestjs/common';
import { dvtModel } from './dvtModel';
import { DvtService } from './dvt.service';

@Controller('dvt')
export class DvtController {
   constructor(private readonly dvtService: DvtService) {}

   @Post()
   registrarDvt(@Body() dvt: dvtModel) {
       return this.dvtService.registrarDvt(dvt);
   }
   @Get()
   listarDvts() {
       return this.dvtService.listarDvt();
   }
}
