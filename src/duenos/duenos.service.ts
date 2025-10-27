import { Injectable } from '@nestjs/common';
import { dueñosIniciales } from 'src/data';
import { duenosModel } from './duenosModel';


@Injectable()
export class DuenosService {
    private duenosIniciales = [...dueñosIniciales];
  listar() {
    return this.duenosIniciales;
  }

  obtenerPorId(id: string) {
    return this.duenosIniciales.find(dueno => dueno.id === id);
  }

  eliminar(id: string) {
    const index = this.duenosIniciales.findIndex(dueno => dueno.id === id);
    if (index !== -1) {
      this.duenosIniciales.splice(index, 1);
    }
    return { mensaje: 'Dueño eliminado' };
  }

  modificar(id: string, modificarDatos: any) {
    const dueno = this.duenosIniciales.find(dueno => dueno.id === id);
    if (dueno) {
      Object.assign(dueno, modificarDatos);
    }
    return dueno;
  }

  registrarDueño(dueno: duenosModel) {
    let newDueno = {
      "id": dueno.id,
      "nombre": dueno.nombre,
      "numero_telefono": dueno.numero_telefono,
      "direccion": dueno.direccion,
      "deuda": dueno.deuda
    }
    this.duenosIniciales.push(newDueno);
    return newDueno;
  }
   /*registrarDueño(dueno: duenosModel): duenosModel {
    // Verificar si ya existe el ID
    if (this.duenos.some((d) => d.id === dueno.id)) {
      throw new Error('El ID ya existe');
    }

    this.duenos.push(dueno);
    return dueno;
  }*/
}
