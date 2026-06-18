import { useInfiniteQuery } from '@tanstack/react-query';
import { tmdbClient } from '../api/tmdbClient';

export function useInfiniteMovies(query = '') {
  const isSearch = query.trim().length > 0;

  return useInfiniteQuery({
    queryKey: ['movies', 'infinite', query],
    queryFn: async ({ pageParam = 1 }) => {
      const endpoint = isSearch ? '/search/movie' : '/movie/popular';
      const params: Record<string, string | number> = { page: pageParam };
      if (isSearch) params.query = query;

      const { data } = await tmdbClient.get(endpoint, { params });
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    enabled: !isSearch || query.trim().length >= 2,
  });
}