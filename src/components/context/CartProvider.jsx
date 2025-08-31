import { useState } from "react";
import { CartContext } from "./CartContext";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const exists = cart.find((prod) => prod.id === item.id);
    if (exists) {
      const updated = cart.map((prod) =>
        prod.id === item.id ? { ...prod, quantity: prod.quantity + item.quantity } : prod
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...item }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((prod) => prod.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

