# Scenariusz wydarzenia (Operator)

Jedna strona na dzień losowania. Aplikacja: GitHub Pages albo plik `dist/index.html` (tryby dostawy opisuje README).

## Przed wydarzeniem (w domu)

1. Otwórz aplikację i ustaw hasło (min. 8 znaków). **Zapisz je poza aplikacją** — bez hasła danych nie da się odzyskać.
2. W strefie admina (otwiera się sama po ustawieniu hasła) wpisz:
   - uczestników: od 7 do 12 osób, imiona w kolejności kręgu przy ognisku,
   - zwierzęta: przydziel ręcznie albo przyciskiem „Wylosuj zwierzęta" (każdy ma inne),
   - pary (zakaz w obie strony), zeszłoroczne przydziały „kto komu kupował" i zakazy ręczne,
   - walutę, zakres kwoty oraz — świadomie — ewentualny „Podgląd admina".
3. Kliknij „Zapisz konfigurację". Czerwona lista „Do poprawy przed startem" musi zniknąć — sprzeczne zakazy blokują start.
4. Pobierz kopię zapasową (strefa admina → „Pobierz kopię", wpisz hasło) i trzymaj plik poza laptopem wydarzenia.
5. Możesz zablokować aplikację (kłódka) — konfiguracja czeka zaszyfrowana.

## W dniu wydarzenia

1. Podłącz laptop do telewizora/projektora, otwórz aplikację na pełnym ekranie.
2. Odblokuj hasłem. Dźwięk (pozytywka i ognisko) ruszy sam; głośność ustaw pod salę, wyciszenie: ikona głośnika albo klawisz `M`.
3. **Budżet:** przeczytaj na głos: „Ustalcie wspólnie kwotę na jeden prezent". Po ustaleniu wpisz kwotę i kliknij „Zatwierdź budżet", potem „Rozpocznij losowanie". Kwota pojawi się na drewnianej tablicy.
4. **Losowanie** (po kolei, bez pośpiechu):
   - Wskaż zwierzątko osoby, która losuje (klik, strzałki albo „Następne w kręgu"), naciśnij „Losuje: …".
   - Gdy zwierzątko wyciągnie kopertę, powiedz: „Teraz losuje {imię}. Reszta odwraca wzrok." i podaj laptop/mysz osobie losującej.
   - Osoba klika „Jestem gotowy/a" i **przytrzymuje** przycisk, żeby zobaczyć, komu kupuje prezent. Po puszczeniu wynik znika.
   - Osoba klika „Zamknij". Dopiero wtedy wołaj kolejną osobę. „Gotowe! Wynik zostaje tajemnicą."
5. Gdy wszyscy wylosują, zapalą się światełka. Kliknij „Zakończ" i zablokuj aplikację.

Zasady, o których warto przypomnieć rodzinie: nikt nie zagląda podczas cudzego losowania; wynik widać tylko przy przytrzymaniu; nie da się podejrzeć ponownie (chyba że Operator włączył podgląd admina).

## Gdy coś pójdzie nie tak

| Sytuacja | Co zrobić |
|---|---|
| Odświeżenie strony / zamknięta karta w trakcie | Odblokuj hasłem — postęp jest zachowany, a przerwane ujawnienie jest już zakończone i nie da się go ponownie otworzyć. |
| Pomyłka: losowała zła osoba | Strefa admina (zębatka + hasło) → „Cofnij ostatnie losowanie" (hasło + potwierdzenie). Działa tylko dla ostatniego przydziału; z `DONE` wraca do `DRAWING`. |
| Zapomniane hasło | Danych nie odzyskasz. Na ekranie `LOCKED`: „Reset całości" po wpisaniu `RESET` i zaczynacie od nowa — albo zaimportuj kopię ze znanym hasłem. |
| Laptop padł / inny komputer | Na sprawnym urządzeniu: ustaw dowolne hasło, strefa admina → „Importuj kopię" (plik + hasło kopii + potwierdzenie). |
| Brak internetu | Aplikacja działa w pełni offline (plik `dist/index.html`). |
| Ekran za mały/za duży | Aplikacja skaluje się do 16:9 (1280×720 – 3840×2160). Pomoc: przycisk `?`. |
