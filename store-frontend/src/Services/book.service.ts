import type { Book } from "../types/types";
import api from "./api";

export const bookService = {
  getAll: async () => {
    const response = await api.get("/books");
    return response.data;
  },
  getBooksByCategory: async (categoryId: number) => {
    const response = await api.get(`/categories/${categoryId}/books`);
    return response.data;
  },

  getBookById: async (id: number) => {
    const response = await api.get(`/books/${id}`);
    return response.data;
  },
  addNewBook: async (book: Book) => {
    const response = await api.post(
      "/books",
      { ...book },
      { withCredentials: true }
    );

    return response.data;
  },

  updateBook: async (book: Book) => {
    const response = await api.patch(
      `/books/${book.id}`,
      { ...book },
      { withCredentials: true }
    );

    return response.data;
  },
  deleteBook: async (id: number) => {
    const response = await api.delete(`/books/${id}`, {
      withCredentials: true,
    });
    return response.data;
  },
};
