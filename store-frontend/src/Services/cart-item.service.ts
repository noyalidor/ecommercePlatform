
import type { CartItem } from "../types/types";
import api from "./api";

export const cartItemService = {
  getUserCart: async () => {
    const response = await api.get(`/cart`, { withCredentials: true });
    return response.data;
  },
  addToCart: async (item: CartItem) => {
    const response = await api.post("/cart", item, { withCredentials: true });
    return response.data;
  },

  updateCartItem: async (bookId: number, quantity: number) => {
    const response = await api.patch(
      `/cart/book/${bookId}`,
      {
        quantity,
      },
      { withCredentials: true }
    );
    return response.data;
  },

  removeFromCart: async (bookId: number) => {
    const response = await api.delete(`/cart/book/${bookId}`, {
      withCredentials: true,
    });
    return response.data;
  },
  clearCart: async () => {
    const response = await api.delete(`/cart`, {
      withCredentials: true,
    });
    return response.data;
  },
}; 
