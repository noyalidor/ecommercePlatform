import { useQuery } from '@tanstack/react-query';
import { bookService } from '../Services/book.service';


export const useBooksQuery = () => {
  return useQuery({
           queryFn: async () => await bookService.getAll(),
           queryKey: ["books"],
         });
}

