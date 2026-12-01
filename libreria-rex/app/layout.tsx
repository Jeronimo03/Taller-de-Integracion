import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ChatbotWidget from "@/components/ChatbotWidget";
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: "Librería Rex",
  description: "Artículos escolares, universitarios y oficina",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        <AuthProvider>
          <CartProvider>
              <Navbar />
              <div className="flex-1">{children}</div>
              <ChatbotWidget />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}