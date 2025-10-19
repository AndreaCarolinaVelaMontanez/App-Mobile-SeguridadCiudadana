/**
 * Calcula la distancia entre dos puntos geográficos usando la fórmula de Haversine
 * @param lat1 Latitud del punto 1
 * @param lon1 Longitud del punto 1
 * @param lat2 Latitud del punto 2
 * @param lon2 Longitud del punto 2
 * @returns Distancia en metros
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Radio de la Tierra en metros
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Distancia en metros
}

/**
 * Formatea la distancia en metros a una cadena legible
 * @param meters Distancia en metros
 * @returns Cadena formateada (ej: "150m" o "1.2km")
 */
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
}

/**
 * Calcula el nivel de riesgo basado en el número de incidentes en un radio
 * @param incidentCount Número de incidentes
 * @returns Objeto con nivel y color
 */
export function calculateRiskLevel(incidentCount: number): {
  level: 'Segura' | 'Moderada' | 'Riesgo Alto' | 'Crítica';
  color: string;
  emoji: string;
} {
  if (incidentCount === 0) {
    return { level: 'Segura', color: '#4CAF50', emoji: '🟢' };
  } else if (incidentCount <= 2) {
    return { level: 'Segura', color: '#4CAF50', emoji: '🟢' };
  } else if (incidentCount <= 5) {
    return { level: 'Moderada', color: '#FFA500', emoji: '🟡' };
  } else if (incidentCount <= 10) {
    return { level: 'Riesgo Alto', color: '#FF8C00', emoji: '🟠' };
  } else {
    return { level: 'Crítica', color: '#FF4444', emoji: '🔴' };
  }
}

/**
 * Cuenta incidentes por tipo dentro de un array
 * @param incidents Array de incidentes
 * @returns Objeto con conteos por tipo
 */
export function countIncidentsByType(
  incidents: Array<{ tipo: string }>
): Record<string, number> {
  return incidents.reduce((acc, incident) => {
    acc[incident.tipo] = (acc[incident.tipo] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}
