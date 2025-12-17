import { create } from 'zustand';

// 1. Definimos cómo se ve un producto en el carrito
export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
}

interface CartState {
    cart: Product[]; // Aquí guardamos los productos reales
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
    cart: [], // Empieza vacío

    // Agregar: Si ya existe, por ahora lo duplicamos (luego podemos agrupar por cantidad)
    addToCart: (product) => set((state) => ({
        cart: [...state.cart, product]
    })),

    // Eliminar: Filtra todos menos el que queremos borrar
    removeFromCart: (productId) => set((state) => ({
        cart: state.cart.filter(item => item.id !== productId)
    })),

    // Vaciar carrito
    clearCart: () => set({ cart: [] }),
}));