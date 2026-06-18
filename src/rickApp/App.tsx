import { useState, useEffect } from 'react';
import { useDebounce } from './hooks/useDebounce';
import { MovieModal } from './components/MovieModal';
import { InfiniteMovieList } from './components/InfiniteMovieList';
import { AnimatePresence, motion } from 'framer-motion';
import { FavoriteList } from './components/FavoriteList';
import { ToastContainer, type Toast } from './components/ToastContainer';
// 1. Import funkcji analitycznej
import { trackCustomEvent } from './analytics';

const pageVariants = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.28, ease: 'easeOut' } },
  exit: { opacity: 0, x: 16, transition: { duration: 0.18, ease: 'easeIn' } },
};

function App() {
  const [searchInput, setSearchInput] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const debouncedQuery = useDebounce(searchInput, 300);

  // 2. RODO (Zdarzenie 2): Śledzimy wyszukiwane hasła.
  // Zbieramy: wpisaną frazę. 
  // Dlaczego: Aby zidentyfikować, jakich treści najczęściej poszukują użytkownicy (minimalizacja danych: brak powiązania z IP).
  useEffect(() => {
    if (debouncedQuery.trim().length > 0) {
      trackCustomEvent('Search', { query: debouncedQuery });
    }
  }, [debouncedQuery]);

  useEffect(() => {
    const handleToastEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const newToast = { id: Date.now(), message: customEvent.detail };
      setToasts((prev) => [...prev, newToast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 3000);
    };
    window.addEventListener('trigger_toast', handleToastEvent);
    return () => window.removeEventListener('trigger_toast', handleToastEvent);
  }, []);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>🛸 Rick & Morty Universe</h1>
        <input 
          type="text" 
          placeholder="Wyszukaj postać..." 
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{ padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc', width: '300px' }}
        />
      </header>

      <FavoriteList />
      <ToastContainer toasts={toasts} />

      <main style={{ overflowX: 'hidden' }}>
        <AnimatePresence mode='wait'>
          <motion.div
            key={debouncedQuery} 
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <InfiniteMovieList 
              query={debouncedQuery} 
              onMovieClick={(id) => {
                // 3. RODO (Zdarzenie 3): Otwarcie szczegółów postaci.
                // Zbieramy: id postaci.
                // Dlaczego: Badamy konwersję kliknięć z widoku głównego w szczegóły, anonimowo.
                trackCustomEvent('View Character Details', { characterId: id });
                setSelectedMovieId(id);
              }} 
            />
          </motion.div>
        </AnimatePresence>
      </main>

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