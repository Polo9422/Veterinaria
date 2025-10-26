import { dueñosModel } from './dueños/dueñosModel';
import { mascotasModel } from './mascotas/mascotasModel';
import { turnosModel } from './turnos/turnosModel';

// Datos de Dueños
export const dueñosIniciales: dueñosModel[] = [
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
    { mascotaId: 'm1', fecha: new Date('2025-11-01T10:00:00'), situacion: 'Consulta general' },
    { mascotaId: 'm2', fecha: new Date('2025-11-02T15:00:00'), situacion: 'Vacuna' },
    { mascotaId: 'm3', fecha: new Date('2025-11-03T09:00:00'), situacion: 'Revisión lesión' },
    { mascotaId: 'm4', fecha: new Date('2025-11-04T14:00:00'), situacion: 'Control antiparásitos' },
    { mascotaId: 'm5', fecha: new Date('2025-11-05T11:30:00'), situacion: 'Chequeo general' },
    { mascotaId: 'm6', fecha: new Date('2025-11-06T16:00:00'), situacion: 'Vacunación' },
    { mascotaId: 'm7', fecha: new Date('2025-11-07T12:00:00'), situacion: 'Limpieza dental' },
    { mascotaId: 'm8', fecha: new Date('2025-11-08T17:00:00'), situacion: 'Consulta nutricional' }
];
