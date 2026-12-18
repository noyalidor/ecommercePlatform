import { useQuery } from "@tanstack/react-query";
import { userService } from "../Services/user.service";

export const useUserQuery = () => {
  return useQuery({
    queryFn: async () => await userService.getUser(),
    queryKey: ["user"],
  });
};
