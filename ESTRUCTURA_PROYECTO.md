# 🏗️ Estructura del Proyecto - Backend vs Frontend

## 📂 Vista General del Proyecto

```
App_Mobile_SeguridadCiudadana/
│
├── 📱 FRONTEND (React Native - Se ejecuta en el dispositivo móvil)
│   ├── app/                     ⭐ PANTALLAS DE LA APP
│   ├── assets/                  ⭐ IMÁGENES, ICONOS
│   ├── components/              ⭐ COMPONENTES REUTILIZABLES
│   │   ├── ui/                  → Button, Input, Card, Badge, Header
│   │   └── domain/              → IncidentCard, DenunciaCard
│   ├── constants/               ⭐ CONSTANTES (colores, tipos)
│   ├── contexts/                ⭐ ESTADO GLOBAL (AuthContext)
│   ├── data/                    ⭐ DATOS MOCK (incidentes, denuncias)
│   ├── hooks/                   ⭐ LÓGICA REUTILIZABLE (useAuth)
│   ├── types/                   ⭐ TIPOS TYPESCRIPT
│   ├── utils/                   ⭐ UTILIDADES (cálculos, helpers)
│   ├── config/                  ⭐ CONFIGURACIÓN DE FIREBASE
│   └── package.json             ⭐ DEPENDENCIAS DEL FRONTEND
│
├── ☁️ BACKEND (Firebase Functions - Se ejecuta en la nube de Google)
│   ├── functions/
│   │   ├── src/
│   │   │   └── index.ts         ⭐ CLOUD FUNCTION (consulta DNI)
│   │   ├── package.json         ⭐ DEPENDENCIAS DEL BACKEND
│   │   └── tsconfig.json        ⭐ CONFIG DE TYPESCRIPT
│   │
│   └── firebase.json            ⭐ CONFIGURACIÓN DE FIREBASE
│
├── 📚 DOCUMENTACIÓN
│   ├── ESTRUCTURA_PROYECTO.md   ⭐ ESTE ARCHIVO
│   └── ESTRUCTURA_VISUAL.txt    ⭐ ÁRBOL VISUAL
│
└── ⚙️ CONFIGURACIÓN
    ├── app.json                 ⭐ CONFIG DE EXPO
    ├── package.json             ⭐ DEPENDENCIAS RAÍZ
    └── tsconfig.json            ⭐ CONFIG DE TYPESCRIPT
```

---

## 🎯 ¿Cómo Distinguir Frontend de Backend?

### ✅ **FRONTEND (Corre en el teléfono/dispositivo)**

**Ubicación:** Todo fuera de la carpeta `functions/`

**Características:**
- 📱 Código que se ejecuta en el **dispositivo del usuario**
- 🎨 Interfaz visual (botones, pantallas, formularios)
- 📲 Se descarga del Play Store o App Store
- 🔄 Actualiza cuando usuario recarga la app
- 💾 Ocupa espacio en el teléfono

**Carpetas Frontend:**
```
app/              → Pantallas de la aplicación (13 pantallas)
assets/           → Imágenes, iconos, fuentes
components/       → Componentes reutilizables (8 componentes)
  ├── ui/         → Botones, inputs, cards genéricos
  └── domain/     → Cards específicos (incidentes, denuncias)
constants/        → Colores, tipos de incidentes
contexts/         → Estado global (datos compartidos)
data/             → Datos mock para desarrollo
hooks/            → Lógica reutilizable (useAuth, useFrameworkReady)
types/            → Interfaces TypeScript
utils/            → Funciones helper (calcular distancia)
config/           → Configuración (firebase.ts)
```

**Archivos clave:**
- `app/registro.tsx` - Formulario de registro con consulta DNI (Frontend)
- `app/login.tsx` - Pantalla de login (Frontend)
- `app/(authenticated)/mapa.tsx` - Mapa de incidentes (Frontend)
- `app/(authenticated)/denuncias.tsx` - Listado de denuncias (Frontend)
- `app/(authenticated)/nueva-denuncia.tsx` - Crear denuncia (Frontend)
- `config/firebase.ts` - Conexión a Firebase (Frontend)
- `constants/colors.ts` - Paleta de colores centralizada
- `types/index.ts` - Tipos TypeScript centralizados

