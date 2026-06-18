import Plausible from "plausible-tracker";

// RODO: Inicjalizacja Plausible - privacy-first, bez cookies, brak PII (Personally Identifiable Information)
// Zbieramy tylko zanonimizowane statystyki, zgodnie z zasadą minimalizacji danych (art. 5 RODO).
export const plausible = Plausible({
  domain: "localhost",
  trackLocalhost: true, // Wymagane, żeby działało u nas na npm run dev
});

// Śledzenie odsłon podstron (działa bez cookies)
plausible.enableAutoPageviews();

// Funkcja pomocnicza do wysyłania zdarzeń niestandardowych
export const trackCustomEvent = (eventName: string, props?: Record<string, string | number>) => {
  // RODO: Wysyłamy tylko nazwę akcji, bez identyfikowania konkretnego użytkownika
  plausible.trackEvent(eventName, { props });
};