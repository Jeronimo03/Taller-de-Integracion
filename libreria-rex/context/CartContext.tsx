'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Producto } from '@/lib/mockProductos';

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

interface CartContextType {
  items: ItemCarrito[];
  agregarAlCarrito: (producto: Producto) => void;
  actualizarCantidad: (idProducto: number, nuevaCantidad: number) => void;
  eliminarDelCarrito: (idProducto: number) => void;
  vaciarCarrito: () => void;
  cantidadTotal: number;
  montoTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
const [items, setItems] = useState<ItemCarrito[]>([]);

const agregarAlCarrito = (producto: Producto) => {
    setItems((prev) => {
    const existente = prev.find((i) => i.producto.idProducto === producto.idProducto);
    if (existente) {
        // Evita superar el stock disponible
        if (existente.cantidad >= producto.stock) return prev;
        return prev.map((i) =>
        i.producto.idProducto === producto.idProducto
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
    }
    return [...prev, { producto, cantidad: 1 }];
    });
};

const actualizarCantidad = (idProducto: number, nuevaCantidad: number) => {
    if (nuevaCantidad <= 0) {
eliminarDelCarrito(idProducto);
return;
    }
    setItems((prev) =>
prev.map((i) => {
        if (i.producto.idProducto !== idProducto) return i;
        const cantidadValidada = Math.min(nuevaCantidad, i.producto.stock);
        return { ...i, cantidad: cantidadValidada };
})
    );
};

const eliminarDelCarrito = (idProducto: number) => {
    setItems((prev) => prev.filter((i) => i.producto.idProducto !== idProducto));
};

const vaciarCarrito = () => setItems([]);

const cantidadTotal = items.reduce((acc, item) => acc + item.cantidad, 0);
const montoTotal = items.reduce(
    (acc, item) => acc + item.producto.precio * item.cantidad,
    0
);
return (
    <CartContext.Provider
    value={{
        items,
        agregarAlCarrito,
        actualizarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        cantidadTotal,
        montoTotal,
    }}
    >
    {children}
    </CartContext.Provider>
);
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe utilizarse dentro de un CartProvider');
  }
  return context;
}