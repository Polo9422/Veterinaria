import { duenosModel } from './duenos/duenosModel';
import { mascotasModel } from './mascotas/mascotasModel';
import { turnosModel } from './turnos/turnosModel';

// Datos de Dueños
export const dueñosIniciales: duenosModel[] = [
    { id: 'd1', nombre: 'Juan Pérez', numero_telefono: 1123456781, direccion: 'Av. Siempre Viva 123', deuda: '0' },
    { id: 'd2', nombre: 'María Gómez', numero_telefono: 1123456782, direccion: 'Calle Falsa 456', deuda: '50' },
    { id: 'd3', nombre: 'Pedro López', numero_telefono: 1123456783, direccion: 'Belgrano 789', deuda: '0' },
    { id: 'd4', nombre: 'Lucía Fernández', numero_telefono: 1123456784, direccion: 'Rivadavia 1010', deuda: '30' },
    { id: 'd5', nombre: 'Carlos Romero', numero_telefono: 1123456785, direccion: 'San Martín 111', deuda: '10' },
    { id: 'd6', nombre: 'Ana Martínez', numero_telefono: 1123456786, direccion: 'Mitre 222', deuda: '0' },
    { id: 'd7', nombre: 'Diego Torres', numero_telefono: 1123456787, direccion: 'Dorrego 333', deuda: '20' },
    { id: 'd8', nombre: 'Valentina Díaz', numero_telefono: 1123456788, direccion: 'Belgrano 444', deuda: '0' }
];

// Datos de Mascotas
export const mascotasIniciales: mascotasModel[] = [
    { id: 'm1', duenoId: 'd1', nombre: 'Firulais', diagnostico: 'Vacunado', vacunas: ['Rabia'], tratamiento: 'Ninguno', turno: [] },
    { id: 'm2', duenoId: 'd2', nombre: 'Michi', diagnostico: 'Gripe leve', vacunas: ['Gripe'], tratamiento: 'Reposo', turno: [] },
    { id: 'm3', duenoId: 'd3', nombre: 'Rex', diagnostico: 'Esguince', vacunas: ['Tétanos'], tratamiento: 'Reposo', turno: [] },
    { id: 'm4', duenoId: 'd4', nombre: 'Luna', diagnostico: 'Parásitos', vacunas: ['Desparasitante'], tratamiento: 'Medicamento', turno: [] },
    { id: 'm5', duenoId: 'd5', nombre: 'Simba', diagnostico: 'Chequeo general', vacunas: ['Rabia'], tratamiento: 'Ninguno', turno: [] },
    { id: 'm6', duenoId: 'd6', nombre: 'Nala', diagnostico: 'Vacuna pendiente', vacunas: ['Gripe'], tratamiento: 'Vacunación', turno: [] },
    { id: 'm7', duenoId: 'd7', nombre: 'Max', diagnostico: 'Problema dental', vacunas: ['Rabia'], tratamiento: 'Limpieza dental', turno: [] },
    { id: 'm8', duenoId: 'd8', nombre: 'Bella', diagnostico: 'Sobrepeso', vacunas: ['Gripe'], tratamiento: 'Dieta', turno: [] }
];

// Datos de Turnos
export const turnosIniciales: turnosModel[] = [
    { duenoId: 'd1', id: 't1', fecha: new Date('2025-11-30T10:00:00'), situacion: ['Consulta general'] },
    { duenoId: 'd2', id: 't2', fecha: new Date('2025-11-02T15:00:00'), situacion: ['Vacuna'] },
    { duenoId: 'd3', id: 't3', fecha: new Date('2025-11-03T09:00:00'), situacion: ['Revisión lesión'] },
    { duenoId: 'd4', id: 't4', fecha: new Date('2025-11-04T14:00:00'), situacion: ['Control antiparásitos'] },
    { duenoId: 'd5', id: 't5', fecha: new Date('2025-11-05T11:30:00'), situacion: ['Chequeo general'] },
    { duenoId: 'd6', id: 't6', fecha: new Date('2025-11-06T16:00:00'), situacion: ['Vacunación'] },
    { duenoId: 'd7', id: 't7', fecha: new Date('2025-11-07T12:00:00'), situacion: ['Limpieza dental'] },
    { duenoId: 'd8', id: 't8', fecha: new Date('2025-11-11T17:00:00'), situacion: ['Consulta nutricional'] }
];

// Datos de DVT (Diagnóstico, Vacuna, Tratamiento)
export const dvtIniciales = [
    { duenoId: 'd1', diagnostico: 'Gripe leve', vacuna: 'Gripe', tratamiento: 'Reposo', fecha: new Date('2025-10-20') },
    { duenoId: 'd1', diagnostico: 'Garrapatas', vacuna: '--', tratamiento: 'Medicamento', fecha: new Date('2025-08-07') },
    { duenoId: 'd1', diagnostico: 'otitis', vacuna: '---', tratamiento: 'limpieza de oido', fecha: new Date('2025-09-20') },
    { duenoId: 'd1', diagnostico: 'infección', vacuna: 'tetanica', tratamiento: 'Reposo', fecha: new Date('2025-10-28') },
    { duenoId: 'd1', diagnostico: 'refuerzo vacuna', vacuna: 'tetanica', tratamiento: 'Reposo', fecha: new Date('2025-12-20') },
    { duenoId: 'd2', diagnostico: 'Vacunado', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-09-15') },
    { duenoId: 'd3', diagnostico: 'Esguince', vacuna: 'Tétanos', tratamiento: 'Reposo', fecha: new Date('2025-08-10') },
    { duenoId: 'd4', diagnostico: 'Parásitos', vacuna: 'Desparasitante', tratamiento: 'Medicamento', fecha: new Date('2025-07-05') },
    { duenoId: 'd5', diagnostico: 'Chequeo general', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-06-01') },
    { duenoId: 'd6', diagnostico: 'Vacuna pendiente', vacuna: 'Gripe', tratamiento: 'Vacunación', fecha: new Date('2025-05-20') },
    { duenoId: 'd7', diagnostico: 'Problema dental', vacuna: 'Rabia', tratamiento: 'Limpieza dental', fecha: new Date('2025-04-15') },
    { duenoId: 'd8', diagnostico: 'Sobrepeso', vacuna: 'Gripe', tratamiento: 'Dieta', fecha: new Date('2025-03-10') }
];


// Combinar datos de dueños, mascotas, turnos y dvt 
export const datosCombinados: duenosModel[] = dueñosIniciales.map((dueno) => ({
  ...dueno,
  turnos: turnosIniciales.filter((t) => t.duenoId === dueno.id),
  mascotas: mascotasIniciales.filter((m) => m.duenoId === dueno.id),
}))