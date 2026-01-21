'use client';
import { useCarrito } from '@/app/context/CarritoContext';

export default function SaboresDesechable() {
  const { agregar } = useCarrito();

  const productos = [
    // Sabores normales
    { nombre: 'Sabores minilata 235ml', precio: 8 },
    { nombre: 'Sabores 355ml PET', precio: 7 },
    { nombre: 'Sabores 355ml lata', precio: 19 },
    { nombre: 'Fizz 600ml', precio: 19 },
    { nombre: 'Sabores 600ml', precio: 19 },
    { nombre: 'Sabores 1.35L', precio: 28 },
    { nombre: 'Sabores 3L', precio: 39 },

    // Presentaciones 2 litros
    { nombre: 'Sabores Mundet 2L', precio: 25 },
    { nombre: 'Ameyal Fresa-Kiwi 2L', precio: 25 },
    { nombre: 'Fresca SA 2L', precio: 25 },
    { nombre: 'Fizz 2L', precio: 25 },
    { nombre: 'Yoli 2L', precio: 29 },
    { nombre: 'Sprite 2L', precio: 29 },
    { nombre: 'Fresca/Fusion 2L', precio: 29 },
    { nombre: 'Senzao 2L', precio: 29 },
    { nombre: 'Sidral 2L', precio: 29 },

    // Delaware
    { nombre: 'Delaware 250ml', precio: 10 },
    { nombre: 'Delaware 600ml', precio: 19 },
    { nombre: 'Delaware 2L', precio: 25 },
  ];

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6 text-center">
        🥤 Sabores Desechables
      </h1>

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
        <a
          href="/jireh/refrescos/coca/desechable"
          className="text-blue-600 hover:underline"
        >
          ← Regresar a Coca Desechable
        </a>
      </div>
    </main>
  );
}
