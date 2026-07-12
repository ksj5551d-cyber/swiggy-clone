"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [cartRestaurant, setCartRestaurant] = useState(null);
  const [showReplaceModal, setShowReplaceModal] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("swiggy_cart");
    const savedRestaurant = localStorage.getItem("swiggy_cart_restaurant");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error parsing cart", e);
      }
    }
    if (savedRestaurant) {
      try {
        setCartRestaurant(JSON.parse(savedRestaurant));
      } catch (e) {
        console.error("Error parsing restaurant", e);
      }
    }
  }, []);

  // Save cart to localStorage when changed
  useEffect(() => {
    localStorage.setItem("swiggy_cart", JSON.stringify(cartItems));
    if (cartRestaurant) {
      localStorage.setItem("swiggy_cart_restaurant", JSON.stringify(cartRestaurant));
    } else {
      localStorage.removeItem("swiggy_cart_restaurant");
    }
  }, [cartItems, cartRestaurant]);

  const addToCart = (item, restaurant) => {
    // If cart is not empty and restaurant is different
    if (cartItems.length > 0 && cartRestaurant && cartRestaurant.id !== restaurant.id) {
      setPendingItem({ item, restaurant });
      setShowReplaceModal(true);
      return;
    }

    if (cartItems.length === 0) {
      setCartRestaurant(restaurant);
    }

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  const handleReplaceCart = () => {
    if (pendingItem) {
      setCartRestaurant(pendingItem.restaurant);
      setCartItems([{ ...pendingItem.item, quantity: 1 }]);
      setPendingItem(null);
      setShowReplaceModal(false);
    }
  };

  const handleCancelReplace = () => {
    setPendingItem(null);
    setShowReplaceModal(false);
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === itemId);
      if (!existingItem) return prevItems;

      let updatedItems;
      if (existingItem.quantity === 1) {
        updatedItems = prevItems.filter((i) => i.id !== itemId);
      } else {
        updatedItems = prevItems.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }

      if (updatedItems.length === 0) {
        setCartRestaurant(null);
      }
      return updatedItems;
    });
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((i) => (i.id === itemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCartRestaurant(null);
  };

  const getItemQuantity = (itemId) => {
    const item = cartItems.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartRestaurant,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        cartTotal,
        totalItemsCount,
        showReplaceModal,
        pendingItem,
        handleReplaceCart,
        handleCancelReplace,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
