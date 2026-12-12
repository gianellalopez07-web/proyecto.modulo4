import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mercado-nativo-cart')) || []; }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem('mercado-nativo-cart', JSON.stringify(cart)), [cart]);
  const addToCart = (product) => setCart(current => {
    const found = current.find(item => item.key === product.key);
    if (found) return current.map(item => item.key === product.key ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item);
    return [...current, { ...product, quantity: 1 }];
  });
  const removeFromCart = key => setCart(current => current.filter(item => item.key !== key));
  const updateQuantity = (key, quantity) => setCart(current => current.map(item => item.key === key ? { ...item, quantity: Math.max(1, Math.min(Number(quantity), item.stock)) } : item));
  const clearCart = () => setCart([]);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ cart, addToCart, removeFromCart, updateQuantity, clearCart, count, total }), [cart, count, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
