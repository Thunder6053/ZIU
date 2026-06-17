import { http, HttpResponse, delay } from 'msw';

const TMDB_BASE = 'https://api.themoviedb.org/3';

export const handlers = [
  // Mock listy popularnych filmów
  http.get(`${TMDB_BASE}/movie/popular`, async ({ request }) => {
    await delay(800); // symuluj opóźnienie sieci dla realizmu
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? 1);

    return HttpResponse.json({
      page,
      total_pages: 10,
      results: Array.from({ length: 20 }, (_, i) => ({
        id: page * 100 + i,
        title: `Film testowy ${page}-${i + 1}`,
        overview: 'Opis testowego filmu.',
        poster_path: null,
        release_date: '2024-01-01',
        vote_average: 7.5,
        genre_ids: [28, 12],
      })),
    });
  }),

  // Dodajemy też mock wyszukiwania, żeby nie rzucało błędem przy wpisywaniu tekstu!
  http.get(`${TMDB_BASE}/search/movie`, async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const query = url.searchParams.get('query') || '';

    return HttpResponse.json({
      page: 1,
      total_pages: 1,
      results: [
        {
          id: 999,
          title: `Zmockowany wynik dla: ${query}`,
          overview: 'Oto wynik wyszukiwania z Mock Service Workera.',
          poster_path: null,
          release_date: '2024-02-02',
          vote_average: 8.0,
          genre_ids: [28],
        }
      ]
    });
  })
];