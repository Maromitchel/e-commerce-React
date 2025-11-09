import { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import React from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      if (existing) {
        toast.success(`${product.name} added to cart`);
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      toast.success(`${product.name} added to cart`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
    toast.warn("Removed one item from cart");
  };

  const clearCart = () => {
    setCart([]);
    ;
  };
   const checkout = () => {
    if(cart.length == 0){
      toast.warn("Your cart is empty")
    }else{
      setCart([])
      toast.success("Check out successful, Thank you for shopping😊")
    }       
    ;
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return React.createElement(
    CartContext.Provider,
    { value: { cart, addToCart, increaseQuantity, decreaseQuantity, clearCart, checkout, total } },
    children
  );
};

export const useCart = () => useContext(CartContext);
