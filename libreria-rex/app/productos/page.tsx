'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Star, ShoppingCart, Check, PackageX } from 'lucide-react';
import { MOCK_PRODUCTOS, Producto } from '@/lib/mockProductos';
import { useCart } from '@/context/CartContext';

export default function ProductosPage() {
  const [busqueda, setBusqueda] = useState('');
  const [soloDestacados, setSoloDestacados] = useState(false);
  const [agregadoId, setAgregadoId] = useState<number | null>(null);

  const { agregarAlCarrito, cantidadTotal } = useCart();

  const productosFiltrados = MOCK_PRODUCTOS.filter((prod) => {
    const coincideTexto =
      prod.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      prod.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    const coincideDestacado = soloDestacados ? prod.esDestacado : true;
    return coincideTexto && coincideDestacado;
  });

  const handleAgregar = (producto: Producto) => {
    agregarAlCarrito(producto);
    setAgregadoId(producto.idProducto);
    setTimeout(() => setAgregadoId(null), 1200);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Encabezado y acceso directo al carrito */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catálogo de Productos</h1>
          <p className="text-sm text-gray-600">
            Seleccioná los artículos para armar tu pedido. Podrás añadir detalles en el carrito.
          </p>
        </div>

        <Link
          href="/carrito"
          className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800"
        >
          <ShoppingCart className="w-4 h-4" />
          <span>Ir al Carrito ({cantidadTotal})</span>
        </Link>
      </div>

      {/* Barra de búsqueda y filtro de destacados */}
      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-xl border shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar cuadernos, resmas, calculadoras..."
            className="w-full pl-9 pr-4 py-2 text-sm border rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <button
          onClick={() => setSoloDestacados(!soloDestacados)}
          className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition ${
            soloDestacados
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Star className={`w-4 h-4 ${soloDestacados ? 'fill-amber-500 text-amber-500' : ''}`} />
          <span>Solo Destacados</span>
        </button>
      </div>

      {/* Grilla de tarjetas de productos */}
      {productosFiltrados.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border">
          <p className="text-gray-500">No se encontraron productos que coincidan con tu búsqueda.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productosFiltrados.map((producto) => {
            const sinStock = producto.stock === 0;
            const recienAgregado = agregadoId === producto.idProducto;

            return (
              <div
                key={producto.idProducto}
                className="bg-white border rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-semibold text-gray-900 leading-snug">
                      {producto.nombre}
                    </h2>

                    {producto.esDestacado && (
                      <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        Destacado
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-600">{producto.descripcion}</p>
                </div>

                <div className="pt-5 mt-5 border-t space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      ${producto.precio.toLocaleString('es-AR')}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        sinStock ? 'text-red-600' : 'text-green-700'
                      }`}
                    >
                      {sinStock ? 'Sin stock' : `Stock: ${producto.stock} u.`}
                    </span>
                  </div>

                  <button
                    disabled={sinStock}
                    onClick={() => handleAgregar(producto)}
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition ${
                      sinStock
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : recienAgregado
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {sinStock ? (
                      <>
                        <PackageX className="w-4 h-4" />
                        <span>Agotado</span>
                      </>
                    ) : recienAgregado ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>¡Agregado!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        <span>Agregar al carrito</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}