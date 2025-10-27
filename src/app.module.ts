import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MascotasController } from './mascotas/mascotas.controller';
import { MascotasService } from './mascotas/mascotas.service';
import { DuenosController } from './duenos/duenos.controller';
import { DuenosService } from './duenos/duenos.service';
import { TurnosController } from './turnos/turnos.controller';
import { TurnosService } from './turnos/turnos.service';

@Module({
  imports: [],
  controllers: [AppController, MascotasController, DuenosController, TurnosController],
  providers: [AppService, MascotasService, DuenosService, TurnosService],
})
export class AppModule {}
