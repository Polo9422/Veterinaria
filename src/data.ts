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
    { id: 'm1', nombre: 'Firulais', diagnostico: 'Vacunado', vacunas: ['Rabia'], tratamiento: 'Ninguno', turno: [] },
    { id: 'm2', nombre: 'Michi', diagnostico: 'Gripe leve', vacunas: ['Gripe'], tratamiento: 'Reposo', turno: [] },
    { id: 'm3', nombre: 'Rex', diagnostico: 'Esguince', vacunas: ['Tétanos'], tratamiento: 'Reposo', turno: [] },
    { id: 'm4', nombre: 'Luna', diagnostico: 'Parásitos', vacunas: ['Desparasitante'], tratamiento: 'Medicamento', turno: [] },
    { id: 'm5', nombre: 'Simba', diagnostico: 'Chequeo general', vacunas: ['Rabia'], tratamiento: 'Ninguno', turno: [] },
    { id: 'm6', nombre: 'Nala', diagnostico: 'Vacuna pendiente', vacunas: ['Gripe'], tratamiento: 'Vacunación', turno: [] },
    { id: 'm7', nombre: 'Max', diagnostico: 'Problema dental', vacunas: ['Rabia'], tratamiento: 'Limpieza dental', turno: [] },
    { id: 'm8', nombre: 'Bella', diagnostico: 'Sobrepeso', vacunas: ['Gripe'], tratamiento: 'Dieta', turno: [] }
];

// Datos de Turnos
export const turnosIniciales: turnosModel[] = [
    { duenoId: 'm1', fecha: new Date('2025-11-01T10:00:00'), situacion: ['Consulta general'] },
    { duenoId: 'm2', fecha: new Date('2025-11-02T15:00:00'), situacion: ['Vacuna'] },
    { duenoId: 'm3', fecha: new Date('2025-11-03T09:00:00'), situacion: ['Revisión lesión'] },
    { duenoId: 'm4', fecha: new Date('2025-11-04T14:00:00'), situacion: ['Control antiparásitos'] },
    { duenoId: 'm5', fecha: new Date('2025-11-05T11:30:00'), situacion: ['Chequeo general'] },
    { duenoId: 'm6', fecha: new Date('2025-11-06T16:00:00'), situacion: ['Vacunación'] },
    { duenoId: 'm7', fecha: new Date('2025-11-07T12:00:00'), situacion: ['Limpieza dental'] },
    { duenoId: 'm8', fecha: new Date('2025-11-08T17:00:00'), situacion: ['Consulta nutricional'] }
];

// Datos de DVT (Diagnóstico, Vacuna, Tratamiento)
export const dvtIniciales = [
    { duenoId: 'd1', diagnostico: 'Gripe leve', vacuna: 'Gripe', tratamiento: 'Reposo', fecha: new Date('2025-10-20') },
    { duenoId: 'd2', diagnostico: 'Vacunado', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-09-15') },
    { duenoId: 'd3', diagnostico: 'Esguince', vacuna: 'Tétanos', tratamiento: 'Reposo', fecha: new Date('2025-08-10') },
    { duenoId: 'd4', diagnostico: 'Parásitos', vacuna: 'Desparasitante', tratamiento: 'Medicamento', fecha: new Date('2025-07-05') },
    { duenoId: 'd5', diagnostico: 'Chequeo general', vacuna: 'Rabia', tratamiento: 'Ninguno', fecha: new Date('2025-06-01') },
    { duenoId: 'd6', diagnostico: 'Vacuna pendiente', vacuna: 'Gripe', tratamiento: 'Vacunación', fecha: new Date('2025-05-20') },
    { duenoId: 'd7', diagnostico: 'Problema dental', vacuna: 'Rabia', tratamiento: 'Limpieza dental', fecha: new Date('2025-04-15') },
    { duenoId: 'd8', diagnostico: 'Sobrepeso', vacuna: 'Gripe', tratamiento: 'Dieta', fecha: new Date('2025-03-10') }
];