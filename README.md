# Zaawansowany Interfejs Użytkownika - Portfolio ZIU

Projekt końcowy przygotowany w ramach laboratoriów na Akademii Tarnowskiej.

**Autor:** Jakub Kurek

## Live Demo
Wersja produkcyjna aplikacji: **https://ziu-six.vercel.app**

## O projekcie
Aplikacja została zaprojektowana jako zintegrowane portfolio prezentujące wyniki pracy z całego semestru. Wykorzystuje architekturę Multi-Page Application (MPA) skonfigurowaną w narzędziu Vite. Dzięki temu rozwiązaniu projekt składa się z trzech niezależnych, odizolowanych środowisk (To-Do List, Biblioteka Filmów, Rick & Morty), które uruchamiane są z poziomu wspólnego, zoptymalizowanego Launchera.

Każda z aplikacji demonstruje inne kluczowe kompetencje z zakresu budowania nowoczesnych interfejsów użytkownika, od zarządzania formularzami i stanem, po integrację z zewnętrznymi API.

## Wykorzystane technologie
* **Framework / Budowanie:** React 19, Vite (konfiguracja MPA)
* **Język:** TypeScript
* **UI & Style:** Material UI (MUI), Emotion, czysty CSS
* **Routing:** Własna implementacja nawigacji oparta na architekturze MPA
* **State Management & Data Fetching:** TanStack Query (React Query)
* **Walidacja formularzy:** React Hook Form, Zod
* **Animacje:** Framer Motion
* **Mockowanie API:** MSW (Mock Service Worker) - środowisko deweloperskie
* **Deployment:** Vercel

## Uruchomienie lokalne
1. Sklonuj repozytorium: `git clone https://github.com/Thunder6053/ZIU`
2. Zainstaluj zależności: `npm install`
3. Skonfiguruj zmienne środowiskowe: utwórz plik `.env` w głównym katalogu i dodaj:
   `VITE_TMDB_API_KEY=twój_klucz_api`
   `VITE_TMDB_BASE_URL=https://api.themoviedb.org/3`
4. Uruchom środowisko deweloperskie: `npm run dev`

---

## Notatka UX (Kryterium premiowane)

### 1. Grupa docelowa i Persona
Projekt, ze względu na swój uniwersalny charakter (narzędzia produktywności i rozrywka), jest skierowany do szerokiego grona odbiorców. Aby lepiej ukierunkować decyzje projektowe, w toku prac posługiwałem się główną personą:
* **Persona ("Zabiegany Młody Dorosły"):** Michał (24 lata), student. Korzysta z urządzeń mobilnych w biegu (komunikacja miejska, przerwy na uczelni). Szuka aplikacji, które działają błyskawicznie, nie wymagają nauki interfejsu i od razu prezentują najważniejsze treści. Frustrują go powolne animacje, brak responsywności oraz niejasne komunikaty o błędach.

To z myślą o krótkim czasie uwagi tej grupy docelowej oraz w oparciu o podejście **Mobile First** projektowane były główne interakcje.

### 2. Uzasadnienie kluczowych wyborów UI/UX (User-Centered Design)
* **Launcher MPA (Ekran Startowy):** Zdecydowałem się na ciemny motyw z wyraźnie odseparowanymi, dużymi przyciskami typu Call-to-Action. Zgodnie z **prawem Hicka**, zminimalizowanie liczby opcji widocznych na ekranie startowym znacznie przyspiesza proces decyzyjny. Użytkownik od razu wie, w jaki moduł kliknąć.
* **Dostępność i standardy WCAG:** Zależało mi, żeby interfejs był przyjazny dla każdego. Skupiłem się na semantycznym HTML-u oraz utrzymaniu odpowiedniego kontrastu (minimum 4,5:1). Wykorzystane komponenty Material UI wspierają nawigację klawiaturą, a wdrożenie atrybutów ARIA przełożyło się na wynik **96/100 w audycie Lighthouse** (moduł Accessibility).
* **Zarządzanie stanem błędów:** Zamiast blokować użytkownika przy ewentualnej awarii zewnętrznego API (np. TMDB), wdrożyłem globalną obsługę błędów sieciowych. Komunikaty są czytelne i nie psują układu całej strony.

### 3. Odniesienie do Heurystyk Nielsena
Podczas implementacji poszczególnych widoków, kierowałem się kluczowymi zasadami użyteczności Jacoba Nielsena:
* **Heurystyka 1 (Pokazuj status systemu):** Zamiast tradycyjnych, statycznych "kręciołków" ładujących, zaimplementowałem tzw. *shimmer effects* (komponenty Skeleton) w modułach pobierających dane (Filmy, Rick & Morty). Użytkownik natychmiast widzi, że dane są w drodze i wie, jakiego układu treści ma się spodziewać. Dodatkowo akcje z To-Do List od razu zwracają wizualny feedback (powiadomienia Toast).
* **Heurystyka 4 (Zachowaj spójność i standardy):** Oparcie interfejsu o bibliotekę Material UI pozwoliło mi na zachowanie znanych i sprawdzonych wzorców projektowych. Użytkownik naturalnie wie, jak zachowa się pole tekstowe czy przycisk, ponieważ spotyka te same rozwiązania w innych nowoczesnych aplikacjach.
* **Heurystyka 9 (Pomóż użytkownikom rozpoznać, zdiagnozować i naprawić błąd):** Moduł To-Do korzysta z walidacji w czasie rzeczywistym (Zod + React Hook Form). Jeśli użytkownik poda nieprawidłowe dane, pola formularza natychmiast podświetlają się na czerwono z konkretnym, zrozumiałym komunikatem, pozwalając na szybką poprawę bez konieczności odświeżania widoku.
