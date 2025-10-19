import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Linking, Alert } from 'react-native';
import { Phone, LogIn, UserPlus } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useEffect } from 'react';

export default function WelcomeScreen() {
  const { isAuthenticated, isLoading } = useAuth();

  // Redirigir a home si ya está autenticado
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/(authenticated)/home');
    }
  }, [isAuthenticated, isLoading]);
  const handleEmergencyCall = () => {
    Alert.alert(
      'Llamada de Emergencia',
      '¿Deseas llamar al 105?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Llamar', onPress: () => Linking.openURL('tel:105') }
      ]
    );
  };

  const handleLogin = () => {
    router.push('/login');
  };

  const handleRegister = () => {
    router.push('/registro');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Seguridad Ciudadana</Text>
        <Text style={styles.subtitle}>Lima, Perú</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>Bienvenido</Text>
        <Text style={styles.description}>
          Reporta incidentes y contribuye a la seguridad de tu comunidad
        </Text>

        {/* Emergency Button - ROJO */}
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
          <Phone size={28} color="white" />
          <Text style={styles.emergencyText}>EMERGENCIAS 105</Text>
        </TouchableOpacity>

        {/* Auth Buttons */}
        <View style={styles.authButtons}>
          {/* Login Button - AZUL */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <LogIn size={22} color="white" />
            <Text style={styles.loginButtonText}>Iniciar Sesión</Text>
          </TouchableOpacity>

          {/* Register Button */}
          <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
            <UserPlus size={22} color="#007AFF" />
            <Text style={styles.registerButtonText}>Registrarse</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Tu seguridad es nuestra prioridad</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#B8860B',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 50,
    lineHeight: 24,
  },
  emergencyButton: {
    backgroundColor: '#DC2626',
    paddingVertical: 20,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  emergencyText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 14,
    letterSpacing: 0.5,
  },
  authButtons: {
    gap: 16,
  },
  loginButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  registerButton: {
    borderWidth: 2,
    borderColor: '#007AFF',
    paddingVertical: 18,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  registerButtonText: {
    color: '#007AFF',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  footer: {
    paddingBottom: 50,
    alignItems: 'center',
  },
  footerText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
});