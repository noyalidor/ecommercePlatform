import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export const useCloudinaryUpload = () => {
  return useMutation({
    mutationFn: async ( file:File ) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "urlb8zpp");

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/dc6ubx12n/image/upload`,
        formData
      );
      return res.data;
    },
  });
};
