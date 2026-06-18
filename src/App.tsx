export default function App() {
  return (
    <>
      {/* Wstrzykujemy globalne style, żeby bezwzględnie ubić suwak i dodać animacje */}
      <style>
        {`
          body, html {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden; /* To na 100% blokuje skrolowanie okna */
            background-color: #0f172a; 
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          }
          
          .btn {
            padding: 16px 32px;
            color: white;
            text-decoration: none;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .btn:hover {
            transform: translateY(-4px); /* Lekkie uniesienie do góry */
            box-shadow: 0 12px 25px rgba(0, 0, 0, 0.4); /* Powiększenie cienia */
            filter: brightness(1.1); /* Delikatne rozjaśnienie */
          }
          
          .btn-todo { background: linear-gradient(135deg, #2563eb, #1d4ed8); }
          .btn-movies { background: linear-gradient(135deg, #ef4444, #b91c1c); }
          .btn-rick { background: linear-gradient(135deg, #06b6d4, #0891b2); }
        `}
      </style>
      
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh', 
        background: 'radial-gradient(circle at top, #1e293b 0%, #0f172a 100%)', 
        color: '#f8fafc',
      }}>
        <div style={{ textAlign: 'center', maxWidth: '800px', padding: '0 20px' }}>
          <h1 style={{ 
            fontSize: '3.2rem', 
            marginBottom: '15px', 
            letterSpacing: '-1px', 
            textShadow: '0 2px 10px rgba(0,0,0,0.3)' 
          }}>
            Laboratoria - Projekty Końcowe
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#94a3b8', 
            marginBottom: '50px', 
            fontWeight: '300' 
          }}>
            Wybierz aplikację, aby uruchomić ją na pełnym ekranie w odizolowanym środowisku
          </p>
          
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/todo.html" className="btn btn-todo">
              📝 To-Do List
            </a>
            <a href="/movies.html" className="btn btn-movies">
              🍿 Biblioteka Filmów
            </a>
            <a href="/rick.html" className="btn btn-rick">
              🛸 Rick & Morty
            </a>
          </div>
        </div>
      </div>
    </>
  );
}