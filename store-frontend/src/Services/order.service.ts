import type { Order } from "../types/types";
import api from "./api";

export const orderService = {
  placeOrder: async (order: Order) => {
    const response = await api.post(
      "orders",
      { ...order },
      { withCredentials: true }
    );

    return response.data;
  },
  getUserOrders: async () => {
    const response = await api.get("/orders", { withCredentials: true });
    return response.data;
  },
  getAllOrders: async () => {
    const response = await api.get("/orders/admin", { withCredentials: true });
    return response.data;
  },
};