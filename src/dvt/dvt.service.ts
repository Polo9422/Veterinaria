import { Injectable } from '@nestjs/common';
import { dvtModel } from './dvtModel';
import { dvtIniciales } from 'src/data';


@Injectable()
export class DvtService {
    private dvt = [...dvtIniciales];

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
        return this.dvt.filter(dvt => dvt.duenoId == id);
      }
    modificar(id: any, modificarDatos: any) {
        const dvt = this.dvt.find(dvt => dvt.duenoId == id);
        if (dvt) {
            Object.assign(dvt, modificarDatos);
        }
        return dvt;   
    }
}    
