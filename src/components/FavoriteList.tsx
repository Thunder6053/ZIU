import { Reorder } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';

export function FavoriteList() {
  const { favorites, setFavorites } = useFavorites();

  // Nie pokazuj sekcji, jeśli nie ma ulubionych
  if (favorites.length === 0) return null;

  return (
    <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f0f2f5', borderRadius: '8px' }}>
      <h2 style={{ fontSize: '1.2rem', marginTop: 0, marginBottom: '15px' }}>
        ⭐ Twoje ulubione filmy <span style={{ fontSize: '0.9rem', fontWeight: 'normal', color: '#666' }}>(przeciągnij, by zmienić kolejność)</span>
      </h2>
      
      {/* Reorder.Group zarządza całą listą. axis="y" oznacza ruch góra-dół */}
      <Reorder.Group 
        axis="y" 
        values={favorites} 
        onReorder={setFavorites}
        style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        {favorites.map((movie) => (
          <Reorder.Item 
            key={movie.id} 
            value={movie}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: 'white', 
              border: '1px solid #ddd', 
              borderRadius: '6px',
              cursor: 'grab', // Kursor rączki
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
            whileDrag={{ scale: 1.02, boxShadow: '0 8px 16px rgba(0,0,0,0.1)', cursor: 'grabbing' }}
          >
            <strong>{movie.title}</strong>
            <span style={{ color: '#666' }}>⭐ {movie.vote_average?.toFixed(1)}</span>
          </Reorder.Item>
        ))}
      </Reorder.Group>
    </div>
  );
}