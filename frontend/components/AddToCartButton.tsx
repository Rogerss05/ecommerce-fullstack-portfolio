"use client";

import { useCartStore, Product } from "@/store/cart-store";
import { toast } from "sonner";

interface Props {
    product: Product; // Recibimos el producto actual
}

export default function AddToCartButton({ product }: Props) {
    const addToCart = useCartStore((state) => state.addToCart);

    return (
        <button
            onClick={() => {
                addToCart(product);
                toast.success("¡Producto agregado al carrito! ");
            }}

            className="w-full bg-white text-black py-4 rounded-xl text-xl font-bold hover:bg-gray-200 hover:scale-[1.02] active:scale-95 transition shadow-[0_0_20px_rgba(255,255,255,0.1)] flex justify-center items-center gap-2"
        >
            ¡Lo quiero!
        </button>
    );
}