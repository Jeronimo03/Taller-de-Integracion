export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  esDestacado: boolean;
}

export const MOCK_PRODUCTOS: Producto[] = [
  {
    idProducto: 1,
    nombre: 'Cuaderno Universitario A4 80 Hojas',
    descripcion: 'Tapa dura con espiral metálico. Disponible en rayado o cuadriculado.',
    precio: 4500,
    stock: 2,
    esDestacado: true,
  },
  {
    idProducto: 2,
    nombre: 'Resma Papel A4 Autor 75g (500 hojas)',
    descripcion: 'Papel alcalino multifunción ideal para impresiones y apuntes.',
    precio: 8900,
    stock: 67,
    esDestacado: true,
  },
  {
    idProducto: 3,
    nombre: 'Set de Resaltadores Pastel x6',
    descripcion: 'Punta biselada de trazo suave, colores surtidos.',
    precio: 3800,
    stock: 15,
    esDestacado: false,
  },
  {
    idProducto: 4,
    nombre: 'Carpeta N°3 Escolar Fibra Negra',
    descripcion: '3 anillos metálicos reforzados, incluye repuesto de 48 hojas.',
    precio: 5200,
    stock: 18,
    esDestacado: false,
  },
  {
    idProducto: 5,
    nombre: 'Calculadora Científica 240 Funciones',
    descripcion: 'Pantalla de 2 líneas, ideal para nivel secundario y universitario.',
    precio: 14500,
    stock: 8,
    esDestacado: true,
  },
  {
    idProducto: 6,
    nombre: 'Bolígrafo Retráctil Trazo Fino (Caja x12)',
    descripcion: 'Tinta azul de secado rápido y grip ergonómico.',
    precio: 6100,
    stock: 0,
    esDestacado: false,
  },
];