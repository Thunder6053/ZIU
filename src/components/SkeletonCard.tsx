import './Skeleton.css'; // Dodajemy import naszego nowego pliku CSS

export function SkeletonCard() {
  return (
    <div className='skeleton-card' aria-hidden='true' style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px', backgroundColor: '#fff' }}>
      {/* Miejsce na plakat */}
      <div className='skeleton' style={{ width: '100%', aspectRatio: '2/3', borderRadius: '4px' }} />
      
      {/* Miejsce na tytuł */}
      <div className='skeleton' style={{ height: '20px', width: '80%', margin: '10px 0 5px 0', borderRadius: '4px' }} />
      
      {/* Miejsce na datę i ocenę */}
      <div className='skeleton' style={{ height: '15px', width: '50%', margin: '0 0 10px 0', borderRadius: '4px' }} />
      
      {/* Miejsce na przycisk ulubionych */}
      <div className='skeleton' style={{ height: '35px', width: '100%', borderRadius: '4px' }} />
    </div>
  );
}