'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CarritoPage() {
  const { items, actualizarCantidad, eliminarDelCarrito, vaciarCarrito, montoTotal } = useCart();
  const [especificaciones, setEspecificaciones] = useState('');
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false);

  // Simulación de sesión (en el Paso 3 vendrá de tu autenticación real)
  const usuarioLogueado =  false; // Cambiar a false para probar el bloqueo a invitados

  const handleConfirmarPedido = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // Aquí luego harás fetch('/api/pedidos', { method: 'POST', ... })
    setPedidoConfirmado(true);
    vaciarCarrito();
    setEspecificaciones('');
  };
  // and login is true
  if (pedidoConfirmado) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto" />
        <h1 className="text-2xl font-bold text-gray-900">¡Pedido registrado con éxito!</h1>
        <p className="text-gray-600 text-sm">
          Recibimos tu solicitud junto con tus especificaciones. Te avisaremos cuando esté listo
          para retirar por el local.
        </p>
        <div className="pt-4">
          <Link
            href="/productos"
            className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Volver al Catálogo
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Tu Carrito de Compras</h1>
        <Link
          href="/productos"
          className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Seguir explorando</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center space-y-4">
          <p className="text-gray-500">Tu carrito está vacío por el momento.</p>
          <Link
            href="/productos"
            className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            Ver Productos
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* Lista de ítems (DETALLE_PEDIDO) */}
          <div className="lg:col-span-2 bg-white border rounded-xl divide-y">
            {items.map(({ producto, cantidad }) => (
              <div
                key={producto.idProducto}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h2 className="font-semibold text-gray-900">{producto.nombre}</h2>
                  <p className="text-xs text-gray-500">
                    Precio unitario: ${producto.precio.toLocaleString('es-AR')}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  {/* Selector de cantidad */}
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => actualizarCantidad(producto.idProducto, cantidad - 1)}
                      className="p-1.5 text-gray-600 hover:bg-gray-100"
                      aria-label="Disminuir cantidad"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 text-sm font-medium">{cantidad}</span>
                    <button
                      onClick={() => actualizarCantidad(producto.idProducto, cantidad + 1)}
                      disabled={cantidad >= producto.stock}
                      className="p-1.5 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <span className="font-semibold text-gray-900 w-24 text-right">
                    ${(producto.precio * cantidad).toLocaleString('es-AR')}
                  </span>

                  {/* Eliminar */}
                  <button
                    onClick={() => eliminarDelCarrito(producto.idProducto)}
                    className="text-red-500 hover:text-red-700 p-1"
                    aria-label="Eliminar producto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen y Especificaciones (CU06) */}
          <form
            onSubmit={handleConfirmarPedido}
            className="bg-white border rounded-xl p-5 space-y-5 shadow-sm"
          >
            <h2 className="font-semibold text-lg text-gray-900">Resumen del Pedido</h2>

            <div className="space-y-2">
              <label
                htmlFor="especificaciones"
                className="block text-sm font-medium text-gray-700"
              >
                Especificaciones del pedido (opcional)
              </label>
              <textarea
                id="especificaciones"
                rows={3}
                value={especificaciones}
                onChange={(e) => setEspecificaciones(e.target.value)}
                placeholder="Ej: Cuaderno tapa color azul y hojas rayadas; horario estimado de retiro..."
                className="w-full text-sm border rounded-lg p-2.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="border-t pt-4 flex justify-between items-center text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${montoTotal.toLocaleString('es-AR')}</span>
            </div>

            {usuarioLogueado ? (
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-blue-700 transition"
              >
                Confirmar Pedido
              </button>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-amber-800 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>Debes iniciar sesión como cliente para confirmar tu pedido.</span>
                </div>
                <Link
                  href="/login"
                  className="block text-center w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg font-medium text-sm hover:bg-gray-800"
                >
                  Iniciar Sesión
                </Link>
              </div>
            )}
          </form>
        </div>
      )}
    </main>
  );
}