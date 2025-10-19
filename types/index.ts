/**
 * Tipos e interfaces centralizadas de la aplicación
 */

// ============================================
// TIPOS DE USUARIO Y AUTENTICACIÓN
// ============================================

export interface User {
  id: string;
  nombres: string;
  apellidos: string;
  email: string;
  telefono: string;
  documento: string;
  tipoDocumento: string;
}

export interface RegisterData {
  nombres: string;
  apellidos: string;
  tipoDocumento: string;
  documento: string;
  email: string;
  telefono: string;
  password: string;
}

// ============================================
// TIPOS DE INCIDENTES
// ============================================

export interface Incidente {
  id: string;
  tipo: string;
  descripcion: string;
  fecha: string;
  ubicacion: string;
  coordenadas: {
    lat: number;
    lng: number;
  };
  prioridad: 'Alta' | 'Media' | 'Baja';
}

export interface IncidenteConDistancia extends Incidente {
  distancia: number;
}

// ============================================
// TIPOS DE DENUNCIAS
// ============================================

export interface Denuncia {
  id: string;
  tipo: string;
  descripcion: string;
  fecha: string;
  estado: 'Pendiente' | 'En proceso' | 'Resuelto';
  ubicacion: string;
}

// ============================================
// TIPOS DE UBICACIÓN
// ============================================

export interface Coordenadas {
  latitude: number;
  longitude: number;
}

export interface Region extends Coordenadas {
  latitudeDelta: number;
  longitudeDelta: number;
}

// ============================================
// TIPOS DE NIVEL DE RIESGO
// ============================================

export interface RiskLevel {
  level: string;
  color: string;
  emoji: string;
}
