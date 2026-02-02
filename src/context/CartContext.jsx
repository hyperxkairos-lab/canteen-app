// src/context/CartContext.jsx
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Add item to cart
  const addToCart = (product) => {
    setCart((prev) => {
      // Since your products don't have IDs, use dish name as identifier
      const existingItem = prev.find((item) => item.dish === product.dish);

      if (existingItem) {
        return prev.map((item) =>
          item.dish === product.dish
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prev,
          {
            dish: product.dish,
            price: product.price,
            quantity: 1,
            image: product.image,
          },
        ];
      }
    });
  };

  // Remove item from cart (decrease quantity or remove)
  const removeFromCart = (dishName) => {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.dish === dishName);

      if (existingItem && existingItem.quantity > 1) {
        return prev.map((item) =>
          item.dish === dishName
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prev.filter((item) => item.dish !== dishName);
      }
    });
  };

  // Remove item completely
  const removeItemCompletely = (dishName) => {
    setCart((prev) => prev.filter((item) => item.dish !== dishName));
  };

  // Get total items
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Get total price
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      // Extract number from price string like "₹ 20" or "Rs 20"
      const priceStr = item.price.toString();
      const priceNum = parseFloat(priceStr.replace(/[^0-9.-]+/g, ""));
      return total + priceNum * item.quantity;
    }, 0);
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        removeItemCompletely,
        getTotalItems,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
