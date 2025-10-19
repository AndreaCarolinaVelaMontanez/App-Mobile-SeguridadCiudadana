/**
 * Componente Badge reutilizable
 * Para mostrar estados, prioridades, y etiquetas
 */

import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { COLORS, getPrioridadColor, getEstadoColor } from '@/constants/colors';

interface BadgeProps {
  text: string;
  type?: 'prioridad' | 'estado' | 'default';
  color?: string;
  style?: ViewStyle;
}

export default function Badge({ text, type = 'default', color, style }: BadgeProps) {
  const getBackgroundColor = () => {
    if (color) return color;

    switch (type) {
      case 'prioridad':
        return getPrioridadColor(text);
      case 'estado':
        return getEstadoColor(text);
      default:
        return COLORS.primary;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getBackgroundColor() }, style]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    color: COLORS.text.primary,
    fontSize: 12,
    fontWeight: '600',
  },
});
