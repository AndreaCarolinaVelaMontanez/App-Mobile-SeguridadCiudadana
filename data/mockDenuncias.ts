/**
 * Datos mock de denuncias para desarrollo y pruebas
 */

import { Denuncia } from '@/types';

export const MOCK_DENUNCIAS: Denuncia[] = [
  {
    id: '1',
    tipo: 'Robo',
    descripcion: 'Sustracción de celular en transporte público',
    fecha: '2025-01-20',
    estado: 'En proceso',
    ubicacion: 'Av. Arequipa, Miraflores'
  },
  {
    id: '2',
    tipo: 'Vandalismo',
    descripcion: 'Daños a propiedad pública en parque',
    fecha: '2025-01-18',
    estado: 'Pendiente',
    ubicacion: 'Parque Kennedy, Miraflores'
  },
  {
    id: '3',
    tipo: 'Accidente',
    descripcion: 'Colisión menor entre vehículos',
    fecha: '2025-01-15',
    estado: 'Resuelto',
    ubicacion: 'Cruce Av. Javier Prado con Paseo de la República'
  }
];
