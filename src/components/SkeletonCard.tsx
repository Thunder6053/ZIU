export function SkeletonCard() {
  return (
    <div className='skeleton-card' aria-hidden='true' style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '8px' }}>
      <div className='skeleton-img shimmer' style={{ width: '100%', aspectRatio: '2/3', backgroundColor: '#e0e0e0', borderRadius: '4px' }} />
      <div className='skeleton-title shimmer' style={{ height: '20px', width: '80%', backgroundColor: '#e0e0e0', margin: '10px 0 5px 0', borderRadius: '4px' }} />
      <div className='skeleton-meta shimmer' style={{ height: '15px', width: '50%', backgroundColor: '#e0e0e0', margin: '0 0 10px 0', borderRadius: '4px' }} />
      <div style={{ height: '30px', width: '100%', backgroundColor: '#e0e0e0', borderRadius: '4px' }} />
    </div>
  );
}