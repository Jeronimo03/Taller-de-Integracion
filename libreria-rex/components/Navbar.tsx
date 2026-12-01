'use client';

import Link from 'next/link';
import { ShoppingCart, User, ShieldCheck, BookOpen, LogOut } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { UsuarioSesion } from '../context/AuthContext';

interface NavbarProps {
  usuario?: { nombre: string; rol: 'ADMIN' | 'CLIENTE' } | null;
  cantidadCarrito?: number;
}

export default function Navbar({}: NavbarProps) {
  const { cantidadTotal } = useCart();
  const { usuario, cerrarSesion } = useAuth();
  return (
    <header className="border-b bg-white shadow-sm sticky top-0 z-40">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo y Nombre (CU01) */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-700">
          <BookOpen className="w-6 h-6" />
          <span>Librería Rex</span>
        </Link>

        {/* Enlaces principales */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-blue-600">Inicio</Link>
          <Link href="/productos" className="hover:text-blue-600">Productos</Link>
          <Link href="/ayuda" className="hover:text-blue-600">Ayuda</Link>

          {/* Acceso exclusivo Administrador (CU07 - CU10) */}
          {usuario?.rol === 'ADMIN' && (
            <Link
              href="/admin"
              className="flex items-center gap-1 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-md hover:bg-amber-200"
            >
              <ShieldCheck className="w-4 h-4" />
              Panel Admin / RAG
            </Link>
          )}

          {/* Carrito de Compras (CU05) */}
          <Link href="/carrito" className="flex items-center gap-1.5 hover:text-blue-600">
            <ShoppingCart className="w-5 h-5" />
            <span>Carrito ({cantidadTotal})</span>
          </Link>

          {/* Sesión / Perfil */}
          {!usuario ? (
            <Link
              href="/login"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Iniciar Sesión
            </Link>
          ) : (
            <div className="flex items-center gap-3 pl-2 border-l">
              <div className="flex items-center gap-1.5 text-gray-900">
                <User className="w-4 h-4 text-blue-600" />
                <span>{usuario.nombre}</span>
              </div>
              <button
                onClick={cerrarSesion}
                title="Cerrar sesión"
                className="text-gray-500 hover:text-red-600 p-1"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}