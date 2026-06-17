import { useState, useEffect } from 'react';
import type { Movie } from './useFetchMovies';
// 1. Importujemy naszą funkcję analityczną
import { trackCustomEvent } from '../analytics';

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

    // 2. RODO (Zdarzenie 1): Śledzimy akcję ulubionych. 
    // Zbieramy: tytuł filmu i rodzaj akcji (add/remove).
    // Dlaczego: Pozwala to ocenić, które filmy generują największe zaangażowanie, bez identyfikacji użytkownika.
    trackCustomEvent(isFav ? 'Remove from Favorites' : 'Add to Favorites', { movieTitle: movie.title });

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