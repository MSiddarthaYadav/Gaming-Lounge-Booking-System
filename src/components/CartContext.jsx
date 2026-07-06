import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const key = user && user.username ? `cart_${user.username}` : "cart_guest";
    return JSON.parse(localStorage.getItem(key)) || [];
  });

  useEffect(() => {
    const handleUserChange = () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const key = user && user.username ? `cart_${user.username}` : "cart_guest";
      setCartItems(JSON.parse(localStorage.getItem(key)) || []);
    };
    window.addEventListener('userChange', handleUserChange);
    return () => window.removeEventListener('userChange', handleUserChange);
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const key = user && user.username ? `cart_${user.username}` : "cart_guest";
    localStorage.setItem(key, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id && i.type === item.type);
      const quantityToAdd = item.quantity || 1;
      
      if (existing) {
        return prev.map((i) =>
          i.id === item.id && i.type === item.type
            ? { ...i, quantity: i.quantity + quantityToAdd }
            : i
        );
      }
      return [...prev, { ...item, quantity: quantityToAdd }];
    });
  };

  const removeFromCart = (id, type) => {
    setCartItems((prev) => prev.filter((i) => !(i.id === id && i.type === type)));
  };

  const updateQuantity = (id, type, quantity) => {
    if (quantity < 1) return;
    setCartItems((prev) => 
      prev.map((i) => 
        (i.id === id && i.type === type) ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);