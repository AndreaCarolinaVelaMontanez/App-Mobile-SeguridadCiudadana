import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import axios from 'axios';

// Inicializar Firebase Admin
admin.initializeApp();

// Interfaz para la respuesta de la API de RENIEC
interface DNIResponse {
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  numeroDocumento: string;
  tipoDocumento?: string;
}

// Interfaz para datos en caché
interface CachedDNI {
  nombres: string;
  apellidos: string;
  dni: string;
  timestamp: number;
}

/**
 * Cloud Function para consultar DNI en RENIEC
 * Incluye sistema de caché con Firestore para optimizar consultas
 */
export const consultarDNI = functions.https.onCall(async (data, context) => {
  const { dni } = data;

  // ========================================
  // VALIDACIONES
  // ========================================

  // Validar que el DNI existe y es string
  if (!dni || typeof dni !== 'string') {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'El DNI es requerido y debe ser texto'
    );
  }

  // Validar longitud del DNI (8 dígitos)
  if (dni.length !== 8) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'El DNI debe tener exactamente 8 dígitos'
    );
  }

  // Validar que solo contenga números
  if (!/^\d+$/.test(dni)) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'El DNI debe contener solo números'
    );
  }

  try {
    // ========================================
    // PASO 1: VERIFICAR CACHÉ EN FIRESTORE
    // ========================================

    console.log(`[consultarDNI] Iniciando consulta para DNI: ${dni}`);

    const db = admin.firestore();
    const cacheRef = db.collection('dni_cache').doc(dni);
    const cacheDoc = await cacheRef.get();

    // Si existe en caché y no es muy antiguo (30 días), retornar
    if (cacheDoc.exists) {
      const cached = cacheDoc.data() as CachedDNI;
      const cacheAge = Date.now() - cached.timestamp;
      const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;

      if (cacheAge < thirtyDaysInMs) {
        console.log(`[consultarDNI] DNI ${dni} encontrado en caché (${Math.floor(cacheAge / (24 * 60 * 60 * 1000))} días)`);

        return {
          success: true,
          nombres: cached.nombres,
          apellidos: cached.apellidos,
          fromCache: true,
          cacheAge: Math.floor(cacheAge / (24 * 60 * 60 * 1000)) // días
        };
      } else {
        console.log(`[consultarDNI] Caché expirado para DNI ${dni}, consultando API`);
      }
    }

    // ========================================
    // PASO 2: CONSULTAR API EXTERNA DE RENIEC
    // ========================================

    console.log(`[consultarDNI] Consultando API externa para DNI: ${dni}`);

    const response = await axios.get<DNIResponse>(
      `https://api.apis.net.pe/v2/reniec/dni?numero=${dni}`,
      {
        timeout: 10000, // 10 segundos timeout
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'App-Seguridad-Ciudadana/1.0'
        }
      }
    );

    // Validar que la respuesta tenga datos
    if (!response.data || !response.data.nombres) {
      console.error(`[consultarDNI] Respuesta inválida de la API para DNI: ${dni}`);
      throw new functions.https.HttpsError(
        'not-found',
        'DNI no encontrado en RENIEC o datos incompletos'
      );
    }

    // ========================================
    // PASO 3: PROCESAR Y LIMPIAR DATOS
    // ========================================

    const resultado = {
      nombres: response.data.nombres.trim(),
      apellidos: `${response.data.apellidoPaterno.trim()} ${response.data.apellidoMaterno.trim()}`.trim()
    };

    console.log(`[consultarDNI] Datos obtenidos exitosamente para DNI ${dni}: ${resultado.nombres} ${resultado.apellidos}`);

    // ========================================
    // PASO 4: GUARDAR EN CACHÉ
    // ========================================

    const cacheData: CachedDNI = {
      ...resultado,
      dni: dni,
      timestamp: Date.now()
    };

    await cacheRef.set(cacheData);
    console.log(`[consultarDNI] DNI ${dni} guardado en caché`);

    // ========================================
    // PASO 5: RETORNAR RESULTADO
    // ========================================

    return {
      success: true,
      nombres: resultado.nombres,
      apellidos: resultado.apellidos,
      fromCache: false
    };

  } catch (error: any) {
    // ========================================
    // MANEJO DE ERRORES
    // ========================================

    console.error(`[consultarDNI] Error consultando DNI ${dni}:`, error.message);

    // Error 404 - DNI no encontrado
    if (error.response?.status === 404) {
      throw new functions.https.HttpsError(
        'not-found',
        'El DNI ingresado no se encuentra registrado en RENIEC'
      );
    }

    // Error de timeout
    if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
      throw new functions.https.HttpsError(
        'deadline-exceeded',
        'Tiempo de espera agotado. Por favor intenta nuevamente.'
      );
    }

    // Error de conexión
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      throw new functions.https.HttpsError(
        'unavailable',
        'Servicio de consulta DNI temporalmente no disponible'
      );
    }

    // Error genérico
    throw new functions.https.HttpsError(
      'internal',
      'Error al consultar DNI. Por favor intenta nuevamente más tarde.'
    );
  }
});