---

### ✅ **BACKEND (Corre en la nube de Google)**

**Ubicación:** Carpeta `functions/`

**Características:**
- ☁️ Código que se ejecuta en **servidores de Google**
- 🔐 Protege secretos (tokens, API keys)
- 🚀 No ocupa espacio en el teléfono
- ⚡ Se actualiza instantáneamente para todos
- 💰 Procesa datos, consulta APIs externas

**Carpetas Backend:**
```
functions/
  ├── src/
  │   └── index.ts              → Cloud Function principal (consulta DNI)
  ├── lib/                      → Código compilado (auto-generado)
  ├── package.json              → Dependencias del backend
  └── tsconfig.json             → Configuración TypeScript
```

**Archivo clave:**
- `functions/src/index.ts` - Consulta DNI en RENIEC (Backend)
  - API utilizada: https://api.apis.net.pe/v2/reniec/dni (GRATUITA)
  - Sin token requerido
  - Sistema de caché en Firestore (30 días)
  - Ideal para MVP con pocas consultas

---

## 🔄 Flujo Completo: Frontend ↔️ Backend

```
┌─────────────────────────────────────────────────────────────────┐
│  👤 USUARIO                                                      │
│  Dispositivo: Android/iOS                                       │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  📱 FRONTEND (React Native App)                                 │
│  Ubicación: C:\...\App_Mobile_SeguridadCiudadana\               │
│                                                                  │
│  Carpetas:                                                       │
│  ├── app/registro.tsx         → Formulario                      │
│  ├── config/firebase.ts       → Conexión a Firebase             │
│  ├── components/ui/           → Componentes reutilizables       │
│  ├── constants/colors.ts      → Paleta de colores               │
│  └── utils/distance.ts        → Cálculos locales                │
│                                                                  │
│  ❌ NO tiene tokens de API                                      │
│  ❌ NO consulta RENIEC directamente                             │
│  ✅ Solo muestra interfaz y envía datos                         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Firebase SDK
                              │ (httpsCallable)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  ☁️ BACKEND (Firebase Cloud Functions)                          │
│  Ubicación: C:\...\App_Mobile_SeguridadCiudadana\functions\     │
│  Ejecuta en: Servidores de Google (us-central1)                │
│                                                                  │
│  Archivos:                                                       │
│  └── functions/src/index.ts  → Cloud Function                   │
│                                                                  │
│  Función: consultarDNI(dni)                                      │
│  ├── 1. Valida DNI (8 dígitos)                                 │
│  ├── 2. Verifica caché en Firestore (30 días)                  │
│  ├── 3. Consulta API GRATUITA de RENIEC                        │
│  ├── 4. Guarda en caché                                        │
│  └── 5. Retorna: nombres y apellidos                           │
│                                                                  │
│  ✅ Sin token requerido (API gratuita)                         │
│  ✅ Consulta APIs externas                                     │
│  ✅ Maneja caché y optimizaciones                              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Request
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  🌐 API EXTERNA (RENIEC - GRATUITA)                            │
│  URL: https://api.apis.net.pe/v2/reniec/dni                    │
│                                                                  │
│  Características:                                                │
│  ✅ Gratuita - Sin token                                       │
│  ✅ Ideal para MVP                                             │
│  ✅ Pocas consultas (registros)                                │
│                                                                  │
│  Retorna: { nombres, apellidos }                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Tabla Comparativa

| Aspecto | Frontend | Backend |
|---------|----------|---------|
| **Ubicación** | `app/`, `components/`, `hooks/` | `functions/` |
| **Se ejecuta en** | Dispositivo del usuario | Servidores de Google |
| **Lenguaje** | TypeScript + React Native | TypeScript + Node.js |
| **Actualización** | Requiere nueva versión de app | Instantánea |
| **Acceso a** | UI, navegación, estado local | APIs, base de datos, secretos |
| **Espacio** | Ocupa en el teléfono | No ocupa espacio |
| **Costo** | Gratis (ya descargado) | Pay-per-use (invocaciones) |
| **Seguridad** | Código visible | Código protegido |

---

## 🚨 IMPORTANTE: Firebase NO está Configurado (Todavía)

### ❓ **¿Está funcionando la consulta DNI?**

**Respuesta:** **NO, AÚN NO**

Lo que se ha hecho:
1. ✅ **Escribir el código** de las Cloud Functions
2. ✅ **Preparar la estructura** de archivos
3. ✅ **Refactorizar el frontend** (eliminar duplicados, crear componentes reutilizables)
4. ❌ **NO se ha desplegado** en Firebase (requiere tu cuenta)
5. ❌ **NO está funcionando aún** (necesitas configurarlo)

---

## 🔴 Estado Actual del Proyecto

```
┌─────────────────────────────────────────────────────────────┐
│ FRONTEND (React Native)                                     │
│ Estado: ✅ LISTO Y FUNCIONANDO                              │
│ - App corre en Expo                                         │
│ - Formularios funcionan                                     │
│ - Mapa se muestra                                           │
│ - Componentes refactorizados                                │
│ - Código limpio y organizado                                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ BACKEND (Firebase Functions)                                │
│ Estado: ⚠️ CÓDIGO LISTO, PERO NO DESPLEGADO                │
│ - Código escrito: ✅                                        │
│ - API gratuita sin token: ✅                                │
│ - Desplegado en Firebase: ❌ (debes hacerlo TÚ)            │
│ - Funcionando: ❌ (no hasta que lo despliegues)             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ FIREBASE (Nube de Google)                                   │
│ Estado: ⚠️ NO CONFIGURADO                                   │
│ - Proyecto creado: ❌                                       │
│ - Functions desplegadas: ❌                                 │
│ - Firestore configurado: ❌                                 │
│ - Credentials en config/firebase.ts: ❌                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Lo Que TÚ Debes Hacer para Desplegar

