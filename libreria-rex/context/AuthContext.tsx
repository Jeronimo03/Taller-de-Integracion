'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface UsuarioSesion {
  idUsuario: number;
  nombre: string;
  email: string;
  rol: 'ADMIN' | 'CLIENTE';
}

interface AuthContextType {
  usuario: UsuarioSesion | null;
  iniciarSesion: (datos: UsuarioSesion) => void;
  cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);

  const iniciarSesion = (datos: UsuarioSesion) => {
    setUsuario(datos);
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider');
  }
  return context;
}