'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function ChatbotWidget() {
  const [abierto, setAbierto] = useState(false);
  const [mensaje, setMensaje] = useState('');

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {abierto ? (
        <div className="w-80 bg-white border rounded-xl shadow-xl overflow-hidden flex flex-col">
          <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
            <span className="font-semibold text-sm">Asistente Librería Rex</span>
            <button onClick={() => setAbierto(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 h-64 overflow-y-auto text-sm space-y-2 bg-gray-50">
            <div className="bg-blue-100 text-blue-900 p-2.5 rounded-lg">
              ¡Hola! Bienvenid@ a Librería Rex. ¿En qué puedo ayudarte?
              <ul className="mt-2 space-y-1 text-xs font-medium">
                <li>• 1. Horarios y Ubicación</li>
                <li>• 2. Buscar Producto / Stock</li>
                <li>• 3. ¿Cómo realizar un pedido?</li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMensaje('');
            }}
            className="p-2 border-t flex gap-2 bg-white"
          >
            <input
              type="text"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribe tu consulta..."
              className="flex-1 text-sm text-gray-900 bg-white placeholder:text-gray-400 border rounded-md px-2.5 py-1.5 focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setAbierto(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">¿Necesitás ayuda?</span>
        </button>
      )}
    </div>
  );
}