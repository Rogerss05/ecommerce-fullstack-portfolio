"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cart-store";

export default function Navbar() {
    const cart = useCartStore((state) => state.cart);

    return (
        // Cambiamos bg-white -> bg-neutral-950 y text-gray-700 -> text-white
        <nav className="bg-neutral-950 border-b border-neutral-800 p-4 sticky top-0 z-50">
            <div className="container mx-auto flex justify-between items-center">

                <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                    Shoppy<span className="text-blue-500">Dev</span>
                </Link>

                <Link href="/cart" className="relative group">
                    {/* Icono blanco */}
                    <ShoppingCart className="w-8 h-8 text-gray-300 group-hover:text-white transition" />

                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                            {cart.length}
                        </span>
                    )}
                </Link>

            </div>
        </nav>
    );
}