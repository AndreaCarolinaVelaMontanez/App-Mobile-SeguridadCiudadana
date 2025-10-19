import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Image, ActivityIndicator, Platform } from 'react-native';
import { ArrowLeft, Camera, MapPin, Send, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { INCIDENT_TYPES } from '@/constants/incidentTypes';
import { Coordenadas } from '@/types';
import { COLORS } from '@/constants/colors';

export default function NuevaDenunciaScreen() {
  const [tipo, setTipo] = useState('');
  const [personaAfectada, setPersonaAfectada] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [coordenadas, setCoordenadas] = useState<Coordenadas | null>(null);
  const [fotos, setFotos] = useState<string[]>([]);
  const [obteniendoUbicacion, setObteniendoUbicacion] = useState(false);
  const [mostrarMiniMapa, setMostrarMiniMapa] = useState(false);

  const tiposIncidente = [...INCIDENT_TYPES];

  const handleSubmit = () => {
    if (!tipo || !personaAfectada || !descripcion || !ubicacion) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }

    // TODO: Enviar datos a Firebase cuando se implemente
    console.log('Denuncia:', {
      tipo,
      personaAfectada,
      descripcion,
      ubicacion,
      coordenadas,
      fotos,
      fecha: new Date().toISOString(),
    });

    Alert.alert(
      'Reporte Enviado',
      `Tu reporte ha sido enviado exitosamente${fotos.length > 0 ? ` con ${fotos.length} foto(s)` : ''}. Las autoridades han sido notificadas.`,
      [
        { text: 'OK', onPress: () => router.back() }
      ]
    );
  };

  const handleAddPhoto = () => {
    if (fotos.length >= 2) {
      Alert.alert('Límite alcanzado', 'Solo puedes agregar hasta 2 fotos');
      return;
    }

    Alert.alert(
      'Agregar Foto',
      'Selecciona una opción',
      [
        {
          text: 'Tomar Foto',
          onPress: tomarFoto,
        },
        {
          text: 'Seleccionar de Galería',
          onPress: seleccionarDeGaleria,
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  };

  const tomarFoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permiso Denegado',
          'Necesitamos acceso a la cámara para tomar fotos'
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.3,
        exif: false,
        base64: false,
      });

      if (!result.canceled && result.assets[0]) {
        setFotos([...fotos, result.assets[0].uri]);
      }
    } catch {
      Alert.alert('Error', 'No se pudo tomar la foto');
    }
  };

  const seleccionarDeGaleria = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permiso Denegado',
          'Necesitamos acceso a la galería para seleccionar fotos'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.3,
        aspect: [4, 3],
        allowsEditing: true,
        exif: false,
      });

      if (!result.canceled && result.assets[0]) {
        setFotos([...fotos, result.assets[0].uri]);
      }
    } catch {
      Alert.alert('Error', 'No se pudo seleccionar la foto');
    }
  };

  const eliminarFoto = (index: number) => {
    Alert.alert(
      'Eliminar Foto',
      '¿Estás seguro de eliminar esta foto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setFotos(fotos.filter((_, i) => i !== index));
          },
        },
      ]
    );
  };

  const handleGetLocation = async () => {
    setObteniendoUbicacion(true);

    try {
      // Solicitar permisos
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permiso Denegado',
          'Necesitamos acceso a tu ubicación para registrar el lugar del incidente'
        );
        setObteniendoUbicacion(false);
        return;
      }

      // Obtener ubicación actual
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      // Guardar coordenadas
      setCoordenadas({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      // Geocoding reverso usando expo-location
      const addresses = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (addresses && addresses.length > 0) {
        const address = addresses[0];
        const direccion = `${address.street || ''} ${address.streetNumber || ''}, ${address.district || address.city || ''}, ${address.region || ''}`.trim();
        setUbicacion(direccion);
      } else {
        // Si no hay dirección, mostrar coordenadas
        setUbicacion(`${location.coords.latitude.toFixed(6)}, ${location.coords.longitude.toFixed(6)}`);
      }

      setMostrarMiniMapa(true);
      Alert.alert('Éxito', 'Ubicación obtenida correctamente');
    } catch (error) {
      console.error('Error al obtener ubicación:', error);
      Alert.alert('Error', 'No se pudo obtener la ubicación. Intenta ingresarla manualmente.');
    } finally {
      setObteniendoUbicacion(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.title}>Reporte de Delito</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.form}>
          {/* Tipo de Incidente */}
          <View style={styles.field}>
            <Text style={styles.label}>Tipo de Incidente *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsContainer}>
              {tiposIncidente.map((tipIncidente) => (
                <TouchableOpacity
                  key={tipIncidente}
                  style={[
                    styles.tag,
                    tipo === tipIncidente && styles.tagSelected
                  ]}
                  onPress={() => setTipo(tipIncidente)}
                >
                  <Text style={[
                    styles.tagText,
                    tipo === tipIncidente && styles.tagTextSelected
                  ]}>
                    {tipIncidente}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Persona Afectada */}
          <View style={styles.field}>
            <Text style={styles.label}>Persona Afectada *</Text>
            <View style={styles.personaAfectadaContainer}>
              <TouchableOpacity
                style={[
                  styles.personaAfectadaButton,
                  personaAfectada === 'Yo' && styles.personaAfectadaButtonSelected
                ]}
                onPress={() => setPersonaAfectada('Yo')}
              >
                <Text style={[
                  styles.personaAfectadaText,
                  personaAfectada === 'Yo' && styles.personaAfectadaTextSelected
                ]}>
                  Yo
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.personaAfectadaButton,
                  personaAfectada === 'Tercero' && styles.personaAfectadaButtonSelected
                ]}
                onPress={() => setPersonaAfectada('Tercero')}
              >
                <Text style={[
                  styles.personaAfectadaText,
                  personaAfectada === 'Tercero' && styles.personaAfectadaTextSelected
                ]}>
                  Tercero
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Descripción */}
          <View style={styles.field}>
            <Text style={styles.label}>Descripción del Incidente *</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Describe lo ocurrido con el mayor detalle posible..."
              placeholderTextColor="#666"
              value={descripcion}
              onChangeText={setDescripcion}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Ubicación */}
          <View style={styles.field}>
            <Text style={styles.label}>Ubicación *</Text>
            <View style={styles.locationContainer}>
              <TextInput
                style={styles.locationInput}
                placeholder="Dirección del incidente"
                placeholderTextColor="#666"
                value={ubicacion}
                onChangeText={setUbicacion}
              />
              <TouchableOpacity
                style={styles.locationButton}
                onPress={handleGetLocation}
                disabled={obteniendoUbicacion}
              >
                {obteniendoUbicacion ? (
                  <ActivityIndicator size="small" color="#007AFF" />
                ) : (
                  <MapPin size={20} color="#007AFF" />
                )}
              </TouchableOpacity>
            </View>

            {/* Mini Mapa de Confirmación */}
            {mostrarMiniMapa && coordenadas && (
              <View style={styles.miniMapContainer}>
                <MapView
                  style={styles.miniMap}
                  provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
                  region={{
                    latitude: coordenadas.latitude,
                    longitude: coordenadas.longitude,
                    latitudeDelta: 0.005,
                    longitudeDelta: 0.005,
                  }}
                  scrollEnabled={false}
                  zoomEnabled={false}
                  rotateEnabled={false}
                  pitchEnabled={false}
                >
                  <Marker
                    coordinate={{
                      latitude: coordenadas.latitude,
                      longitude: coordenadas.longitude,
                    }}
                    pinColor="#DC2626"
                  />
                </MapView>
              </View>
            )}
          </View>

          {/* Evidencia */}
          <View style={styles.field}>
            <Text style={styles.label}>
              Evidencia (Opcional) {fotos.length > 0 && `(${fotos.length}/2)`}
            </Text>

            {/* Preview de Fotos */}
            {fotos.length > 0 && (
              <View style={styles.fotosPreview}>
                {fotos.map((uri, index) => (
                  <View key={index} style={styles.fotoContainer}>
                    <Image source={{ uri }} style={styles.fotoImagen} />
                    <TouchableOpacity
                      style={styles.eliminarFotoBtn}
                      onPress={() => eliminarFoto(index)}
                    >
                      <X size={16} color="white" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Botón Agregar Foto */}
            {fotos.length < 2 && (
              <TouchableOpacity style={styles.photoButton} onPress={handleAddPhoto}>
                <Camera size={24} color="#007AFF" />
                <Text style={styles.photoText}>Agregar Foto</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Botón Enviar */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Send size={20} color="white" />
            <Text style={styles.submitText}>Enviar Reporte</Text>
          </TouchableOpacity>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  form: {
    paddingVertical: 20,
  },
  field: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  tagsContainer: {
    flexGrow: 0,
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginRight: 8,
    backgroundColor: 'transparent',
  },
  tagSelected: {
    backgroundColor: COLORS.primary,
  },
  tagText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  tagTextSelected: {
    color: COLORS.text.primary,
  },
  personaAfectadaContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  personaAfectadaButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  personaAfectadaButtonSelected: {
    backgroundColor: COLORS.primary,
  },
  personaAfectadaText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  personaAfectadaTextSelected: {
    color: COLORS.text.primary,
  },
  textArea: {
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    color: COLORS.text.primary,
    fontSize: 16,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationInput: {
    flex: 1,
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    color: COLORS.text.primary,
    fontSize: 16,
  },
  locationButton: {
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniMapContainer: {
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 200,
  },
  miniMap: {
    flex: 1,
  },
  photoButton: {
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  photoText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '500',
  },
  fotosPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  fotoContainer: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.background.secondary,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fotoImagen: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  eliminarFotoBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255, 68, 68, 0.9)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  submitText: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});