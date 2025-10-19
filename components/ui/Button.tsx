/**
 * Componente Button reutilizable
 * Soporta diferentes variantes y estados
 */

import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { COLORS } from '@/constants/colors';
import { LucideIcon } from 'lucide-react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  icon?: LucideIcon;
  iconSize?: number;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  icon: Icon,
  iconSize = 20,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const getButtonStyle = (): ViewStyle => {
    const baseStyle = styles.button;

    let variantStyle: ViewStyle = {};
    switch (variant) {
      case 'primary':
        variantStyle = styles.primaryButton;
        break;
      case 'secondary':
        variantStyle = styles.secondaryButton;
        break;
      case 'outline':
        variantStyle = styles.outlineButton;
        break;
      case 'danger':
        variantStyle = styles.dangerButton;
        break;
    }

    return {
      ...baseStyle,
      ...variantStyle,
      ...(fullWidth && styles.fullWidth),
      ...(isDisabled && styles.disabled),
      ...style,
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle = styles.text;

    let variantStyle: TextStyle = {};
    switch (variant) {
      case 'primary':
        variantStyle = styles.primaryText;
        break;
      case 'secondary':
        variantStyle = styles.secondaryText;
        break;
      case 'outline':
        variantStyle = styles.outlineText;
        break;
      case 'danger':
        variantStyle = styles.dangerText;
        break;
    }

    return {
      ...baseStyle,
      ...variantStyle,
    };
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? COLORS.primary : COLORS.text.primary} />
      ) : (
        <>
          {Icon && <Icon size={iconSize} color={variant === 'outline' ? COLORS.primary : COLORS.text.primary} />}
          <Text style={getTextStyle()}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 12,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },

  // Variantes
  primaryButton: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  dangerButton: {
    backgroundColor: COLORS.danger,
    shadowColor: COLORS.danger,
  },

  // Textos
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  primaryText: {
    color: COLORS.text.primary,
  },
  secondaryText: {
    color: COLORS.text.primary,
  },
  outlineText: {
    color: COLORS.primary,
  },
  dangerText: {
    color: COLORS.text.primary,
  },
});
