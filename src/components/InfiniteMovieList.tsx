import { useEffect, useRef } from 'react';
import { useInfiniteMovies } from '../hooks/useInfiniteMovies';
import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';
import { EmptyState } from './EmptyState';

interface Props {
  query: string;
  onMovieClick: (id: number) => void;
}

export function InfiniteMovieList({ query, onMovieClick }: Props) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useInfiniteMovies(query);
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

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) observer.observe(currentSentinel);
    
    return () => {
      if (currentSentinel) observer.unobserve(currentSentinel);
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const movies = data?.pages.flatMap((p) => p.results) ?? [];

  if (!isLoading && movies.length === 0) {
    return <EmptyState />;
  }

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {movies.map((movie: any) => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
        {isFetchingNextPage && Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
      </div>
      
      {/* "Strażnik" - element, który wyzwala pobieranie, gdy się do niego dojedzie */}
      <div 
        ref={sentinelRef} 
        style={{ height: '20px', margin: '20px 0', backgroundColor: 'transparent' }} 
      />
    </>
  );
}