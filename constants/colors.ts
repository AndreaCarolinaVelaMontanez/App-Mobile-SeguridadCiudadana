/**
 * Paleta de colores centralizada de la aplicación
 * Todos los componentes deben importar desde aquí
 */

export const COLORS = {
  // Backgrounds
  background: {
    primary: '#1a1a1a',    // Fondo principal oscuro
    secondary: '#2a2a2a',  // Fondo de cards, inputs
  },

  // Colores principales
  primary: '#007AFF',      // Azul principal (botones, enlaces)

  // Colores de estado
  danger: '#FF4444',       // Rojo (alertas, errores)
  warning: '#FFA500',      // Naranja (advertencias)
  success: '#4CAF50',      // Verde (éxito)
  emergency: '#DC2626',    // Rojo intenso (emergencias)

  // Textos
  text: {
    primary: 'white',      // Texto principal
    secondary: '#999',     // Texto secundario
    tertiary: '#666',      // Texto terciario
    placeholder: '#666',   // Placeholders
    description: '#ccc',   // Descripciones
  },

  // Bordes
  border: '#333',          // Bordes estándar

  // Colores específicos de prioridad
  priority: {
    alta: '#FF4444',
    media: '#FFA500',
    baja: '#4CAF50',
  },

  // Colores específicos de estado de denuncia
  status: {
    pendiente: '#FFA500',
    enProceso: '#007AFF',
    resuelto: '#4CAF50',
  },

  // Colores de marcadores de mapa
  marker: {
    robo: '#FF4444',
    secuestro: '#FF4444',
    extorsion: '#FF4444',
    accidente: '#FFA500',
    vandalismo: '#007AFF',
    disturbios: '#DC2626',
    danos: '#007AFF',
    default: '#666',
  },

  // Colores especiales
  gold: '#B8860B',         // Dorado (subtítulos especiales)
} as const;

/**
 * Obtiene el color según la prioridad
 */
export const getPrioridadColor = (prioridad: string): string => {
  switch (prioridad) {
    case 'Alta':
      return COLORS.priority.alta;
    case 'Media':
      return COLORS.priority.media;
    case 'Baja':
      return COLORS.priority.baja;
    default:
      return COLORS.text.tertiary;
  }
};

/**
 * Obtiene el color según el estado de la denuncia
 */
export const getEstadoColor = (estado: string): string => {
  switch (estado) {
    case 'Pendiente':
      return COLORS.status.pendiente;
    case 'En proceso':
      return COLORS.status.enProceso;
    case 'Resuelto':
      return COLORS.status.resuelto;
    default:
      return COLORS.text.tertiary;
  }
};

/**
 * Obtiene el color del marcador según el tipo de incidente
 */
export const getMarkerColor = (tipo: string): string => {
  switch (tipo) {
    case 'Robo':
    case 'Asalto':
    case 'Secuestro':
    case 'Extorsión':
      return COLORS.marker.robo;
    case 'Accidente':
    case 'Accidente de Tránsito':
      return COLORS.marker.accidente;
    case 'Vandalismo':
    case 'Daños a Propiedad':
      return COLORS.marker.vandalismo;
    case 'Disturbios':
      return COLORS.marker.disturbios;
    default:
      return COLORS.marker.default;
  }
};
