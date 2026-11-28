# PHASE-1 — Silnik losowania

**Rozmiar:** M. **Zależy od:** 0. **Specyfikacja:** `docs/specs/ENGINE-SPEC.md`.
**Cel:** w pełni przetestowany silnik w czystej TypeScript. Po tej fazie logika losowania jest gotowa i niezależna od UI.

## 1. Zakres

| W zakresie | Poza zakresem |
|---|---|
| Model, zakazy (pary, zeszły rok, ręczne) | Zapis w `localStorage` (faza 2) |
| Walidacja rozwiązywalności | Interfejs |
| Losowanie dla jednej osoby | Szyfrowanie |
| Walidacja wspólnie ustalonego budżetu | |
| Cofnięcie ostatniego przydziału | |
| RNG (produkcyjny i testowy) | |

## 2. Zadania

- [x] Typy: `Participant`, `Rule`, `Draw`, `EventState` (tylko dane, bez React)
- [x] `forbiddenFromPairs` (dwa zakazy na parę), `forbiddenFromLastYear` (jednostronnie)
- [x] `buildGraph`, `hasPerfectMatching` (algorytm Kuhna)
- [x] `validateSetup` z listą problemów (identyfikatory osób do strefy admina)
- [x] `validCandidates`, `drawFor` (równomiernie spośród poprawnych, idempotentne)
- [x] `validateBudget`: liczba całkowita w skonfigurowanym zakresie, bez przeliczania i zaokrąglania
- [x] `undoLastDraw`: usuwa ostatni przydział, zwalnia odbiorcę i umożliwia ponowne losowanie
- [x] RNG: wersja `crypto.getRandomValues` z odrzucaniem oraz wersja ziarnista do testów
- [x] Walidacja danych wejściowych: 7–12 uczestników w wydarzeniu, duplikaty zwierząt, zakaz "do siebie", pusta lista

## 3. Testy

| Rodzaj | Zakres |
|---|---|
| Jednostkowe | Wszystkie przypadki z `ENGINE-SPEC` §6 |
| Porównawcze | n ≤ 7, zgodność z przeszukiwaniem siłowym |
| Symulacyjne | Tysiące przebiegów z losowymi rozwiązywalnymi regułami, 0 ślepych uliczek |
| Budżet | Wartości graniczne, puste i niecałkowite dane; brak zmiany poprawnej kwoty |
| Idempotencja | Powtórne `drawFor` zwraca ten sam wynik |
| Cofnięcie | Wyłącznie ostatni przydział; zwolnienie odbiorcy i poprawne ponowne losowanie |
| Liczba uczestników | Wydarzenie: 7–12; 2 i 3 osoby wyłącznie w defensywnych testach algorytmów |

## 4. Kryteria akceptacji
- [x] Brak ślepych uliczek i złamanych zakazów w symulacjach
- [x] Silnik nie importuje Reacta ani DOM
- [x] Pokrycie testami kluczowych funkcji, CI zielone

## 5. Ryzyka
| Ryzyko | Postępowanie |
|---|---|
| Błąd w algorytmie skojarzeń | Testy porównawcze z siłowym przeszukiwaniem |
| Niejednostajność rozkładu | Opisana w specyfikacji jako świadoma decyzja |