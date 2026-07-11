import { createContext, useState } from 'react';

// This creates the actual context
export const CartContext = createContext();

// This is the provider component that will wrap our app
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    // A temporary alert so we know it worked!
    alert(`${product.title} was added to your cart.`); 
  };

  // Calculate how many items are in the cart
  const cartCount = cart.length;

  return (
    <CartContext.Provider value={{ cart, addToCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};