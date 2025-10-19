import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Platform } from 'react-native';
import { ListFilter as Filter } from 'lucide-react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import { useRef } from 'react';
import { MOCK_INCIDENTS } from '@/data/mockIncidents';
import { Incidente } from '@/types';
import { COLORS, getPrioridadColor, getMarkerColor } from '@/constants/colors';
import IncidentCard from '@/components/domain/IncidentCard';

export default function MapaScreen() {
  const mapRef = useRef<MapView>(null);

  const incidentes = MOCK_INCIDENTS;

  const handleShowOnMap = (incidente: Incidente) => {
    // Centrar el mapa en el incidente seleccionado
    mapRef.current?.animateToRegion({
      latitude: incidente.coordenadas.lat,
      longitude: incidente.coordenadas.lng,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 1000);
  };

  const handleFilter = () => {
    Alert.alert(
      'Filtros',
      'Próximamente: Filtrar por tipo de incidente, fecha y prioridad'
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mapa de Incidentes</Text>
        <Text style={styles.subtitle}>Reportes en tiempo real</Text>
        
        <TouchableOpacity style={styles.filterButton} onPress={handleFilter}>
          <Filter size={20} color="#007AFF" />
          <Text style={styles.filterText}>Filtros</Text>
        </TouchableOpacity>
      </View>

      {/* Mapa Interactivo */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={{
            latitude: -12.0464, // Lima, Perú
            longitude: -77.0428,
            latitudeDelta: 0.1,
            longitudeDelta: 0.1,
          }}
          showsUserLocation
          showsMyLocationButton
        >
          {incidentes.map((incidente) => (
            <Marker
              key={incidente.id}
              coordinate={{
                latitude: incidente.coordenadas.lat,
                longitude: incidente.coordenadas.lng,
              }}
              pinColor={getMarkerColor(incidente.tipo)}
            >
              <Callout tooltip onPress={() => handleShowOnMap(incidente)}>
                <View style={styles.calloutContainer}>
                  <Text style={styles.calloutTipo}>{incidente.tipo}</Text>
                  <Text style={styles.calloutDescripcion} numberOfLines={2}>
                    {incidente.descripcion}
                  </Text>
                  <Text style={styles.calloutFecha}>{incidente.fecha}</Text>
                  <View style={[
                    styles.calloutPrioridad,
                    { backgroundColor: getPrioridadColor(incidente.prioridad) }
                  ]}>
                    <Text style={styles.calloutPrioridadText}>{incidente.prioridad}</Text>
                  </View>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      </View>

      {/* Incidents List */}
      <View style={styles.incidentsList}>
        <Text style={styles.incidentsTitle}>Incidentes Recientes</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {incidentes.map((incidente) => (
            <IncidentCard
              key={incidente.id}
              incidente={incidente}
              onPress={() => handleShowOnMap(incidente)}
            />
          ))}
        </ScrollView>
      </View>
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
    paddingBottom: 20,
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
    marginBottom: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 20,
  },
  filterText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  mapContainer: {
    height: 300,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  map: {
    flex: 1,
  },
  calloutContainer: {
    backgroundColor: COLORS.text.primary,
    padding: 12,
    borderRadius: 8,
    minWidth: 200,
    maxWidth: 250,
  },
  calloutTipo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.background.primary,
    marginBottom: 4,
  },
  calloutDescripcion: {
    fontSize: 14,
    color: COLORS.text.tertiary,
    marginBottom: 6,
    lineHeight: 18,
  },
  calloutFecha: {
    fontSize: 12,
    color: COLORS.text.secondary,
    marginBottom: 8,
  },
  calloutPrioridad: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  calloutPrioridadText: {
    color: COLORS.text.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  incidentsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  incidentsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 16,
  },
});