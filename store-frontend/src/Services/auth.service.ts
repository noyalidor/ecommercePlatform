import api from "./api";

export const authService = {
  signIn: async (email: string, password: string) => {
    const response = await api.post("auth/login", { email, password });
    if (!response.status) {
      const errorData = await response.data;
      throw new Error(errorData.message || "Sign in failed");
    }

    return response.data;
  },
};
