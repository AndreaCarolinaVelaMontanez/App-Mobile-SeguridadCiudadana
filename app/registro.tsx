import { View, Text, StyleSheet, TouchableOpacity, TextInput, StatusBar, KeyboardAvoidingView, Platform, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { User, Mail, Lock, Phone, CreditCard, ArrowLeft, ChevronDown, Eye, EyeOff, Search } from 'lucide-react-native';
import { router } from 'expo-router';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { functions } from '@/config/firebase';
import { httpsCallable } from 'firebase/functions';
import { DOCUMENT_TYPES } from '@/constants/incidentTypes';
import { COLORS } from '@/constants/colors';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingDNI, setIsLoadingDNI] = useState(false);

  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    tipoDocumento: 'DNI',
    documento: '',
    email: '',
    telefono: '',
    password: '',
    confirmPassword: '',
  });

  const [showDocumentTypePicker, setShowDocumentTypePicker] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const documentTypes = [...DOCUMENT_TYPES];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSelectDocumentType = (type: string) => {
    setFormData(prev => ({ ...prev, tipoDocumento: type, documento: '' }));
    setShowDocumentTypePicker(false);
  };

  const getMaxLengthForDocumentType = () => {
    const docType = documentTypes.find(dt => dt.value === formData.tipoDocumento);
    return docType?.maxLength || 12;
  };

  /**
   * Consulta datos de DNI en RENIEC usando Cloud Function
   * Se ejecuta automáticamente cuando el DNI tiene 8 dígitos
   */
  const consultarDNI = useCallback(async (dni: string) => {
    // Validar que sea DNI y tenga 8 dígitos
    if (formData.tipoDocumento !== 'DNI' || dni.length !== 8 || !/^\d+$/.test(dni)) {
      return;
    }

    setIsLoadingDNI(true);

    try {
      console.log(`Consultando DNI: ${dni}`);

      // Llamar a la Cloud Function
      const consultarDNIFunction = httpsCallable(functions, 'consultarDNI');
      const result = await consultarDNIFunction({ dni });

      const data = result.data as {
        success: boolean;
        nombres: string;
        apellidos: string;
        fromCache: boolean;
        cacheAge?: number;
      };

      if (data.success) {
        // Autocompletar nombres y apellidos
        setFormData(prev => ({
          ...prev,
          nombres: data.nombres,
          apellidos: data.apellidos
        }));

        // Mostrar mensaje de éxito
        const cacheInfo = data.fromCache ? ` (Caché: ${data.cacheAge} días)` : '';
        Alert.alert(
          '✅ DNI Encontrado',
          `${data.nombres} ${data.apellidos}${cacheInfo}`,
          [{ text: 'OK' }]
        );
      }

    } catch (error: any) {
      console.error('Error consultando DNI:', error);

      let mensaje = 'No se pudo consultar el DNI';

      // Manejar diferentes tipos de errores
      if (error.code === 'functions/not-found') {
        mensaje = 'DNI no encontrado en RENIEC. Verifica el número ingresado.';
      } else if (error.code === 'functions/invalid-argument') {
        mensaje = error.message;
      } else if (error.code === 'functions/deadline-exceeded') {
        mensaje = 'Tiempo de espera agotado. Intenta nuevamente.';
      } else if (error.code === 'functions/unavailable') {
        mensaje = 'Servicio temporalmente no disponible. Intenta más tarde.';
      }

      Alert.alert('⚠️ Error', mensaje);
    } finally {
      setIsLoadingDNI(false);
    }
  }, [formData.tipoDocumento]);

  /**
   * Auto-consultar DNI cuando se complete el número
   */
  useEffect(() => {
    if (formData.tipoDocumento === 'DNI' && formData.documento.length === 8) {
      consultarDNI(formData.documento);
    }
  }, [formData.documento, formData.tipoDocumento, consultarDNI]);

  const handleRegister = async () => {
    // Validación de campos vacíos
    if (!formData.nombres || !formData.apellidos || !formData.tipoDocumento || !formData.documento ||
        !formData.email || !formData.telefono || !formData.password || !formData.confirmPassword) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    // Validación de contraseñas
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    // Validación de longitud de contraseña
    if (formData.password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);

    try {
      const success = await register({
        nombres: formData.nombres,
        apellidos: formData.apellidos,
        tipoDocumento: formData.tipoDocumento,
        documento: formData.documento,
        email: formData.email,
        telefono: formData.telefono,
        password: formData.password,
      });

      if (success) {
        Alert.alert('Éxito', 'Cuenta creada exitosamente', [
          {
            text: 'OK',
            onPress: () => router.replace('/(authenticated)/home'),
          },
        ]);
      } else {
        Alert.alert('Error', 'El email ya está registrado');
      }
    } catch {
      Alert.alert('Error', 'Ocurrió un error al crear la cuenta');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    router.back();
  };

  const handleGoToLogin = () => {
    router.push('/login');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header con botón de retroceso */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Crear Cuenta</Text>
        </View>

        {/* Formulario */}
        <View style={styles.formContainer}>
          <Text style={styles.welcomeText}>Regístrate</Text>
          <Text style={styles.subtitle}>Completa tus datos para crear una cuenta</Text>

          {/* Selector de Tipo de Documento */}
          <View style={styles.documentTypeContainer}>
            <TouchableOpacity
              style={styles.documentTypeButton}
              onPress={() => setShowDocumentTypePicker(!showDocumentTypePicker)}
            >
              <CreditCard size={20} color="#666" style={styles.inputIcon} />
              <Text style={styles.documentTypeText}>
                {documentTypes.find(dt => dt.value === formData.tipoDocumento)?.label}
              </Text>
              <ChevronDown size={20} color="#666" />
            </TouchableOpacity>

            {/* Opciones de Tipo de Documento */}
            {showDocumentTypePicker && (
              <View style={styles.documentTypePicker}>
                {documentTypes.map((type) => (
                  <TouchableOpacity
                    key={type.value}
                    style={[
                      styles.documentTypeOption,
                      formData.tipoDocumento === type.value && styles.documentTypeOptionSelected
                    ]}
                    onPress={() => handleSelectDocumentType(type.value)}
                  >
                    <Text style={[
                      styles.documentTypeOptionText,
                      formData.tipoDocumento === type.value && styles.documentTypeOptionTextSelected
                    ]}>
                      {type.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Campo Número de Documento */}
          <View style={styles.inputContainer}>
            <CreditCard size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={`Número de ${documentTypes.find(dt => dt.value === formData.tipoDocumento)?.label}`}
              placeholderTextColor="#666"
              value={formData.documento}
              onChangeText={(value) => handleInputChange('documento', value)}
              keyboardType={formData.tipoDocumento === 'DNI' ? 'numeric' : 'default'}
              maxLength={getMaxLengthForDocumentType()}
              editable={!isLoadingDNI}
            />
            {isLoadingDNI && (
              <ActivityIndicator size="small" color="#007AFF" style={styles.loadingIcon} />
            )}
            {formData.tipoDocumento === 'DNI' && formData.documento.length === 8 && !isLoadingDNI && (
              <Search size={20} color="#4CAF50" style={styles.loadingIcon} />
            )}
          </View>

          {/* Campo Nombres */}
          <View style={styles.inputContainer}>
            <User size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nombres"
              placeholderTextColor="#666"
              value={formData.nombres}
              onChangeText={(value) => handleInputChange('nombres', value)}
              autoCapitalize="words"
            />
          </View>

          {/* Campo Apellidos */}
          <View style={styles.inputContainer}>
            <User size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Apellidos"
              placeholderTextColor="#666"
              value={formData.apellidos}
              onChangeText={(value) => handleInputChange('apellidos', value)}
              autoCapitalize="words"
            />
          </View>

          {/* Campo Email */}
          <View style={styles.inputContainer}>
            <Mail size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Correo electrónico"
              placeholderTextColor="#666"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>

          {/* Campo Teléfono */}
          <View style={styles.inputContainer}>
            <Phone size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Teléfono"
              placeholderTextColor="#666"
              value={formData.telefono}
              onChangeText={(value) => handleInputChange('telefono', value)}
              keyboardType="phone-pad"
              maxLength={9}
            />
          </View>

          {/* Campo Contraseña */}
          <View style={styles.inputContainer}>
            <Lock size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Contraseña"
              placeholderTextColor="#666"
              value={formData.password}
              onChangeText={(value) => handleInputChange('password', value)}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              {showPassword ? (
                <Eye size={20} color="#666" />
              ) : (
                <EyeOff size={20} color="#666" />
              )}
            </TouchableOpacity>
          </View>

          {/* Campo Confirmar Contraseña */}
          <View style={styles.inputContainer}>
            <Lock size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Confirmar Contraseña"
              placeholderTextColor="#666"
              value={formData.confirmPassword}
              onChangeText={(value) => handleInputChange('confirmPassword', value)}
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              style={styles.eyeIcon}
            >
              {showConfirmPassword ? (
                <Eye size={20} color="#666" />
              ) : (
                <EyeOff size={20} color="#666" />
              )}
            </TouchableOpacity>
          </View>

          {/* Botón Crear Cuenta */}
          <TouchableOpacity
            style={[styles.registerButton, isLoading && styles.registerButtonDisabled]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.registerButtonText}>Crear Cuenta</Text>
            )}
          </TouchableOpacity>

          {/* Enlace a Login */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginQuestion}>¿Ya tienes una cuenta?</Text>
            <TouchableOpacity onPress={handleGoToLogin}>
              <Text style={styles.loginLink}> Iniciar Sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 30,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text.primary,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.text.secondary,
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: 16,
    paddingVertical: 16,
  },
  loadingIcon: {
    marginLeft: 8,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    marginTop: 10,
    marginBottom: 24,
  },
  registerButtonDisabled: {
    opacity: 0.6,
  },
  registerButtonText: {
    color: COLORS.text.primary,
    fontSize: 18,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginQuestion: {
    color: COLORS.text.secondary,
    fontSize: 15,
  },
  loginLink: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  documentTypeContainer: {
    marginBottom: 14,
  },
  documentTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background.secondary,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  documentTypeText: {
    flex: 1,
    color: COLORS.text.primary,
    fontSize: 16,
  },
  documentTypePicker: {
    backgroundColor: COLORS.background.secondary,
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  documentTypeOption: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  documentTypeOptionSelected: {
    backgroundColor: '#007AFF20',
  },
  documentTypeOptionText: {
    color: COLORS.text.secondary,
    fontSize: 16,
  },
  documentTypeOptionTextSelected: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  eyeIcon: {
    padding: 4,
  },
});