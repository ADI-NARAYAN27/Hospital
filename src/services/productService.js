import api from "./api";
import { demoProducts } from "../utils/constants";

const delay = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export const getProducts = async () => {
  try {
    const { data } = await api.get("/products");
    return data?.products ?? data ?? demoProducts;
  } catch (error) {
    await delay();
    return demoProducts;
  }
};

export const getProductById = async (productId) => {
  try {
    const { data } = await api.get(`/products/${productId}`);
    return data?.product ?? data;
  } catch (error) {
    await delay(300);
    return demoProducts.find((product) => product.id === productId) ?? null;
  }
};
