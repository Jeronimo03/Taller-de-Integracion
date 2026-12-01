import Link from 'next/link';
import {
  ShoppingBag,
  MessageSquare,
  UserCheck,
  HelpCircle,
  ClipboardEdit,
  CheckCircle,
} from 'lucide-react';

export default function AyudaPage() {
  const faqs = [
    {
      pregunta: '¿Necesito registrarme para ver los precios y el catálogo?',
      respuesta:
        'No. Como visitante podés explorar todo el catálogo, filtrar productos destacados y usar el asistente virtual (con un límite de 3 consultas fuera de tema). Solo necesitás iniciar sesión al momento de confirmar tu pedido.',
    },
    {
      pregunta: '¿Para qué sirve el campo de "Especificaciones" en el carrito?',
      respuesta:
        'Te permite detallar preferencias puntuales antes de enviar la solicitud, como el color de tapa de un cuaderno, tipo de rayado (rayado o cuadriculado), color de tinta o franja horaria estimada de retiro.',
    },
    {
      pregunta: '¿Cómo funciona el Asistente Virtual (Chatbot)?',
      respuesta:
        'Está disponible en la esquina inferior derecha para responder al instante sobre horarios, ubicación, disponibilidad de artículos y pasos de compra. Si necesitás atención personalizada, te derivará directamente con un vendedor por WhatsApp.',
    },
    {
      pregunta: '¿Qué medios de pago y retiro aceptan?',
      respuesta:
        'Podés abonar en efectivo, transferencia bancaria o billeteras virtuales al momento de retirar tu pedido preparado en nuestro local de Av. Principal 1234.',
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
      {/* Encabezado */}
      <section className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
          <HelpCircle className="w-3.5 h-3.5" />
          Centro de Ayuda
        </span>
        <h1 className="text-3xl font-bold text-gray-900">¿Cómo funciona Librería Rex?</h1>
        <p className="text-sm text-gray-600">
          Guía rápida para buscar artículos, personalizar tus pedidos y aprovechar nuestro
          asistente virtual.
        </p>
      </section>

      {/* Paso a paso para realizar un pedido */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Cómo realizar un pedido en 4 pasos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border rounded-xl p-5 space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-blue-600" />
              Explorá el catálogo
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Buscá los artículos escolares, universitarios o de oficina que necesitás y agregalos
              al carrito.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
              <ClipboardEdit className="w-4 h-4 text-blue-600" />
              Añadí especificaciones
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              En el carrito, ajustá las cantidades e indicá colores, modelos o aclaraciones en el
              cuadro de notas.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-blue-600" />
              Iniciá sesión
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Ingresá con tu cuenta de cliente (o creá una en segundos) para asociar el pedido a tu
              perfil.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 space-y-2.5 shadow-sm">
            <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
              4
            </div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              Confirmá y retirá
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Enviá el pedido para que el equipo prepare tus artículos y los retires sin hacer fila.
            </p>
          </div>
        </div>
      </section>

      {/* Diferencia entre Visitante y Cliente Registrado */}
      <section className="bg-white border rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Niveles de Acceso y Asistente IA</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-2">
          <div className="border rounded-xl p-5 bg-gray-50 space-y-2">
            <h3 className="font-semibold text-gray-900">Visitante (Sin cuenta)</h3>
            <ul className="text-sm text-gray-600 space-y-1.5 list-disc pl-5">
              <li>Acceso libre a inicio, horarios, catálogo y búsqueda.</li>
              <li>Armado preliminar del carrito de compras.</li>
              <li>Chatbot activo con hasta <strong>3 intentos</strong> para consultas generales.</li>
            </ul>
          </div>

          <div className="border border-blue-200 rounded-xl p-5 bg-blue-50/60 space-y-2">
            <h3 className="font-semibold text-blue-950">Cliente Registrado</h3>
            <ul className="text-sm text-blue-900/80 space-y-1.5 list-disc pl-5">
              <li>Confirmación directa de pedidos con especificaciones detalladas.</li>
              <li>Mayor tolerancia en el Chatbot (hasta <strong>5 intentos</strong>) y derivación directa.</li>
              <li>Historial de solicitudes y notificaciones de estado.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Preguntas Frecuentes */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Preguntas Frecuentes</h2>
        <div className="divide-y bg-white border rounded-xl">
          {faqs.map((item, idx) => (
            <div key={idx} className="p-5 space-y-1.5">
              <h3 className="font-semibold text-gray-900 text-sm">{item.pregunta}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.respuesta}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Llamado a la acción final */}
      <section className="bg-blue-600 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-lg font-bold">¿Listo para armar tu lista?</h2>
          <p className="text-sm text-blue-100">
            Explorá nuestros artículos o creá tu cuenta en menos de un minuto.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/productos"
            className="bg-white text-blue-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-50"
          >
            Ver Catálogo
          </Link>
          <Link
            href="/login"
            className="bg-blue-700 text-white border border-blue-400 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-800"
          >
            Crear Cuenta
          </Link>
        </div>
      </section>
    </main>
  );
}