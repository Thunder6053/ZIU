import { useState, useCallback } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import type { Movie } from '../hooks/useFetchMovies';
import './MovieCard.css';

const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

interface Props { 
  movie: Movie; 
  onClick: (id: number) => void; 
}

export function MovieCard({ movie, onClick }: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [optimisticFav, setOptimisticFav] = useState<boolean | null>(null);

  // Stan wyświetlany: optimistic (jeśli ustawiony) ?? rzeczywisty
  const displayedFav = optimisticFav ?? isFavorite(movie.id);

  const handleToggle = useCallback(async () => {
    // 1. Natychmiast zaktualizuj UI
    setOptimisticFav(!displayedFav);
    try {
      // 2. Wykonaj faktyczną operację
      await toggleFavorite(movie);
      // 3. Wyczyść stan optimistic
      setOptimisticFav(null);
    } catch {
      // 4. Rollback przy błędzie
      setOptimisticFav(null);
    }
  }, [displayedFav, toggleFavorite, movie]);

  return (
    <div 
      className='movie-card card' 
      onClick={() => onClick(movie.id)}
      tabIndex={0}
      style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', cursor: 'pointer', backgroundColor: '#fff' }}
    >
      <img
        src={movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=Brak+plakatu'}
        alt={movie.title}
        style={{ width: '100%', borderRadius: '4px', aspectRatio: '2/3', objectFit: 'cover' }}
      />
      <h3 style={{ fontSize: '1.1rem', margin: '10px 0 5px 0' }}>{movie.title}</h3>
      <p style={{ color: '#666', margin: '0 0 10px 0' }}>
        {movie.release_date?.slice(0, 4)} • ⭐ {movie.vote_average?.toFixed(1)}
      </p>
      <button
        onClick={(e) => {
          e.stopPropagation(); // Zatrzymuje kliknięcie, by nie otwierać modala
          handleToggle();
        }}
        aria-label={displayedFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}
        style={{
          width: '100%', padding: '8px', cursor: 'pointer', border: 'none', borderRadius: '4px',
          backgroundColor: displayedFav ? '#ff4757' : '#f1f2f6',
          color: displayedFav ? 'white' : 'black'
        }}
      >
        {displayedFav ? '♥ W ulubionych' : '♡ Dodaj do ulubionych'}
      </button>
    </div>
  );
}