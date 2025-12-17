import Link from "next/link";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

// Esta función pide los datos al Backend
async function getProducts() {

  const res = await fetch('http://localhost:3000/products', {
    cache: 'no-store' // Esto hace que siempre traiga datos frescos, no guarde caché
  });

  if (!res.ok) {
    throw new Error('Fallo al traer los productos');
  }

  return res.json();
}


export default async function Home() {
  const products: Product[] = await getProducts();

  return (
    // Quitamos bg-gray-100 porque ya lo pusimos en el body global
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-white">
        Mi Tienda Mamalona 🚀
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link href={`/product/${product.id}`} key={product.id}>
            {/* Tarjeta Oscura: bg-neutral-900 y borde sutil */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl shadow-lg hover:shadow-blue-900/20 hover:border-blue-500/50 transition cursor-pointer h-full group">

              {/* Contenedor de imagen con fondo blanco suave para que se vea bien el producto */}
              <div className="w-full h-64 relative mb-4 bg-white/5 rounded-lg p-4 group-hover:bg-white/10 transition">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-screen" // Truco: mix-blend ayuda si la img tiene fondo blanco
                />
              </div>

              <h2 className="text-xl font-bold text-gray-100">{product.name}</h2>
              <p className="text-gray-400 mt-2 line-clamp-2">{product.description}</p>

              <div className="mt-4 flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-400">${product.price}</span>
                {/* Botón visual (no funcional aquí, solo decorativo) */}
                <span className="bg-white text-black px-4 py-2 rounded font-bold text-sm group-hover:bg-blue-500 group-hover:text-white transition">
                  Ver más
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}