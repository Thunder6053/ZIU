import { useState } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { MovieModal } from './components/MovieModal';
import { InfiniteMovieList } from './components/InfiniteMovieList';

function App() {
  const [searchInput, setSearchInput] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);

  const debouncedQuery = useDebounce(searchInput, 300);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>🍿 Movie Browser</h1>
        <input 
          type="text" 
          placeholder="Wyszukaj film..." 
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', width: '300px' }}
        />
      </header>

      {/* Używamy nowej listy bonusowej zamiast starej paginacji */}
      <InfiniteMovieList 
        query={debouncedQuery} 
        onMovieClick={(id) => setSelectedMovieId(id)} 
      />

      {/* Modal zostaje bez zmian */}
      {selectedMovieId !== null && (
        <MovieModal 
          id={selectedMovieId} 
          onClose={() => setSelectedMovieId(null)} 
        />
      )}
    </div>
  );
}

export default App;