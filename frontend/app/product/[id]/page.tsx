import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

async function getProduct(id: string) {
    try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        const res = await fetch(`${apiUrl}/products/${id}`, { cache: 'no-store' });
        if (!res.ok) return null;
        return res.json();
    } catch (error) {
        return null;
    }
}

export default async function ProductDetail({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-bold mb-4">Producto no encontrado 😢</h1>
                <Link href="/" className="text-white hover:underline">
                    Volver a la tienda
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-10">
            {/* Tarjeta Principal Oscura */}
            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl shadow-2xl max-w-4xl w-full flex flex-col md:flex-row gap-8">

                {/* Imagen */}
                <div className="w-full md:w-1/2 flex justify-center items-center bg-white/5 rounded-xl p-8">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-96 object-contain hover:scale-105 transition duration-300 drop-shadow-[0_10px_10px_rgba(255,255,255,0.1)]"
                    />
                </div>

                {/* Info */}
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <Link href="/" className="text-gray-400 hover:text-white mb-4 transition">
                        ← Volver a la tienda
                    </Link>

                    <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
                    <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-8">
                        <span className="text-3xl font-extrabold text-blue-400">
                            ${product.price}
                        </span>
                        <span className="bg-neutral-800 text-gray-300 border border-neutral-700 px-3 py-1 rounded-full text-sm">
                            Stock: {product.stock}
                        </span>
                    </div>

                    <AddToCartButton product={product} />
                </div>
            </div>
        </div>
    );
}