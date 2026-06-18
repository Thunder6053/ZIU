import { useMovieDetails } from '../hooks/useMovieDetails';

interface Props {
  id: number;
  onClose: () => void;
}

export function MovieModal({ id, onClose }: Props) {
  const { data, isLoading, isError } = useMovieDetails(id);

  return (
    <div 
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }} 
      onClick={onClose}
    >
      <div 
        style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', maxWidth: '600px', width: '90%', maxHeight: '80vh', overflowY: 'auto', position: 'relative' }} 
        onClick={(e) => e.stopPropagation()} // Zapobiega zamknięciu przy kliknięciu w sam modal
      >
        <button 
          onClick={onClose} 
          style={{ position: 'absolute', top: '15px', right: '15px', padding: '5px 10px', cursor: 'pointer', background: '#ff4757', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          X
        </button>
        
        {isLoading && <p>Ładowanie szczegółów...</p>}
        {isError && <p style={{ color: 'red' }}>Nie udało się pobrać szczegółów filmu.</p>}
        
        {data && (
          <div>
            <h2>{data.title}</h2>
            <p><strong>Data premiery:</strong> {data.release_date}</p>
            <p><strong>Średnia ocen:</strong> ⭐ {data.vote_average?.toFixed(1)}</p>
            <p><strong>Czas trwania:</strong> {data.runtime} min</p>
            <div style={{ marginTop: '20px', lineHeight: '1.6' }}>
              <h3>Opis:</h3>
              <p>{data.overview || 'Brak opisu dla tego filmu.'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}