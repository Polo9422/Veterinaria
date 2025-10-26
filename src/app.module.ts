import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MascotasController } from './mascotas/mascotas.controller';
import { MascotasService } from './mascotas/mascotas.service';
import { DueñosController } from './dueños/dueños.controller';
import { DueñosService } from './dueños/dueños.service';
import { TurnosController } from './turnos/turnos.controller';
import { TurnosService } from './turnos/turnos.service';

@Module({
  imports: [],
  controllers: [AppController, MascotasController, DueñosController, TurnosController],
  providers: [AppService, MascotasService, DueñosService, TurnosService],
})
export class AppModule {}
