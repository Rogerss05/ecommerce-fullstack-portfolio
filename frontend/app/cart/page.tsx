"use client";

import { useCartStore } from "@/store/cart-store";
import Link from "next/link";
import { Trash2 } from "lucide-react";

export default function CartPage() {
    const cart = useCartStore((state) => state.cart);
    const removeFromCart = useCartStore((state) => state.removeFromCart);

    // Calcular total sumando los precios
    const total = cart.reduce((acc, item) => acc + item.price, 0);

    if (cart.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
                <h1 className="text-3xl font-bold mb-4 text-white">Tu carrito está vacío 🦗</h1>
                <Link href="/" className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
                    Ir a comprar
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-10">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 text-white">Tu Carrito de Compras</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Lista */}
                    <div className="md:col-span-2 space-y-4">
                        {cart.map((item, index) => (
                            // Tarjeta de item: bg-neutral-900 border-neutral-800
                            <div key={`${item.id}-${index}`} className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl shadow flex items-center gap-4">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-white/5 rounded p-2" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-white">{item.name}</h3>
                                    <p className="text-gray-400">${item.price}</p>
                                </div>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-400 hover:bg-red-900/20 p-2 rounded-full transition"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Resumen */}
                    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl shadow h-fit sticky top-24 text-gray-200">
                        <h2 className="text-xl font-bold mb-4 text-white">Resumen</h2>
                        {/* ... subtotales ... */}
                        <div className="border-t border-neutral-800 pt-4 flex justify-between font-bold text-xl mb-6 text-white">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>

                        {/* Botón de Pagar: Azul para diferenciarlo */}
                        <button
                            onClick={async () => {
                                // 1. Llamamos a nuestro backend
                                const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
                                const res = await fetch(`${apiUrl}/payments/create-checkout-session`, {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify(cart), // Le enviamos el carrito
                                });

                                const data = await res.json();

                                // 2. Si nos devuelve una URL, redirigimos al usuario a Stripe
                                if (data.url) {
                                    window.location.href = data.url;
                                } else {
                                    alert("Error al crear la sesión de pago");
                                }
                            }}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-900/20"
                        >
                            Pagar Ahora
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}