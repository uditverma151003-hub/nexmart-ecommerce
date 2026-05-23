import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/lib/mock/products";

export interface CartItem {
  id: string; // unique ID for cart item, usually product ID + variants
  product: Product;
  quantity: number;
  selectedVariants: Record<string, string>;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (newItem) => {
        const items = get().items;
        const existingItemIndex = items.findIndex((item) => item.id === newItem.id);

        if (existingItemIndex >= 0) {
          const newItems = [...items];
          newItems[existingItemIndex].quantity += newItem.quantity;
          set({ items: newItems });
        } else {
          set({ items: [...items, newItem] });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      getCartTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "nexmart-cart",
    }
  )
);
