import { Injectable } from '@nestjs/common';
import { dvtModel } from './dvtModel';
import { dvtIniciales } from 'src/data';


@Injectable()
export class DvtService {
    private dvt = [...dvtIniciales];
    
    eliminar(id: string) {
    const index = this.dvt.findIndex(item => item.duenoId == id);
    if (index !== -1) {
      const eliminado = this.dvt.splice(index, 1)[0];
      return { mensaje: 'DTV eliminado correctamente', dtv: eliminado };
    } else {
      return { mensaje: 'DTV no encontrado', id };
    }
  }

    registrarDvt(dvt :dvtModel){
        let newDvt = {
            "duenoId": dvt.duenoId,
            "diagnostico": dvt.diagnostico,
            "vacuna": dvt.vacuna,
            "tratamiento": dvt.tratamiento,
            "fecha": dvt.fecha
        };
        this.dvt.push(newDvt);
        return newDvt;
    }
    listarDvt(){
        return this.dvt;
    }
    obtenerHistorial(id: any) {
        const historial = this.dvt.filter(dvt => dvt.duenoId == id);
        if (historial.length === 0) {
            return console.log('No tiene historial');
        }
        return historial;
    }
    modificar(id: any, modificarDatos: any) {
        const dvt = this.dvt.find(dvt => dvt.duenoId == id);
        if (dvt) {
            Object.assign(dvt, modificarDatos);
        return console.log('modificado', dvt);
        }
    }
}