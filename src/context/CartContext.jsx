import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { addToCart, getCart, removeFromCart } from "../services/cartService";
import { STORAGE_KEYS } from "../utils/constants";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hydrateCart = async () => {
      const items = await getCart();
      setCartItems(items);
      setLoading(false);
    };

    hydrateCart();
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    }
  }, [cartItems, loading]);

  const addItem = async (product, quantity = 1) => {
    const normalizedProduct = {
      id: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      quantity
    };

    const updatedCart = await addToCart(normalizedProduct);
    setCartItems(updatedCart);
    toast.success(`${product.name} added to cart`);
  };

  const removeItem = async (productId) => {
    const updatedCart = await removeFromCart(productId);
    setCartItems(updatedCart);
    toast.success("Item removed from cart");
  };

  const updateQuantity = (productId, nextQuantity) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, nextQuantity) } : item
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updatedCart);
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(STORAGE_KEYS.cart);
  };

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + item.quantity * item.price, 0);
  const deliveryFee = cartItems.length ? 2.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        itemCount,
        subtotal,
        deliveryFee,
        total,
        addItem,
        removeItem,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
};
