interface Props {
  message: string;
  onRetry: () => void;
}

export function ErrorBanner({ message, onRetry }: Props) {
  return (
    <div style={{ padding: '20px', backgroundColor: '#ffeaa7', border: '1px solid #fdcb6e', borderRadius: '8px', color: '#d63031', marginBottom: '20px' }}>
      <h3>Wystąpił błąd!</h3>
      <p>{message}</p>
      <button onClick={onRetry} style={{ padding: '8px 16px', marginTop: '10px', cursor: 'pointer' }}>
        Spróbuj ponownie
      </button>
    </div>
  );
}