import api from "./api";

export const genreService = {
  getAll: async () => {
    const response = await api.get("/genres");
    return response.data;
  },
};
