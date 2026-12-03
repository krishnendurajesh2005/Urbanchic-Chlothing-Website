import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProduct } from '../data/products.js';

const CartContext = createContext(null);
const CART_KEY = 'uc_cart';

export function CartProvider({ children }) {
  // items: [{ id, size, qty }]
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
  });
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = (id, size, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id && x.size === size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: Math.min(10, next[i].qty + qty) };
        return next;
      }
      return [...prev, { id, size, qty }];
    });
    const p = getProduct(id);
    setToast(`${p ? p.name : 'Item'} added to your bag`);
  };

  const updateQty = (id, size, qty) =>
    setItems((prev) =>
      prev.map((x) => (x.id === id && x.size === size ? { ...x, qty: Math.max(1, Math.min(10, qty)) } : x))
    );

  const removeItem = (id, size) =>
    setItems((prev) => prev.filter((x) => !(x.id === id && x.size === size)));

  const clearCart = () => setItems([]);

  const lines = useMemo(
    () => items.map((x) => ({ ...x, product: getProduct(x.id) })).filter((x) => x.product),
    [items]
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);

  return (
    <CartContext.Provider
      value={{ lines, count, subtotal, addToCart, updateQty, removeItem, clearCart, toast }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
