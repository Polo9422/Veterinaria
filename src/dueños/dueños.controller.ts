import { Controller, Get } from '@nestjs/common';
import { DueñosService } from './dueños.service';

@Controller('dueños')
export class DueñosController {
  constructor(private readonly dueñosService: DueñosService) {}

  @Get()
  listar() {
    return this.dueñosService.listar();
  }
}
