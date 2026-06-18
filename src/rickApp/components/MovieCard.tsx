import type { Character } from '../hooks/useInfiniteMovies';

interface Props {
  movie: Character;
}

export function MovieCard({ movie }: Props) {
  return (
    <div 
      className='movie-card card' 
      style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', backgroundColor: '#fff', textAlign: 'center' }}
    >
      <img
        src={movie.image}
        alt={movie.name}
        style={{ width: '100%', borderRadius: '4px', aspectRatio: '1/1', objectFit: 'cover' }}
      />
      <h3 style={{ fontSize: '1.1rem', margin: '10px 0 5px 0', color: '#00b5cc' }}>
        {movie.name}
      </h3>
      <p style={{ color: '#666', margin: '0' }}>
        {movie.species} • {movie.status}
      </p>
    </div>
  );
}