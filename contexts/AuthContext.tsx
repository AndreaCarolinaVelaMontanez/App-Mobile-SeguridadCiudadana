import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, RegisterData } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => Promise<void>;
}

// Crear contexto
export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: async () => {},
});

// Claves de AsyncStorage
const STORAGE_KEYS = {
  USER: '@user',
  USERS_DB: '@users_db', // Base de datos simulada de usuarios
};

// Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar sesión al iniciar
  useEffect(() => {
    loadStoredUser();
  }, []);

  const loadStoredUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Registrar nuevo usuario
  const register = async (data: RegisterData): Promise<boolean> => {
    try {
      // Obtener base de datos de usuarios
      const usersDB = await AsyncStorage.getItem(STORAGE_KEYS.USERS_DB);
      const users: Array<RegisterData & { id: string }> = usersDB ? JSON.parse(usersDB) : [];

      // Verificar si el email ya existe
      const emailExists = users.find(u => u.email === data.email);
      if (emailExists) {
        return false;
      }

      // Crear nuevo usuario
      const newUser: User = {
        id: Date.now().toString(),
        nombres: data.nombres,
        apellidos: data.apellidos,
        email: data.email,
        telefono: data.telefono,
        documento: data.documento,
        tipoDocumento: data.tipoDocumento,
      };

      // Guardar en base de datos simulada
      users.push({ ...data, id: newUser.id });
      await AsyncStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(users));

      // Guardar sesión actual
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
      setUser(newUser);

      return true;
    } catch (error) {
      console.error('Error registering user:', error);
      return false;
    }
  };

  // Iniciar sesión
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Obtener base de datos de usuarios
      const usersDB = await AsyncStorage.getItem(STORAGE_KEYS.USERS_DB);
      const users: Array<RegisterData & { id: string }> = usersDB ? JSON.parse(usersDB) : [];

      // Buscar usuario
      const foundUser = users.find(u => u.email === email && u.password === password);

      if (!foundUser) {
        return false;
      }

      // Crear objeto de usuario (sin contraseña)
      const loggedUser: User = {
        id: foundUser.id,
        nombres: foundUser.nombres,
        apellidos: foundUser.apellidos,
        email: foundUser.email,
        telefono: foundUser.telefono,
        documento: foundUser.documento,
        tipoDocumento: foundUser.tipoDocumento,
      };

      // Guardar sesión
      await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(loggedUser));
      setUser(loggedUser);

      return true;
    } catch (error) {
      console.error('Error logging in:', error);
      return false;
    }
  };

  // Cerrar sesión
  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER);
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}