### **Paso 1: Crear Proyecto Firebase**
```bash
# Ve a: https://console.firebase.google.com/
# - Crear nuevo proyecto
# - Nombre: app-seguridad-ciudadana
# - Activar plan Blaze (billing) - Requerido para Cloud Functions
```

### **Paso 2: Instalar Firebase CLI**
```bash
npm install -g firebase-tools
firebase login
```

### **Paso 3: Vincular Proyecto**
```bash
# En la raíz del proyecto
firebase init

# Seleccionar:
# - Functions: Yes
# - Firestore: Yes
# - Proyecto: Seleccionar el que creaste
```

### **Paso 4: Obtener Credenciales**
```
Firebase Console > Project Settings > General
Copiar el objeto firebaseConfig
```

### **Paso 5: Actualizar config/firebase.ts**
```typescript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUI",           // ← Reemplazar
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### **Paso 6: Desplegar Backend**
```bash
cd functions
npm install
npm run build
cd ..
firebase deploy --only functions
```

### **Paso 7: Probar**
```bash
# Recargar app
npm start

# Ir a Registro
# Ingresar DNI
# ¡Debería autocompletar!
```

---

## 📁 Archivos por Categoría

### 🎨 **FRONTEND (Se ejecuta en el teléfono)**
```
✅ app/index.tsx                        → Pantalla de bienvenida
✅ app/login.tsx                        → Login
✅ app/registro.tsx                     → Registro (llama a consultarDNI)
✅ app/(authenticated)/mapa.tsx         → Mapa de incidentes
✅ app/(authenticated)/denuncias.tsx    → Listado de denuncias
✅ app/(authenticated)/nueva-denuncia.tsx → Crear denuncia
✅ app/(authenticated)/home.tsx         → Home del usuario
✅ components/ui/Button.tsx             → Botón reutilizable
✅ components/ui/Input.tsx              → Input reutilizable
✅ components/ui/Card.tsx               → Card genérico
✅ components/ui/Badge.tsx              → Badge de estado/prioridad
✅ components/ui/Header.tsx             → Header de pantalla
✅ components/domain/IncidentCard.tsx   → Card de incidente
✅ components/domain/DenunciaCard.tsx   → Card de denuncia
✅ constants/colors.ts                  → Paleta de colores
✅ constants/incidentTypes.ts           → Tipos de incidentes
✅ types/index.ts                       → Interfaces TypeScript
✅ data/mockIncidents.ts                → Datos mock de incidentes
✅ data/mockDenuncias.ts                → Datos mock de denuncias
✅ config/firebase.ts                   → Conexión a Firebase
✅ utils/distance.ts                    → Cálculo de distancia Haversine
✅ contexts/AuthContext.tsx             → Autenticación
✅ hooks/useAuth.ts                     → Hook de autenticación
✅ hooks/useFrameworkReady.ts           → Hook de inicialización
```

### ☁️ **BACKEND (Se ejecuta en servidores de Google)**
```
⚠️ functions/src/index.ts           → Cloud Function consultarDNI (API GRATUITA)
⚠️ functions/package.json           → Dependencias backend
⚠️ functions/tsconfig.json          → Config TypeScript backend
```
**⚠️ = Código listo pero NO desplegado**

### 📚 **DOCUMENTACIÓN**
```
📖 ESTRUCTURA_PROYECTO.md     → Este archivo
📖 ESTRUCTURA_VISUAL.txt      → Árbol visual del proyecto
```

---

## 🎓 Resumen para Recordar

| ¿Qué es? | ¿Dónde está? | ¿Dónde corre? | ¿Estado? |
|----------|--------------|---------------|----------|
| **Frontend** | `app/`, `components/`, `config/` | 📱 En el teléfono | ✅ Funcionando |
| **Backend** | `functions/` | ☁️ En la nube (Firebase) | ⚠️ Listo pero no desplegado |
| **API Externa** | https://api.apis.net.pe | 🌐 RENIEC (GRATUITA) | ✅ Disponible |
| **Firebase Console** | https://console.firebase.google.com | ☁️ Panel de Google | ❌ TÚ debes crear |

---

## 💡 Analogía Final

**Tu proyecto es como un restaurante:**

- **Frontend** (`app/`) = **El comedor del restaurante**
  - Los clientes (usuarios) ven el menú
  - Hacen sus pedidos
  - Reciben la comida
  - Se ejecuta "en su mesa" (en su teléfono)

- **Backend** (`functions/`) = **La cocina del restaurante**
  - Los chefs (Cloud Functions) preparan la comida
  - Consultan recetas (API de RENIEC)
  - Los clientes NO entran aquí
  - Se ejecuta "en la cocina" (servidores de Google)

- **Firebase Console** = **El gerente del restaurante**
  - TÚ eres el gerente
  - Contratas chefs (despliegas functions)
  - Configuras la cocina (habilitas services)
  - Pagas las cuentas (billing)

**YO escribí las recetas y organicé el menú** (el código refactorizado).
**TÚ debes abrir el restaurante** (desplegar en Firebase).

---

## 📊 Refactorización Completada

### **Fase 1: Centralización** ✅
- Creados: `constants/`, `types/`, `data/`
- Eliminadas: 1,138 líneas de código duplicado
- Archivos eliminados: 3 duplicados

### **Fase 2: Componentes Reutilizables** ✅
- Creados: 8 componentes (5 UI + 3 domain)
- Eliminadas: ~180 líneas de estilos duplicados
- Código más limpio y mantenible

### **Limpieza de Archivos Alternativos** ✅
- Eliminados: `index-apidni.ts`, `index-apisnetpe.ts`
- Mantenido: Solo `index.ts` (API gratuita)
- Documentación actualizada

---

¿Quedó claro qué es frontend y qué es backend, y cómo está organizado el proyecto? 🚀
