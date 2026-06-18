import { useEffect, useRef } from 'react';
import { useInfiniteMovies, type Character } from '../hooks/useInfiniteMovies';
import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';

export function InfiniteMovieList({ query = '' }: { query?: string }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteMovies(query);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  // Wyciągamy postacie z odpowiedzi Rick & Morty API
  const characters: Character[] = data?.pages.flatMap((p) => p.results) ?? [];

  return (
    <>
      <div className='movie-grid' style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', padding: '20px' }}>
        {characters.map((character) => (
          <MovieCard key={character.id} movie={character} />
        ))}
        {isFetchingNextPage && Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
      </div>
      <div ref={sentinelRef} style={{ height: '10px' }} />
    </>
  );
}