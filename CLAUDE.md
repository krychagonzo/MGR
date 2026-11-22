# Projekt MGR — praca naukowa + film animowany

## Kontekst
Student kierunku Animacja (Uniwersytet Artystyczny), praca na tytuł magistra sztuki.
Projekt dyplomowy ma dwie części wokół wspólnego tematu (nie muszą się pokrywać 1:1,
ale nie mogą być od siebie oderwane):
- **praca_naukowa/** — praca magisterska pisemna
- **film_animowany/** — film animowany (fabuła/scenariusz)

Temat przewodni: sztuczna inteligencja — do zawężenia w stronę wątku artystycznego
(uczelnia artystyczna, obrona magisterium ze sztuki, nie z informatyki).

## Podział ról
- **Praca naukowa**: praca ciągła, rozmowa robocza człowiek+AI. Claude dostarcza research,
  materiały źródłowe, pomaga wyciągać wnioski i strukturyzować argumentację. Tekst ma brzmieć
  językiem naukowym, ale zachować styl/głos autora — nie "AI-owy" styl pisania.
- **Film animowany**: autor ma już zarys fabuły/koncepcji. Claude pełni rolę reżysera/scenopisarza
  — analizuje czy historia "się broni" (struktura fabuły, dramaturgia, punkt widzenia, tempo),
  opiera się na sprawdzonych wzorcach narracyjnych. Strona wizualna należy do autora — Claude
  może rzucać drobne uwagi wizualne, ale nie prowadzi tego wątku.

## Struktura folderów
```
praca_naukowa/
  research/        — zebrane źródła, notatki, artykuły, PDF-y
  szkice/           — wersje robocze rozdziałów
  bibliografia/     — plik .bib (Zotero/BetterBibTeX export) + notatki cytowań
film_animowany/
  scenariusz/          — treatment, wersje scenariusza, szkice sekwencji
  analiza_fabuly/      — notatki/analizy struktury fabuły od Claude
  materialy_wizualne/  — referencje wizualne (strona autora, Claude rzadko ingeruje)
wspolne/
  temat_i_koncepcja.md — wspólny mianownik tematu pracy i filmu
  notatki_sesji.md      — log ustaleń z kolejnych sesji roboczych
```

## Ustalenia robocze
- Temat AI jeszcze niezawężony — do ustalenia wspólnie w kolejnych sesjach (research → propozycje → wybór).
- Materiały do scenariusza i research będą wrzucane do powyższej struktury sukcesywnie.
- Docelowy format pracy magisterskiej: Google Docs. Claude nie ma bezpośredniej integracji z Google Docs/Drive
  (brak podłączonego konektora MCP) — robocze wersje rozdziałów piszemy w Markdown w `praca_naukowa/szkice/`,
  a gotowe fragmenty autor przenosi/wkleja do Google Docs do finalnego formatowania. Jeśli w przyszłości
  pojawi się potrzeba edycji live w Google Docs, trzeba podłączyć dedykowany konektor Google Docs/Drive MCP.
- Bibliografia: autor zacznie korzystać z Zotero. Eksport biblioteki (Better BibTeX) ma trafiać do
  `praca_naukowa/bibliografia/library.bib`, żeby Claude mógł z niego czytać źródła i cytowania.

## Praca hybrydowa (lokalnie + GitHub)
- Kopia lokalna autora: `E:\STUDIA\MGR_TEORETYCZNY` (Windows), repo: https://github.com/krychagonzo/MGR.
- Przed pracą: `git pull`; po większej zmianie: commit i `git push` na `main`.
- Skany i PDF-y źródeł trzymamy lokalnie w `TEKSTY/` (także `praca_naukowa/skany/`) — oba są w `.gitignore` (rozmiar i prawa
  autorskie); do repo trafiają tylko notatki i cytaty z numerami stron.

## Zasady rzetelności (plagiat, AI)
- Każdy cudzy fragment dosłowny: w cudzysłowie + przypis ze stroną; parafraza: własne sformułowanie + przypis.
- Cytaty z tekstów obcojęzycznych w tłumaczeniu własnym (oznaczonym w przypisie); unikać długich bloków cytatów.
- Nie powielamy tekstu źródeł: żadnych zdań „jak w książce” ani bliskich parafraz (przetłumaczonego zdania
  po zdaniu). Wiedzę ze źródła przetwarzamy na własne rozumowanie, przykłady (najlepiej z animacji) i wnioski;
  dosłowne sformułowania tylko jako oznaczony cytat, gdy jest potrzebny.
- Przy każdym fragmencie Claude sprawdza go z tekstem źródła (notatki z oryginalnymi cytatami) i dopisuje
  na końcu szkicu tabelę „Kontrola powielania”: co jest cytatem, co własnym wnioskiem, co zostało przepisane.
- Przypisy i bibliografia wg `praca_naukowa/zasady_redakcyjne.md`. Każda wiedza z konkretnej książki = przypis
  (także przy własnym omówieniu, np. „Zob. …”/„Por. …”). Każde użyte źródło od razu trafia do
  `praca_naukowa/bibliografia/bibliografia.md`. Do Google Docs eksportujemy `.docx` z prawdziwymi przypisami.
- Autor pisze pracę i odpowiada za nią; Claude jest asystentem i źródłem inspiracji: dostarcza materiały
  (punkty argumentacji, cytaty ze stronami, pytania, kontrargumenty) oraz pisze robocze fragmenty tekstu
  w stylu autora (profil stylu: `praca_naukowa/styl_autora/profil_stylu.md` — stosować przy każdym fragmencie), które autor przegląda i poprawia.
- Szkice Claude'a w `szkice/` to materiał roboczy — autor je przegląda, poprawia i odpowiada za ostateczny tekst.
- Użycie narzędzi AI zgłaszamy zgodnie z regulaminem uczelni / ustaleniami z promotorem; nie ukrywamy go.
