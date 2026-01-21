"use client";
import { useCarrito } from "@/app/context/CarritoContext";

export default function CocaDesechableCoca() {
  const { agregar } = useCarrito();

  const productos = [
    // 🥤 Coca Cola Desechable
    { nombre: "Coca Cola Café 235 ml", precio: 20 },
    { nombre: "Coca Cola Minividrio 235 ml", precio: 16 },
    { nombre: "Coca Cola Lata 355 ml", precio: 20 },
    { nombre: "Coca Cola 250 ml NR", precio: 12 },
    { nombre: "Coca Cola 400 ml NR", precio: 15 },
    { nombre: "Coca Cola 600 ml NR", precio: 20 },
    { nombre: "Coca Cola 1.350 ml NR", precio: 31 },
    { nombre: "Coca Cola 1.750 ml NR", precio: 36 },
    { nombre: "Coca Cola 2.250 ml NR", precio: 41 },
    { nombre: "Coca Cola 2.750 ml NR", precio: 45 },
    { nombre: "Coca Cola 3 lt NR", precio: 43 },

    // ⚪ Coca Cola Light
    { nombre: "Coca Light Lata 355 ml", precio: 20 },
    { nombre: "Coca Light 600 ml NR", precio: 20 },
    { nombre: "Coca Light 1 lt NR", precio: 32 },
    { nombre: "Coca Light 2 lt NR", precio: 41 },

    // 🔴 Coca Cola Sin Azúcar
    { nombre: "Coca Sin Azúcar 300 ml", precio: 12 },
    { nombre: "Coca Sin Azúcar 355 ml", precio: 7 },
    { nombre: "Coca Sin Azúcar Lata 355 ml", precio: 20 },
    { nombre: "Coca Sin Azúcar 600 ml NR", precio: 15 },
    { nombre: "Coca Sin Azúcar 2 lt NR", precio: 29 },
    { nombre: "Coca Sin Azúcar 3 lt NR", precio: 42 },
    { nombre: "Coca Sin Azúcar BU 2.5 lt RET", precio: 32 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">🥤 Coca-Cola – Desechable</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
        {productos.map((p, index) => (
          <div key={index} className="bg-white p-4 rounded shadow text-center">
            <h3 className="font-semibold">{p.nombre}</h3>
            <p className="text-gray-600">${p.precio}</p>
            <button
              onClick={() => agregar({ nombre: p.nombre, precio: p.precio })}
              className="mt-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <a href="/jireh/refrescos/coca/desechable" className="text-blue-600 hover:underline">
          ← Regresar a Coca Desechable
        </a>
      </div>
    </main>
  );
}2