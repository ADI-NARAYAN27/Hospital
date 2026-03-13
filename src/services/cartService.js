import api from "./api";
import { STORAGE_KEYS } from "../utils/constants";

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

const getStoredCart = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.cart);
  return stored ? JSON.parse(stored) : [];
};

const writeStoredCart = (cartItems) => {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
  return cartItems;
};

export const getCart = async () => {
  try {
    const { data } = await api.get("/cart");
    return data?.items ?? data ?? [];
  } catch (error) {
    await delay();
    return getStoredCart();
  }
};

export const addToCart = async (item) => {
  try {
    const { data } = await api.post("/cart", item);
    return data?.items ?? data;
  } catch (error) {
    await delay();
    const cartItems = getStoredCart();
    const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      existingItem.quantity += item.quantity ?? 1;
    } else {
      cartItems.push({ ...item, quantity: item.quantity ?? 1 });
    }

    return writeStoredCart([...cartItems]);
  }
};

export const removeFromCart = async (itemId) => {
  try {
    const { data } = await api.delete(`/cart/${itemId}`);
    return data?.items ?? data;
  } catch (error) {
    await delay();
    return writeStoredCart(getStoredCart().filter((item) => item.id !== itemId));
  }
};
