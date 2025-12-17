"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useEffect } from "react";

export default function SuccessPage() {
    const clearCart = useCartStore((state) => state.clearCart);

    // Cuando carga la página, vaciamos el carrito porque ya pagó
    useEffect(() => {
        clearCart();
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-10">
            <CheckCircle className="w-24 h-24 text-green-500 mb-6 animate-bounce" />
            <h1 className="text-4xl font-bold mb-4">¡Pago Exitoso!</h1>
            <p className="text-gray-400 mb-8 text-center max-w-md">
                Gracias por tu compra. Tus tenis "imaginarios" van en camino 🚀.
            </p>

            <Link href="/" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition">
                Volver a la tienda
            </Link>
        </div>
    );
}