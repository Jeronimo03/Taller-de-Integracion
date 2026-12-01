import Link from 'next/link';
import { Clock, MapPin, Phone, Mail } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-12">
      {/* Presentación principal */}
      <section className="bg-blue-50 rounded-2xl p-8 md:p-12 text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Bienvenidos a Librería Rex
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Artículos escolares, universitarios, insumos de oficina y literatura.
          Armá tu pedido online con especificaciones personalizadas y retiralo sin demoras.
        </p>
        <div className="pt-2">
          <Link
            href="/productos"
            className="inline-block bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Explorar Catálogo
          </Link>
        </div>
      </section>

      {/* Información del Local y Contacto (CU01) */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-xl p-6 space-y-4 bg-white">
          <h2 className="text-xl font-semibold text-gray-800">Horarios y Ubicación</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Lunes a Viernes: 8:30 a 12:30 y 16:00 a 20:00 hs | Sábados: 9:00 a 13:00 hs</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Av. Principal 1234, Paraná, Entre Ríos</span>
            </p>
          </div>
        </div>

        <div className="border rounded-xl p-6 space-y-4 bg-white">
          <h2 className="text-xl font-semibold text-gray-800">Contacto Directo</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" />
              <span>WhatsApp: +54 9 343 000-0000</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>contacto@libreriarex.com</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}