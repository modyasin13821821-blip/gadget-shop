"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "@/types";

interface CartState {
  lines: CartLine[];
}

type CartAction =
  | { type: "ADD"; product: Product; quantity?: number }
  | { type: "REMOVE"; productId: string }
  | { type: "SET_QTY"; productId: string; quantity: number }
  | { type: "CLEAR" }
  | { type: "HYDRATE"; lines: CartLine[] };

const STORAGE_KEY = "gadget-shop-cart";

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE":
      return { lines: action.lines };

    case "ADD": {
      const qty = action.quantity ?? 1;
      const existing = state.lines.find((l) => l.product.id === action.product.id);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.product.id === action.product.id
              ? { ...l, quantity: l.quantity + qty }
              : l
          ),
        };
      }
      return { lines: [...state.lines, { product: action.product, quantity: qty }] };
    }

    case "REMOVE":
      return {
        lines: state.lines.filter((l) => l.product.id !== action.productId),
      };

    case "SET_QTY": {
      if (action.quantity <= 0) {
        return {
          lines: state.lines.filter((l) => l.product.id !== action.productId),
        };
      }
      return {
        lines: state.lines.map((l) =>
          l.product.id === action.productId
            ? { ...l, quantity: action.quantity }
            : l
        ),
      };
    }

    case "CLEAR":
      return { lines: [] };

    default:
      return state;
  }
}

interface CartContextValue {
  lines: CartLine[];
  totalItems: number;
  subtotal: number;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { lines: [] });

  // بازیابی از localStorage در اولین بارگذاری
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const lines = JSON.parse(raw) as CartLine[];
        if (Array.isArray(lines)) dispatch({ type: "HYDRATE", lines });
      }
    } catch {
      // نادیده گرفتن خطای localStorage
    }
  }, []);

  // ذخیره در localStorage هنگام تغییر
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
    } catch {
      // نادیده گرفتن
    }
  }, [state.lines]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.lines.reduce((sum, l) => sum + l.quantity, 0);
    const subtotal = state.lines.reduce(
      (sum, l) => sum + l.product.price * l.quantity,
      0
    );
    return {
      lines: state.lines,
      totalItems,
      subtotal,
      addItem: (product, quantity) => dispatch({ type: "ADD", product, quantity }),
      removeItem: (productId) => dispatch({ type: "REMOVE", productId }),
      setQuantity: (productId, quantity) =>
        dispatch({ type: "SET_QTY", productId, quantity }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart باید درون CartProvider استفاده شود");
  }
  return ctx;
}
