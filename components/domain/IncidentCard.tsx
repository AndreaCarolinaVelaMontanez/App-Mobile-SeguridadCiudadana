/**
 * Componente IncidentCard
 * Card específico para mostrar incidentes con toda su información
 */

import { View, Text, StyleSheet } from 'react-native';
import { MapPin, Navigation, TriangleAlert as AlertTriangle } from 'lucide-react-native';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Incidente, IncidenteConDistancia } from '@/types';
import { COLORS } from '@/constants/colors';
import { formatDistance } from '@/utils/distance';

interface IncidentCardProps {
  incidente: Incidente | IncidenteConDistancia;
  onPress?: () => void;
  showDistance?: boolean;
}

export default function IncidentCard({ incidente, onPress, showDistance = false }: IncidentCardProps) {
  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case 'Robo':
      case 'Asalto':
        return <AlertTriangle size={20} color={COLORS.danger} />;
      case 'Accidente':
        return <Navigation size={20} color={COLORS.warning} />;
      case 'Vandalismo':
        return <MapPin size={20} color={COLORS.primary} />;
      case 'Disturbios':
        return <AlertTriangle size={20} color={COLORS.danger} />;
      default:
        return <MapPin size={20} color={COLORS.text.tertiary} />;
    }
  };

  const hasDistance = 'distancia' in incidente;

  return (
    <Card onPress={onPress}>
      {/* Header con tipo y prioridad */}
      <View style={styles.header}>
        <View style={styles.titleRow}>
          {getTipoIcon(incidente.tipo)}
          <Text style={styles.tipo}>{incidente.tipo}</Text>
        </View>
        <Badge text={incidente.prioridad} type="prioridad" />
      </View>

      {/* Descripción */}
      <Text style={styles.descripcion} numberOfLines={2}>
        {incidente.descripcion}
      </Text>

      {/* Información adicional */}
      <View style={styles.info}>
        {showDistance && hasDistance && (
          <Text style={styles.distance}>
            📍 A {formatDistance(incidente.distancia)} de ti
          </Text>
        )}
        <Text style={styles.fecha}>{incidente.fecha}</Text>
        <Text style={styles.ubicacion} numberOfLines={1}>
          {incidente.ubicacion}
        </Text>
      </View>

      {/* Botón ver en mapa */}
      {onPress && (
        <View style={styles.footer}>
          <MapPin size={16} color={COLORS.primary} />
          <Text style={styles.footerText}>Ver en mapa</Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tipo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  descripcion: {
    fontSize: 14,
    color: COLORS.text.description,
    marginBottom: 12,
    lineHeight: 20,
  },
  info: {
    gap: 4,
    marginBottom: 12,
  },
  distance: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  fecha: {
    fontSize: 12,
    color: COLORS.text.tertiary,
  },
  ubicacion: {
    fontSize: 12,
    color: COLORS.text.tertiary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 8,
  },
  footerText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
});
