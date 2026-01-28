import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (produit) => {
    setCart(prev => [...prev, produit]);
  };

  const clearCart = () => setCart([]);
  const totalCommande = cart.reduce((total, p) => total + p.Totalligne, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, totalCommande }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
