- Hacer carpetas con services y controller  
- Crear funciones 
- Probar en postman 

Inicializo con: npm run start:dev

**Mascotas**

- Registrar (Recorre modeloMascota y rellena los parametros)
- Consultar (Lista las mascotas guardadas)
- Modificar (Modifica datos de la mascota) /mascotas/:id

- Mascotas: {
    id: String,
    nombre: String,
    diagnostico: [],
    vacunas: [],
    tratamiento: String,
    turno: [],
}

**Dueños**
- Resgistrar (Recorre modeloDueno y rellena los parametros)
- Consultar (Lista los dueños)
- Modificar (Modifica datos de dueño) /duenos/:id 

- Dueños: {
    id: String, 
    nombre: String, 
    numero_telefono: number, 
    direccion: String,
    deuda: String,
}

**Turnos**

- Registrar (Recorre modeloTurno y rellena los parametros. Ademas vincula dueño con turno)
- Consultar (Lista los turnos que hay guardados)
- Modificar (Modifica un dato de turno) /turnos/:id 
- Borrar (Borra algun turno) /turnos/:id 

- Turnos: {
    mascota:
    fecha: String,
    situacion: String,
}


**dvt**

- Registrar ()
- Consultar 
- Modificar
- Borrar 

- dvtModel: {
    id: Number,
    diagnostico: String,
    vacuna: String,
    Tratamiento: String,
    Fecha: Date,
}
**Historial Medico**

- Se consulta por main si se puede /historial/mastocaNombre 
- Hacerlo sin hacer carpeta aparte 

- Comandos nest 
nest new nombre-de-proyecto
para generar controladores y servicios:
nest generate controller nombre-de-controlador
nest generate service nombre-de-servicio

- El hisotrial se puede consultar de