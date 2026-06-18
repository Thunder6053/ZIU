import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';

// Definicja postaci prosto z Twojego PDF-a z laboratorium
export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  image: string;
}

export function useInfiniteMovies(query = '') {
  return useInfiniteQuery({
    queryKey: ['characters', 'infinite', query],
    queryFn: async ({ pageParam = 1 }) => {
      const params = new URLSearchParams({ page: String(pageParam) });
      if (query) params.set('name', query);
      
      // Publiczne API z instrukcji, nie wymaga klucza
      const { data } = await axios.get(`https://rickandmortyapi.com/api/character?${params}`);
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      // API Ricka ma inną strukturę paginacji (info.next)
      if (lastPage.info.next) {
        const url = new URL(lastPage.info.next);
        return Number(url.searchParams.get('page'));
      }
      return undefined;
    },
  });
}