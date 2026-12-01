'use client';

import { useState } from 'react';
import Link from 'next/link';
import {Package, Users, BarChart3, Sparkles, Plus, Upload, Star, Trash2, Send, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { MOCK_PRODUCTOS, Producto } from '@/lib/mockProductos';

type PestanaAdmin = 'productos' | 'pedidos' | 'usuarios' | 'rag';

interface ProductoAdmin extends Producto {
  activo: boolean;
}

export default function AdminPage() {
  const { usuario } = useAuth();
  const [pestana, setPestana] = useState<PestanaAdmin>('productos');

  // --- ESTADO CU07: Gestión de Productos ---
  const [productos, setProductos] = useState<ProductoAdmin[]>(
    MOCK_PRODUCTOS.map((p) => ({ ...p, activo: true }))
  );
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [nuevoPrecio, setNuevoPrecio] = useState('');
  const [nuevoStock, setNuevoStock] = useState('');
  const [nuevaDesc, setNuevaDesc] = useState('');

  // --- ESTADO CU09: Pedidos con Especificaciones ---
  const [pedidos, setPedidos] = useState([
    {
      idPedido: 101,
      cliente: 'María Pérez',
      fecha: '01/12/2026',
      detalle: '2x Cuaderno Universitario A4, 1x Resma A4',
      especificaciones: 'Cuadernos tapa azul y verde, ambos rayados. Retiro por la tarde.',
      total: 17900,
      estado: 'PENDIENTE',
    },
    {
      idPedido: 102,
      cliente: 'Lucas Gómez',
      fecha: '01/12/2026',
      detalle: '1x Calculadora Científica 240 Funciones',
      especificaciones: 'Probar pilas antes de entregar por favor.',
      total: 14500,
      estado: 'PREPARADO',
    },
  ]);

  // --- ESTADO CU08: Usuarios Registrados ---
  const usuariosDemo = [
    { id: 1, nombre: 'Vendedor Admin', email: 'admin@libreriarex.com', tel: '343 400-0001', rol: 'ADMIN', pedidos: 0 },
    { id: 2, nombre: 'María Pérez', email: 'maria.perez@gmail.com', tel: '343 455-1234', rol: 'CLIENTE', pedidos: 4 },
    { id: 3, nombre: 'Lucas Gómez', email: 'lucas.g@hotmail.com', tel: '343 466-9876', rol: 'CLIENTE', pedidos: 2 },
  ];

  // --- ESTADO CU10: Agente RAG ---
  const [consultaRag, setConsultaRag] = useState('');
  const [historialRag, setHistorialRag] = useState<{ rol: 'admin' | 'rag'; texto: string }[]>([
    {
      rol: 'rag',
      texto:
        'Hola. Analicé el historial de ventas y consultas del chatbot: los "Cuadernos Universitarios A4" y las "Resmas A4 75g" concentran el 62% de la demanda semanal. Te sugiero mantenerlos como Destacados y armar un combo universitario.',
    },
  ]);

  // Protección visual de ruta si no es ADMIN
  if (!usuario || usuario.rol !== 'ADMIN') {
    return (
      <main className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <ShieldAlert className="w-14 h-14 text-amber-600 mx-auto" />
        <h1 className="text-2xl font-bold text-gray-900">Acceso Restringido</h1>
        <p className="text-sm text-gray-600">
          Esta sección es exclusiva para el Administrador / Vendedor de Librería Rex.
        </p>
        <Link
          href="/login"
          className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          Ir a Iniciar Sesión (Probar como Admin)
        </Link>
      </main>
    );
  }

  // Funciones CU07
  const handleAgregarProducto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nuevoNombre || !nuevoPrecio) return;

    const nuevo: ProductoAdmin = {
      idProducto: productos.length + 1,
      nombre: nuevoNombre,
      descripcion: nuevaDesc || 'Artículo de librería general.',
      precio: Number(nuevoPrecio),
      stock: Number(nuevoStock) || 0,
      esDestacado: false,
      activo: true,
    };

    setProductos([nuevo, ...productos]);
    setNuevoNombre('');
    setNuevoPrecio('');
    setNuevoStock('');
    setNuevaDesc('');
  };

  const toggleDestacado = (id: number) => {
    setProductos((prev) =>
      prev.map((p) => (p.idProducto === id ? { ...p, esDestacado: !p.esDestacado } : p))
    );
  };

  // Soft delete (Borrado lógico)
  const darDeBajaProducto = (id: number) => {
    setProductos((prev) =>
      prev.map((p) => (p.idProducto === id ? { ...p, activo: false } : p))
    );
  };

  const simularCargaLista = () => {
    const lote: ProductoAdmin[] = [
      {
        idProducto: productos.length + 1,
        nombre: 'Block Hojas de Dibujo N°5 x24',
        descripcion: 'Papel blanco de 118g para plástica.',
        precio: 3200,
        stock: 30,
        esDestacado: false,
        activo: true,
      },
      {
        idProducto: productos.length + 2,
        nombre: 'Tijera Escolar Punta Roma',
        descripcion: 'Hoja de acero inoxidable 13 cm.',
        precio: 1950,
        stock: 20,
        esDestacado: false,
        activo: true,
      },
    ];
    setProductos([...lote, ...productos]);
  };

  // Función CU10 (Simulación RAG)
  const handleConsultarRag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultaRag.trim()) return;

    const pregunta = consultaRag;
    setConsultaRag('');

    let respuesta =
      'Según los registros actuales en SQL, tus productos con mayor rotación son los cuadernos A4 y resaltadores pastel. Recomiendo reponer bolígrafos retráctiles (stock en 0) antes del inicio de cursado.';

    if (pregunta.toLowerCase().includes('destacado')) {
      respuesta =
        'Análisis RAG de Destacados: Basado en frecuencia de compra y consultas en el chatbot, te recomiendo marcar como Destacados: 1) Cuaderno Universitario A4, 2) Resma Autor 75g y 3) Calculadora Científica.';
    }

    setHistorialRag((prev) => [
      ...prev,
      { rol: 'admin', texto: pregunta },
      { rol: 'rag', texto: respuesta },
    ]);
  };

  const productosActivos = productos.filter((p) => p.activo);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
          <p className="text-sm text-gray-600">
            Gestión de catálogo, pedidos con especificaciones, usuarios y Agente RAG.
          </p>
        </div>
        <span className="text-xs font-semibold bg-amber-100 text-amber-900 px-3 py-1 rounded-full self-start">
          Rol: ADMIN ({usuario.nombre})
        </span>
      </div>

      {/* Navegación por pestañas */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setPestana('productos')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            pestana === 'productos'
              ? 'bg-blue-600 text-white'
              : 'bg-white border text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Productos (CU07)</span>
        </button>

        <button
          onClick={() => setPestana('pedidos')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            pestana === 'pedidos'
              ? 'bg-blue-600 text-white'
              : 'bg-white border text-gray-700 hover:bg-gray-50'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Pedidos e Informes (CU09)</span>
        </button>

        <button
          onClick={() => setPestana('usuarios')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            pestana === 'usuarios'
              ? 'bg-blue-600 text-white'
              : 'bg-white border text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Usuarios (CU08)</span>
        </button>

        <button
          onClick={() => setPestana('rag')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
            pestana === 'rag'
              ? 'bg-purple-700 text-white'
              : 'bg-purple-50 border border-purple-200 text-purple-900 hover:bg-purple-100'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Agente IA / RAG (CU10)</span>
        </button>
      </div>

      {/* PESTAÑA 1: GESTIÓN DE PRODUCTOS (CU07) */}
      {pestana === 'productos' && (
        <div className="space-y-6">
          {/* Formulario de Alta Individual + Botón Carga de Lista */}
          <div className="bg-white border rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-semibold text-gray-900">Añadir Producto al Catálogo</h2>
              <button
                type="button"
                onClick={simularCargaLista}
                className="inline-flex items-center gap-1.5 text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded-lg"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Simular Carga de Lista de Compra (+2 ítems)</span>
              </button>
            </div>

            <form onSubmit={handleAgregarProducto} className="grid sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
                placeholder="Nombre del artículo"
                className="text-sm border rounded-lg px-3 py-2 text-gray-900 bg-white"
              />
              <input
                type="text"
                value={nuevaDesc}
                onChange={(e) => setNuevaDesc(e.target.value)}
                placeholder="Descripción breve"
                className="text-sm border rounded-lg px-3 py-2 text-gray-900 bg-white"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  value={nuevoPrecio}
                  onChange={(e) => setNuevoPrecio(e.target.value)}
                  placeholder="Precio $"
                  className="text-sm border rounded-lg px-3 py-2 text-gray-900 bg-white"
                />
                <input
                  type="number"
                  value={nuevoStock}
                  onChange={(e) => setNuevoStock(e.target.value)}
                  placeholder="Stock"
                  className="text-sm border rounded-lg px-3 py-2 text-gray-900 bg-white"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Guardar Producto</span>
              </button>
            </form>
          </div>

          {/* Tabla de Productos */}
          <div className="bg-white border rounded-xl overflow-x-auto shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b text-gray-600 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">Producto</th>
                  <th className="px-4 py-3">Precio</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3 text-center">Destacado</th>
                  <th className="px-4 py-3 text-right">Baja Lógica</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {productosActivos.map((prod) => (
                  <tr key={prod.idProducto} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{prod.nombre}</p>
                      <p className="text-xs text-gray-500">{prod.descripcion}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      ${prod.precio.toLocaleString('es-AR')}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${
                          prod.stock === 0
                            ? 'bg-red-100 text-red-700'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {prod.stock} u.
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleDestacado(prod.idProducto)}
                        title="Alternar producto destacado"
                        className={`p-1.5 rounded-lg border ${
                          prod.esDestacado
                            ? 'bg-amber-100 border-amber-300 text-amber-600'
                            : 'bg-white text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${prod.esDestacado ? 'fill-amber-500' : ''}`} />
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => darDeBajaProducto(prod.idProducto)}
                        title="Dar de baja (Soft Delete)"
                        className="text-red-500 hover:text-red-700 p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PESTAÑA 2: PEDIDOS E INFORMES DE VENTAS (CU09) */}
      {pestana === 'pedidos' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white border rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase font-semibold">Ventas del Mes</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$482.500</p>
            </div>
            <div className="bg-white border rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase font-semibold">Pedidos Activos</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{pedidos.length}</p>
            </div>
            <div className="bg-white border rounded-xl p-5">
              <p className="text-xs text-gray-500 uppercase font-semibold">Artículo Más Pedido</p>
              <p className="text-base font-bold text-gray-900 mt-1">Cuaderno Univ. A4</p>
            </div>
          </div>

          <div className="bg-white border rounded-xl divide-y shadow-sm">
            <div className="p-4 bg-gray-50 border-b">
              <h2 className="font-semibold text-sm text-gray-800">
                Pedidos Recibidos (con Especificaciones del Cliente)
              </h2>
            </div>
            {pedidos.map((ped) => (
              <div
                key={ped.idPedido}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">Pedido #{ped.idPedido}</span>
                    <span className="text-xs text-gray-500">• {ped.cliente} ({ped.fecha})</span>
                  </div>
                  <p className="text-sm text-gray-700">{ped.detalle}</p>
                  <p className="text-xs bg-blue-50 text-blue-900 px-2.5 py-1 rounded inline-block">
                    <strong>Especificaciones:</strong> {ped.especificaciones}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold text-gray-900">
                    ${ped.total.toLocaleString('es-AR')}
                  </span>
                  <button
                    onClick={() =>
                      setPedidos((prev) =>
                        prev.map((item) =>
                          item.idPedido === ped.idPedido
                            ? {
                                ...item,
                                estado: item.estado === 'PENDIENTE' ? 'PREPARADO' : 'PENDIENTE',
                              }
                            : item
                        )
                      )
                    }
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      ped.estado === 'PREPARADO'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ped.estado === 'PREPARADO' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    <span>{ped.estado}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PESTAÑA 3: ADMINISTRACIÓN DE USUARIOS (CU08) */}
      {pestana === 'usuarios' && (
        <div className="bg-white border rounded-xl overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b text-gray-600 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Teléfono</th>
                <th className="px-4 py-3">Rol</th>
                <th className="px-4 py-3 text-right">Pedidos Realizados</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {usuariosDemo.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{u.nombre}</td>
                  <td className="px-4 py-3 text-gray-600">{u.email}</td>
                  <td className="px-4 py-3 text-gray-600">{u.tel}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        u.rol === 'ADMIN'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {u.rol}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{u.pedidos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PESTAÑA 4: AGENTE RAG / ASISTENTE ANALÍTICO (CU10) */}
      {pestana === 'rag' && (
        <div className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-4 bg-purple-50 border-b flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-950 font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-purple-700" />
              <span>Agente Analítico RAG — Librería Rex</span>
            </div>
            <span className="text-xs text-purple-700">
              Conectado a Catálogo, Ventas y Logs de Chat
            </span>
          </div>

          <div className="p-5 h-72 overflow-y-auto space-y-3 bg-gray-50">
            {historialRag.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl text-sm max-w-2xl ${
                  msg.rol === 'rag'
                    ? 'bg-white border text-gray-800 shadow-sm'
                    : 'bg-purple-700 text-white ml-auto'
                }`}
              >
                {msg.texto}
              </div>
            ))}
          </div>

          <form onSubmit={handleConsultarRag} className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              value={consultaRag}
              onChange={(e) => setConsultaRag(e.target.value)}
              placeholder="Ej: ¿Qué productos me sugerís marcar como destacados este mes?"
              className="flex-1 text-sm border rounded-lg px-3 py-2 text-gray-900 bg-white focus:outline-none focus:border-purple-600"
            />
            <button
              type="submit"
              className="bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-800 flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span>Consultar RAG</span>
            </button>
          </form>
        </div>
      )}
    </main>
  );
}