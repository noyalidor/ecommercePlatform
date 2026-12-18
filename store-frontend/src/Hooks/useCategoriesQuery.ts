import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../Services/category.service";

export const useCategoriesQuery=()=>{
    return useQuery({
      queryFn: async () => await categoryService.getAll(),
      queryKey: ["categories"],
    });
}