import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { items: Record<string, number>; add: (id: string) => void; setQty: (id: string, q: number) => void; clear: () => void; count: number };
const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const add = (id: string) => setItems((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 }));
  const setQty = (id: string, q: number) =>
    setItems((p) => {
      const n = { ...p };
      if (q <= 0) delete n[id];
      else n[id] = q;
      return n;
    });
  const count = Object.values(items).reduce((a, b) => a + b, 0);
  return <CartContext.Provider value={{ items, add, setQty, clear: () => setItems({}), count }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
