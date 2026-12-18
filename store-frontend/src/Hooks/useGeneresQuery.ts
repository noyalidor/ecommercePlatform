import { useQuery } from '@tanstack/react-query';
import { genreService } from '../Services/genre.service';

export const useGeneresQuery = () => {
  return  useQuery({
    queryFn: async () => await genreService.getAll(),
    queryKey: ["genres"],
  });
}
