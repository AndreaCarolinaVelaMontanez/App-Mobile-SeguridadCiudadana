/**
 * Componente Input reutilizable
 * Soporta iconos, password toggle, y diferentes estados
 */

import { View, TextInput, StyleSheet, TouchableOpacity, ViewStyle, TextInputProps, ActivityIndicator } from 'react-native';
import { COLORS } from '@/constants/colors';
import { LucideIcon, Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';

interface InputProps extends TextInputProps {
  icon?: LucideIcon;
  iconSize?: number;
  rightIcon?: LucideIcon;
  onRightIconPress?: () => void;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
  loading?: boolean;
}

export default function Input({
  icon: Icon,
  iconSize = 20,
  rightIcon: RightIcon,
  onRightIconPress,
  isPassword = false,
  containerStyle,
  loading = false,
  secureTextEntry,
  ...textInputProps
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const shouldSecureText = isPassword ? !showPassword : secureTextEntry;

  return (
    <View style={[styles.container, containerStyle]}>
      {Icon && (
        <Icon size={iconSize} color={COLORS.text.tertiary} style={styles.leftIcon} />
      )}

      <TextInput
        style={styles.input}
        placeholderTextColor={COLORS.text.placeholder}
        secureTextEntry={shouldSecureText}
        {...textInputProps}
      />

      {loading && (
        <ActivityIndicator size="small" color={COLORS.primary} style={styles.rightIcon} />
      )}

      {isPassword && !loading && (
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={styles.rightIcon}
        >
          {showPassword ? (
            <Eye size={20} color={COLORS.text.tertiary} />
          ) : (
            <EyeOff size={20} color={COLORS.text.tertiary} />
          )}
        </TouchableOpacity>
      )}

      {RightIcon && !isPassword && !loading && (
        <TouchableOpacity
          onPress={onRightIconPress}
          style={styles.rightIcon}
        >
          <RightIcon size={iconSize} color={COLORS.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  leftIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: 16,
    paddingVertical: 16,
  },
  rightIcon: {
    padding: 4,
    marginLeft: 8,
  },
});
