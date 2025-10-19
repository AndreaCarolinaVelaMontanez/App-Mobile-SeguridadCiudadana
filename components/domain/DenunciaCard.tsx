/**
 * Componente DenunciaCard
 * Card específico para mostrar denuncias con su estado
 */

import { View, Text, StyleSheet } from 'react-native';
import { Calendar, MapPin, Eye } from 'lucide-react-native';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Denuncia } from '@/types';
import { COLORS } from '@/constants/colors';

interface DenunciaCardProps {
  denuncia: Denuncia;
  onPress?: () => void;
}

export default function DenunciaCard({ denuncia, onPress }: DenunciaCardProps) {
  return (
    <Card onPress={onPress}>
      {/* Header con tipo y estado */}
      <View style={styles.header}>
        <Text style={styles.tipo}>{denuncia.tipo}</Text>
        <Badge text={denuncia.estado} type="estado" />
      </View>

      {/* Descripción */}
      <Text style={styles.descripcion} numberOfLines={2}>
        {denuncia.descripcion}
      </Text>

      {/* Información adicional */}
      <View style={styles.info}>
        <View style={styles.infoRow}>
          <Calendar size={16} color={COLORS.text.tertiary} />
          <Text style={styles.infoText}>{denuncia.fecha}</Text>
        </View>
        <View style={styles.infoRow}>
          <MapPin size={16} color={COLORS.text.tertiary} />
          <Text style={styles.infoText} numberOfLines={1}>
            {denuncia.ubicacion}
          </Text>
        </View>
      </View>

      {/* Botón ver detalles */}
      {onPress && (
        <View style={styles.footer}>
          <Eye size={16} color={COLORS.primary} />
          <Text style={styles.footerText}>Ver detalles</Text>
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
  tipo: {
    fontSize: 18,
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
    gap: 8,
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 12,
    color: COLORS.text.tertiary,
    flex: 1,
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
