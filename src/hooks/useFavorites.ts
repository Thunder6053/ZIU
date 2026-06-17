import { useState, useEffect } from 'react';
import type { Movie } from './useFetchMovies';

export function useFavorites() {
  const [favorites, setFavoritesState] = useState<Movie[]>(() => {
    const saved = localStorage.getItem('movie_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const setFavorites = (action: Movie[] | ((prev: Movie[]) => Movie[])) => {
    setFavoritesState((prev) => {
      const newValue = typeof action === 'function' ? action(prev) : action;
      localStorage.setItem('movie_favorites', JSON.stringify(newValue));
      window.dispatchEvent(new Event('favorites_changed'));
      return newValue;
    });
  };

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('movie_favorites');
      if (saved) {
        setFavoritesState(JSON.parse(saved));
      }
    };
    window.addEventListener('favorites_changed', handleStorageChange);
    return () => window.removeEventListener('favorites_changed', handleStorageChange);
  }, []);

  const isFavorite = (id: number) => favorites.some((m) => m.id === id);

  const toggleFavorite = async (movie: Movie) => {
    const isFav = isFavorite(movie.id);
    
    const message = isFav 
      ? `❌ Usunięto "${movie.title}" z ulubionych` 
      : `❤️ Dodano "${movie.title}" do ulubionych`;
    
    window.dispatchEvent(new CustomEvent('trigger_toast', { detail: message }));

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setFavorites((prev) => 
          isFav
            ? prev.filter((m) => m.id !== movie.id)
            : [...prev, movie]
        );
        resolve();
      }, 50);
    });
  };

  return { favorites, setFavorites, isFavorite, toggleFavorite };
}