'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BookOpen, Mail, Lock, User, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { iniciarSesion } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simulación temporal antes de conectar /api/auth
    const esAdmin = email.toLowerCase().includes('admin');
    iniciarSesion({
      idUsuario: esAdmin ? 1 : 2,
      nombre: modoRegistro && nombre ? nombre : esAdmin ? 'Admin Rex' : email.split('@')[0],
      email,
      rol: esAdmin ? 'ADMIN' : 'CLIENTE',
    });

    router.push(esAdmin ? '/admin' : '/productos');
  };

  const accesoRapidoDemo = (rol: 'CLIENTE' | 'ADMIN') => {
    if (rol === 'ADMIN') {
      iniciarSesion({
        idUsuario: 1,
        nombre: 'Vendedor Admin',
        email: 'admin@libreriarex.com',
        rol: 'ADMIN',
      });
      router.push('/admin');
    } else {
      iniciarSesion({
        idUsuario: 2,
        nombre: 'Cliente Prueba',
        email: 'cliente@gmail.com',
        rol: 'CLIENTE',
      });
      router.push('/productos');
    }
  };

  return (
    <main className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white border rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
        {/* Cabecera */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {modoRegistro ? 'Crear Cuenta en Librería Rex' : 'Iniciar Sesión'}
          </h1>
          <p className="text-xs text-gray-500">
            {modoRegistro
              ? 'Registrate para confirmar pedidos con especificaciones y mayor soporte en el chat.'
              : 'Ingresá con tu cuenta para gestionar tus pedidos o administrar el catálogo.'}
          </p>
        </div>

        {/* Selector Login / Registro */}
        <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-lg text-sm font-medium">
          <button
            type="button"
            onClick={() => setModoRegistro(false)}
            className={`py-1.5 rounded-md transition ${
              !modoRegistro ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
            }`}
          >
            Ingresar
          </button>
          <button
            type="button"
            onClick={() => setModoRegistro(true)}
            className={`py-1.5 rounded-md transition ${
              modoRegistro ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {modoRegistro && (
            <>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-gray-700">Nombre completo</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej: María Pérez"
                    className="w-full pl-9 pr-3 py-2 text-sm text-gray-900 bg-white border rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-gray-700">
                  Teléfono / WhatsApp
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="Ej: 343 400-0000"
                    className="w-full pl-9 pr-3 py-2 text-sm text-gray-900 bg-white border rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Correo electrónico</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full pl-9 pr-3 py-2 text-sm text-gray-900 bg-white border rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Contraseña</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2 text-sm text-gray-900 bg-white border rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            {modoRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}
          </button>
        </form>

        {/* Botones de prueba visual para roles */}
        <div className="pt-4 border-t space-y-2">
          <p className="text-[11px] text-center text-gray-400 uppercase tracking-wider font-semibold">
            Accesos rápidos de prueba (Frontend)
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => accesoRapidoDemo('CLIENTE')}
              className="flex items-center justify-center gap-1.5 text-xs py-2 px-3 border rounded-lg hover:bg-gray-50 text-gray-700 font-medium"
            >
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Entrar Cliente</span>
            </button>
            <button
              type="button"
              onClick={() => accesoRapidoDemo('ADMIN')}
              className="flex items-center justify-center gap-1.5 text-xs py-2 px-3 border border-amber-200 bg-amber-50 rounded-lg hover:bg-amber-100 text-amber-900 font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              <span>Entrar Admin</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}