import api from "./api";
import { demoOrders, STORAGE_KEYS } from "../utils/constants";

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

const getStoredOrders = () => {
  const stored = localStorage.getItem(STORAGE_KEYS.orders);
  return stored ? JSON.parse(stored) : demoOrders;
};

export const createOrder = async (payload) => {
  try {
    const { data } = await api.post("/orders", payload);
    return data?.order ?? data;
  } catch (error) {
    await delay();
    const nextOrder = {
      id: `ORD-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toISOString(),
      status: "Preparing",
      ...payload
    };
    const updatedOrders = [nextOrder, ...getStoredOrders()];
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(updatedOrders));
    return nextOrder;
  }
};

export const getOrders = async () => {
  try {
    const { data } = await api.get("/orders");
    return data?.orders ?? data ?? demoOrders;
  } catch (error) {
    await delay(300);
    return getStoredOrders();
  }
};
