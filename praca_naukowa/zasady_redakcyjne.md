# Zasady redakcyjne pracy teoretycznej (wg wskazówek uczelni)

Źródło: „Wskazówki redakcyjne dla pracy naukowej” (PDF od autora, 2026-11-23).

## Forma
- Praca teoretyczna: samodzielna analiza i wnioskowanie, przypisy, ilustracje. **Objętość ok. 30 stron.**
- Marginesy 2,5 cm, z lewej +0,5 cm na oprawę; wcięcie akapitowe 1,25 cm; numeracja stron (bez tytułowej).
- Części: strona tytułowa, spis treści, wstęp, rozdziały (i podrozdziały), bibliografia, oświadczenia.
- Ilustracje: w tekście lub na końcu; zawsze autor, tytuł i źródło.

## W tekście
- Tytuły książek, utworów, filmów, dzieł sztuki: **wielką literą, kursywą, bez cudzysłowu** (*Mary i Max*).
- Tytuły czasopism: zwykłą czcionką, **w cudzysłowie** („Images”).
- Cytaty: **w cudzysłowie i kursywą** („*tekst cytatu*”), wplecione w akapit; każdy z podanym źródłem.
  Decyzja autora (2026-12-01), żeby cytat był od razu odróżnialny od własnego tekstu. **Odbiega od wskazówek
  uczelni** (tam: cudzysłów, bez kursywy) — potwierdzić z promotorem. Cudzysłowu nie używamy do innych celów
  (ironia, wyróżnienie słowa), żeby oznaczał wyłącznie cytat.
- Opuszczenie w cytacie: **(…)** — wielokropek w nawiasie okrągłym. Wtrącenie autora: **[…]** w kwadratowym.

## Przypisy (dolne) — przyjęty system w tej pracy
- Książka: `R. Menkman, *The Glitch Moment(um)*, Institute of Network Cultures, Amsterdam 2011, s. 9.`
- Rozdział w pracy zbiorowej: `Z. Bajka, *Rynek mediów w Polsce*, w: *Dziennikarstwo i świat mediów*, pod red. Z. Bauera, E. Chudzińskiego, Kraków 2000, s. 83-102.`
- Artykuł w czasopiśmie: `J. Brach-Czaina, „Ciało współczesne”, „Res Publica Nowa”, nr 11, 2000, s. 3-10.`
- Internet: jak wyżej + adres + `(dostęp: dd.mm.rrrr)`. Sam link nie jest przypisem.
- **Konsekwencja skrótów (wybrane dla tej pracy):** `Ibidem` (to samo dzieło co w przypisie bezpośrednio wyżej),
  `op. cit.` (dzieło już cytowane wcześniej), `przeł.` (przekład), `tłum. własne` (cytaty przetłumaczone przez autora),
  `cyt. za:` (gdy nie znamy bezpośredniego źródła), `zob.`, `w:`, `s.`
- **Nie używamy `por.`** (decyzja autora 2026-12-02): za duża drobiazgowość, brzmi nienaturalnie. Odwołanie do
  źródła bez cytatu = zawsze `Zob.` ze stroną.
- Cytaty z literatury obcojęzycznej: przy pierwszym przypisie adnotacja „Wszystkie cytaty z literatury anglojęzycznej
  podaję w tłumaczeniu własnym.”

## Bibliografia
- Układ **alfabetyczny według nazwisk**, ten sam format co przypisy (bez numeru strony cytatu; dla artykułów
  zakres stron). Prowadzona na bieżąco w `praca_naukowa/bibliografia/bibliografia.md`.

## Google Docs
- Szkice w Markdown mają przypisy `[^n]`. Do przeniesienia do Google Docs generujemy `.docx` (pandoc) —
  przypisy zamieniają się w prawdziwe przypisy dolne Worda, które Google Docs importuje jako przypisy.
  Plik: `praca_naukowa/docx/` → w Google Drive: „Otwórz za pomocą Dokumentów Google” albo wklejenie całości.
