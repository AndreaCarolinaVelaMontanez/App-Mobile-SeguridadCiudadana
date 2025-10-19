import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { FileText } from 'lucide-react-native';
import { MOCK_DENUNCIAS } from '@/data/mockDenuncias';
import { Denuncia } from '@/types';
import { COLORS } from '@/constants/colors';
import DenunciaCard from '@/components/domain/DenunciaCard';

export default function DenunciasScreen() {
  const denuncias = MOCK_DENUNCIAS;

  const handleViewDetails = (denuncia: Denuncia) => {
    Alert.alert(
      `Denuncia: ${denuncia.tipo}`,
      `Estado: ${denuncia.estado}\nFecha: ${denuncia.fecha}\nUbicación: ${denuncia.ubicacion}\n\nDescripción: ${denuncia.descripcion}`
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mis Denuncias</Text>
        <Text style={styles.subtitle}>Historial de reportes realizados</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {denuncias.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText size={64} color={COLORS.text.tertiary} />
            <Text style={styles.emptyText}>No tienes denuncias registradas</Text>
            <Text style={styles.emptySubtext}>Tus reportes aparecerán aquí</Text>
          </View>
        ) : (
          denuncias.map((denuncia) => (
            <DenunciaCard
              key={denuncia.id}
              denuncia={denuncia}
              onPress={() => handleViewDetails(denuncia)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.text.tertiary,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyText: {
    fontSize: 18,
    color: COLORS.text.tertiary,
    marginTop: 20,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: COLORS.text.tertiary,
    marginTop: 8,
  },
});