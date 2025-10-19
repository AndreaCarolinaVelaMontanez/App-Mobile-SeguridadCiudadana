import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { User, Settings, Bell, Shield, Circle as HelpCircle, LogOut, Phone } from 'lucide-react-native';

export default function PerfilScreen() {
  const handleEditProfile = () => {
    Alert.alert('Editar Perfil', 'Próximamente: Editar información personal');
  };

  const handleNotifications = () => {
    Alert.alert('Notificaciones', 'Próximamente: Configurar notificaciones');
  };

  const handlePrivacy = () => {
    Alert.alert('Privacidad', 'Próximamente: Configuración de privacidad');
  };

  const handleHelp = () => {
    Alert.alert('Ayuda', 'Próximamente: Centro de ayuda y soporte');
  };

  const handleEmergencyContacts = () => {
    Alert.alert('Contactos de Emergencia', 'Próximamente: Gestionar contactos de emergencia');
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Salir', style: 'destructive', onPress: () => console.log('Logout') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <User size={40} color="#007AFF" />
        </View>
        <Text style={styles.name}>Juan Pérez</Text>
        <Text style={styles.email}>juan.perez@email.com</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mi Cuenta</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleEditProfile}>
            <User size={20} color="#007AFF" />
            <Text style={styles.menuText}>Editar Perfil</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handleEmergencyContacts}>
            <Phone size={20} color="#007AFF" />
            <Text style={styles.menuText}>Contactos de Emergencia</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configuración</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleNotifications}>
            <Bell size={20} color="#007AFF" />
            <Text style={styles.menuText}>Notificaciones</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={handlePrivacy}>
            <Shield size={20} color="#007AFF" />
            <Text style={styles.menuText}>Privacidad y Seguridad</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Settings size={20} color="#007AFF" />
            <Text style={styles.menuText}>Configuración General</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Soporte</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={handleHelp}>
            <HelpCircle size={20} color="#007AFF" />
            <Text style={styles.menuText}>Ayuda y Soporte</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LogOut size={20} color="#FF4444" />
            <Text style={styles.logoutText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Alertas Ciudadanas Lima</Text>
          <Text style={styles.footerSubtext}>Versión 1.0.0</Text>
          <Text style={styles.footerSubtext}>Contribuye a la seguridad ciudadana</Text>
        </View>
      </ScrollView>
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
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: 'white',
    marginLeft: 12,
  },
  arrow: {
    fontSize: 20,
    color: '#666',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF4444',
    marginTop: 20,
  },
  logoutText: {
    fontSize: 16,
    color: '#FF4444',
    marginLeft: 12,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 4,
  },
  footerText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  footerSubtext: {
    fontSize: 14,
    color: '#666',
  },
});