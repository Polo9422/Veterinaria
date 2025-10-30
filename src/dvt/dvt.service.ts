import { Injectable } from '@nestjs/common';
import { dvtModel } from './dvtModel';
import { dvtIniciales } from 'src/data';


@Injectable()
export class DvtService {
    registrarDvt(dvt :dvtModel){
        let newDvt = {
            "duenoId": dvt.duenoId,
            "diagnostico": dvt.diagnostico,
            "vacuna": dvt.vacuna,
            "tratamiento": dvt.tratamiento,
            "fecha": dvt.fecha
        };
        return newDvt;
    }
    listarDvt(){
        return dvtIniciales;
    }
    
}
