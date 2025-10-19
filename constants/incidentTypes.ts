/**
 * Tipos de incidentes disponibles en la aplicación
 */

export const INCIDENT_TYPES = [
  'Robo',
  'Secuestro',
  'Extorsión',
  'Vandalismo',
  'Accidente de Tránsito',
  'Disturbios',
  'Daños a Propiedad',
  'Otros',
] as const;

export type IncidentType = typeof INCIDENT_TYPES[number];

/**
 * Tipos de documento de identidad
 */
export const DOCUMENT_TYPES = [
  { label: 'DNI', value: 'DNI', maxLength: 8 },
  { label: 'Carnet de Extranjería', value: 'CE', maxLength: 12 },
  { label: 'N° de Pasaporte', value: 'PASAPORTE', maxLength: 12 },
] as const;

/**
 * Estados de denuncia
 */
export const DENUNCIA_ESTADOS = ['Pendiente', 'En proceso', 'Resuelto'] as const;

export type DenunciaEstado = typeof DENUNCIA_ESTADOS[number];

/**
 * Prioridades
 */
export const PRIORIDADES = ['Alta', 'Media', 'Baja'] as const;

export type Prioridad = typeof PRIORIDADES[number];
