/**
 * Datos mock de incidentes para desarrollo y pruebas
 */

import { Incidente } from '@/types';

export const MOCK_INCIDENTS: Incidente[] = [
  {
    id: '1',
    tipo: 'Robo',
    descripcion: 'Asalto a peatón',
    fecha: '2025-01-20 14:30',
    ubicacion: 'Av. Arequipa 2500, Miraflores',
    coordenadas: { lat: -12.1205, lng: -77.0282 },
    prioridad: 'Alta'
  },
  {
    id: '2',
    tipo: 'Accidente',
    descripcion: 'Choque entre dos vehículos',
    fecha: '2025-01-20 12:15',
    ubicacion: 'Av. Javier Prado Este 1500, San Isidro',
    coordenadas: { lat: -12.0964, lng: -77.0428 },
    prioridad: 'Media'
  },
  {
    id: '3',
    tipo: 'Vandalismo',
    descripcion: 'Daños a mobiliario urbano',
    fecha: '2025-01-19 20:45',
    ubicacion: 'Parque Kennedy, Miraflores',
    coordenadas: { lat: -12.1218, lng: -77.0304 },
    prioridad: 'Baja'
  },
  {
    id: '4',
    tipo: 'Disturbios',
    descripcion: 'Alteración del orden público',
    fecha: '2025-01-19 18:20',
    ubicacion: 'Plaza San Martín, Lima Centro',
    coordenadas: { lat: -12.0464, lng: -77.0428 },
    prioridad: 'Alta'
  },
  {
    id: '5',
    tipo: 'Robo',
    descripcion: 'Robo de vehículo',
    fecha: '2025-01-20 10:00',
    ubicacion: 'San Isidro',
    coordenadas: { lat: -12.1000, lng: -77.0350 },
    prioridad: 'Alta'
  },
  {
    id: '6',
    tipo: 'Asalto',
    descripcion: 'Asalto a mano armada',
    fecha: '2025-01-20 08:30',
    ubicacion: 'Miraflores',
    coordenadas: { lat: -12.1180, lng: -77.0290 },
    prioridad: 'Alta'
  },
];
