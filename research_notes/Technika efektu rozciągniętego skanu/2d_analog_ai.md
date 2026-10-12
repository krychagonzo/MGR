# Alternatywne (nie-3D) drogi do efektu „rozciągniętego skanu" — 2D compositing, analog/ręcznie, AI

Referencja: `film_animowany/materialy_wizualne/referencje/ref01_glowa_rozciagniety_skan.png` — fotorealistyczna głowa (wygląda na skan 3D / fotogrametrię), której powierzchnia jest „wyciągnięta" w pionowe kolumny: pojedyncze piksele/pasy koloru przedłużone w dół, krawędzie kolumn schodkowe, część twarzy (oko, usta, nos) nienaruszona. Efekt czyta się jako *pixel stretch / smear* — błąd próbkowania, w którym ostatni odczytany piksel jest „powielany" dalej.

Kontekst pracy: estetyka błędu w animacji (ręka vs maszyna/AI). Dlatego przy każdej drodze oceniam też, na ile błąd jest „prawdziwy" (Moradi: *pure glitch*) czy „symulowany" (*glitch-alike*).

Oznaczenia: **[NIEZWERYFIKOWANE]** = informacja z mojej wiedzy, nie potwierdzona źródłem w tej sesji. Szacunki kosztu/czasu bez źródła są oznaczone jako wnioski.

---

## 1. Rama teoretyczna: „pure glitch" vs „glitch-alike" (Moradi) — kryterium „uczciwości błędu"

### Takeaway
Moradi (2004) rozróżnia *pure glitch* (błąd znaleziony, przypadkowy, rzeczywiście pochodzący z awarii maszyny, ulotny) i *glitch-alike* (błąd zaprojektowany, kontrolowany, sztuczny). Każdą z omawianych technik można umieścić na tej osi — to gotowe narzędzie analityczne do rozdziału pracy.

### Cited Findings
- Moradi definiuje glitch jako „nieoczekiwany rezultat awarii" (Moradi 2004: 9); *pure glitch* = znaleziony arbitralnie, niewyprodukowany, niemanipulowany, pochodzący z rzeczywistego błędu maszyny, ulotny; *glitch-alike* = przeciwieństwo: wytworzony, sztuczny, kontrolowany — [Texto Digital, UFSC (PDF)](https://periodicos.ufsc.br/index.php/textodigital/article/download/1807-9288.2015v11n1p315/29781/132389)
- Tabela par pojęć: przypadkowy/zamierzony, fortunny/zaplanowany, zawłaszczony/stworzony, znaleziony/zaprojektowany, prawdziwy/sztuczny — [Texto Digital, UFSC (PDF)](https://periodicos.ufsc.br/index.php/textodigital/article/download/1807-9288.2015v11n1p315/29781/132389)
- Rosa Menkman (*The Glitch Momentum*, 2011) uznaje to rozróżnienie za użyteczny punkt wyjścia, ale zbyt powierzchowny — [Texto Digital, UFSC (PDF)](https://periodicos.ufsc.br/index.php/textodigital/article/download/1807-9288.2015v11n1p315/29781/132389); szerzej o glitchu: [OPUS UTS, „The Other Digital" (PDF)](https://opus.lib.uts.edu.au/bitstream/10453/127711/1/THE_OTHER_DIGITAL_What_is_the_Glitch_in.pdf)

### Inferences
- Większość technik z tej notatki to **glitch-alike** (plugin, skrypt, prompt). „Najczystsze" błędy dają: skaner płaski z ruchem obiektu, ksero z ruchem oryginału, slit-scan z kamery, prawdziwy datamosh (usunięcie I-frame’ów w pliku) — tam artefakt wynika z rzeczywistego sposobu działania urządzenia/kodeka, a autor tylko ustawia warunki. To pozycja pośrednia: **„sprowokowany błąd maszyny"** (prawdziwy mechanizm, zamierzony wynik) — warto ją nazwać w pracy, bo binarny podział Moradiego tego nie obejmuje (co wspiera krytykę Menkman).
- Ciekawy paradoks dla tezy: *ręcznie robiony* smear (węgiel, farba, glina) to „glitch-alike" w najczystszej postaci — ręka imitująca błąd maszyny; a *AI generująca obraz błędu* to maszyna imitująca błąd maszyny (glitch-alike drugiego stopnia), przy czym AI często dodaje własne, niezamierzone artefakty (migotanie, „pływanie" detali) — te są już bliżej pure glitch.

### Gaps
- Nie dotarłem do oryginalnego tekstu Moradiego (*Glitch Aesthetics*, Univ. of Huddersfield 2004) — cytaty pochodzą ze źródeł wtórnych. Do pracy dyplomowej należy sięgnąć do oryginału.

---

## 2. Droga 2D / compositing (After Effects, Nuke, Resolve/Fusion, Photoshop, pixel sorting, kod)

### Takeaway
To najszybsza i najtańsza droga do wyglądu z referencji: pixel stretch da się zrobić ręcznie w Photoshopie (Single Column Marquee + Free Transform), proceduralnie w AE pluginem **Pixel Stretch (Satori/SatoriFX, aescripts)** sterowanym luminancją lub warstwą, lub własnym kodem (Processing/p5.js/TouchDesigner). Slit-scan w AE robi wbudowany efekt **Time Displacement**, w TouchDesigner **Time Machine TOP**. Ograniczenie względem referencji: 2D nie „wie", gdzie jest powierzchnia głowy, więc kolumny nie idą po bryle — trzeba to oszukać maskami lub mapą głębi (patrz sekcja 4).

### Cited Findings

**After Effects — pluginy i efekty**
- **Pixel Stretch** — plugin AE (także Premiere) z aescripts, autor: **Satori (obecnie SatoriFX)**; „organiczne nieliniowe rozciąganie pikseli z dokładnością subpikselową, sterowane krzywą luminancji lub warstwą wejściową, w kierunkach ortogonalnych"; deklarowany cel: artyści symulujący styl „ręczny" w teledyskach, wizualizacjach, VJ — [aescripts: Pixel Stretch](https://aescripts.com/pixel-stretch/)
- Historia wersji: 1.0.0 — 15.10.2020; 1.1.0 dodał kanał alfa; 1.5.0 (8.03.2022) — multi-frame rendering, parametr Curve Smoothness, Curve Graph, rebranding na SatoriFX — [Toolfarm: Pixel Stretch](https://www.toolfarm.com/?p=54587)
- **Datamosh 2** (aescripts): „60+ algorytmów moshingu, 16× większa precyzja, 6 nowych parametrów, workflow oparty na markerach; usuwanie klatek, przejmowanie i zamiana ruchu z innych klipów"; funkcja **Mosh Maps** pozwala wskazać, które obszary kadru są moshowane — [aescripts: Datamosh 2](https://aescripts.com/datamosh); [Toolfarm: Datamosh Mosh Maps](https://toolfarm.com/tutorial/datamosh-mosh-maps)
- Autor Datamosh 2: tutoriale publikuje **Plugin Play**, co sugeruje, że to producent, ale żadne źródło nie mówi tego wprost — [Toolfarm: Datamoshing in After Effects](https://toolfarm.com/tutorial/datamoshing-in-after-effects). **Nazwisko „Tomasz Sawicki" — NIEPOTWIERDZONE** (żaden wynik go nie wymienia).
- **Time Displacement** (wbudowany w AE) = slit-scan: przesuwa piksele w czasie wg luminancji mapy; jasne obszary pobierają piksele z przodu w czasie, ciemne z tyłu; typowa mapa to liniowy gradient czarno-biały; kluczowe parametry: Max Displacement Time i Time Resolution (nie powinna przekraczać fps źródła) — [No Film School: 2001 slit-scan effect](https://nofilmschool.com/2016/11/how-to-create-2001-slit-scanning-effect); [FFmpeg-user: Slit-Scan Technique](https://lists.ffmpeg.org/pipermail/ffmpeg-user/2015-November/029311.html)
- Toolfarm porównuje AE Time Displacement z wersjami Boris Continuum i Sapphire; zaznacza, że efekt „wymaga dopieszczania" — [Toolfarm: Time Displacement aka Slit Scan](https://www.toolfarm.com/?p=27737)
- Tutorial FilmmakerIQ (slit-scan przez Time Displacement) najczęściej polecany — [Lester Banks: Slit-Scan in AE using Time Displacement](https://lesterbanks.com/tag/after-effects-slit-scan-photo-tutorial/)

**Photoshop — klasyczny „pixel stretch"**
- Kroki (Phlearn): zaznacz obiekt (Select Subject) → duplikuj 2× (Ctrl/Cmd+J) → na środkowej warstwie **Single Column Marquee Tool** (lub Single Row) → kliknij w obiekt, by wybrać pas szerokości 1 px → **Free Transform** (Ctrl/Cmd+T) i rozciągnij; górna kopia zachowuje ostry obiekt, maska z gradientem łączy strefy — [Phlearn](https://phlearn.com/tutorial/how-to-create-a-stretch-effect-in-photoshop/); [Envato Tuts+](https://design.tutsplus.com/tutorials/how-to-create-a-pixel-stretch-in-photoshop--cms-39408)
- Shift podczas transformacji ogranicza rozciąganie do jednej osi — [Envato Tuts+](https://design.tutsplus.com/tutorials/how-to-create-a-pixel-stretch-in-photoshop--cms-39408); [Skillshare (Tim Wilson)](https://www.skillshare.com/en/classes/easily-make-this-colour-trail-using-pixel-stretch-effect-from-a-photo-in-adobe-photoshop/1657440118)
- Rada DPS: ustaw marquee na twardej linii w obrazie; tryb Subtract do przycinania pasa — [Digital Photography School](https://digital-photography-school.com/?p=135332)
- Adobe ma też oficjalny tutorial „Circular pixel stretch" — [Adobe Learn](https://www.adobe.com/ar/learn/photoshop/web/circular-pixel-stretch-effect)

**Nuke**
- **STMap**: przemieszcza piksele wg dwóch kanałów UV (0–1, (0,0) = lewy dół), które mówią, skąd każdy piksel wyjściowy ma próbkować; opcjonalna maska i kanał blur — [Foundry Learn: STMap](https://learn.foundry.com/nuke/content/reference_guide/transform_nodes/stmap.html)
- Własne STMapy: artykuł Foundry Q100448 — [Foundry Support](https://support.foundry.com/hc/en-us/articles/360000184919-Q100448-Creating-a-custom-STMap-image-in-Nuke)
- Znany bug: TimeOffset przed STMap/IDistort z UV ustawionym na rgb/rgba → stały kolor w Viewerze (Nuke 13.2, 14.0) — [Foundry support sandbox](https://supportsandbox.foundry.com/hc/en-us/articles/32695936210066-ID-532447-Having-a-TimeOffset-node-before-an-STMap-or-IDistort-node-that-has-UV-channels-set-to-rgb-rgba-causes-the-viewer-to-display-a-constant-colour)

**Pixel sorting**
- **ASDFPixelSort** — skrypt Processing autorstwa **Kima Asendorfa**, repo `kimasendorf/ASDFPixelSort` (~653 gwiazdki, 122 forki wg Trendshift) — [Trendshift](https://trendshift.io/repositories/105179)
- Port Python `pixelsort` (PyPI); aby odtworzyć oryginał: sortuj najpierw pionowo, potem poziomo, w trybie threshold — [PyPI: pixelsort](https://pypi.org/project/pixelsort/)
- Port Rust `asdf-pixel-sort` (MIT) — [crates mirror](https://crates-io.ganymede-static.progval.net/crates/asdf-pixel-sort/0.2.0); wątek o modyfikacji do batchowania folderów (sekwencji klatek) — [Processing Forum](https://forum.processing.org/one/topic/attempting-to-modify-kim-asendorf-s-asdfpixelsort)

**TouchDesigner / slit-scan w kodzie**
- Oficjalna lekcja Derivative: slit-scan przez **Texture 3D TOP + Time Machine TOP** (Time Machine wyświetla różne klatki z bufora 3D wg mapy) — [Derivative Learn](https://learn.derivative.ca/courses/200-intermediate/lessons/202-tops-intermediate/topic/slit-scan-using-the-time-machine-top/)
- Orientacyjny koszt pamięci bufora: ~głębokość × 32 MB przy 1080p RGBA16 (600 klatek ≈ 5 GB VRAM) — źródło community, samo zaznacza brak weryfikacji — [Glama: touch-designer-mcp create_slit_scan](https://glama.ai/mcp/servers/lucasmaher-hash/touch-designer-mcp/tools/create_slit_scan)
- Golan Levin, *An Informal Catalogue of Slit-Scan Video Artworks and Research* (flong.com): cyfrowo slit-scan = wycinanie cienkich pasów z kolejnych klatek wideo i sklejanie w nowy obraz; katalog zawiera też pliki źródłowe Processing — [kottke.org](https://kottke.org/08/07/an-informal-catalogue-of-slitscan-video-artworks-and-research-flong); [Rhizome](https://rhizome.org/editorial/2013/feb/13/prosthetic-knowledge-picks-slitscan/)

### Szkice kodu (mój pseudokod, nie cytat — do przetestowania)

Pixel stretch (Processing/p5.js), pionowo w dół od „linii zerwania" zależnej od kolumny:
```
// p5.js — img: klatka wejściowa
loadPixels(); img.loadPixels();
for (x = 0; x < w; x++) {
  // linia zerwania: szum Perlina => schodkowe kolumny jak w ref01
  yBreak = floor(map(noise(x*0.05, frameCount*0.01), 0,1, h*0.3, h*0.8));
  if (random() < 0.3) continue;            // część kolumn nienaruszona (twarz zostaje)
  c = img.get(x, yBreak);                   // ostatni "odczytany" piksel
  for (y = yBreak; y < h; y++) set(x, y, c); // powielenie w dół = smear
}
updatePixels();
```
Wariant „po bryle": zamiast `noise` brać `yBreak` z mapy głębi lub maski (np. tylko tam, gdzie alfa = 1), co przybliża wygląd 3D.

Slit-scan (kolumnowy), bufor N klatek:
```
buffer.push(frame); if (buffer.length > N) buffer.shift();
for (x = 0; x < w; x++) {
  k = floor(map(x, 0, w, 0, buffer.length-1));  // lub z gradientu/mapy
  copy(buffer[k], x, 0, 1, h, x, 0, 1, h);      // kolumna x z klatki sprzed k
}
```
To dokładnie logika AE Time Displacement z gradientem i TD Time Machine TOP.

### Inferences
- Pixel Stretch (Satori) jest najbliższy referencji „w jednym kliku", bo steruje długością rozciągnięcia luminancją lub warstwą — warstwą sterującą może być ręcznie animowana maska albo mapa głębi (→ quasi-3D kolumny).
- Photoshop Single Column/Row Marquee jest idealny do keyframe’ów/klatek kluczowych i do ręcznej, „autorskiej" kontroli, ale klatka-po-klatce jest pracochłonny; można go zautomatyzować akcją (Actions) [NIEZWERYFIKOWANE dla sekwencji].
- Pixel sorting daje pokrewny, ale inny wygląd (gradienty posortowane wg jasności, nie powielenie jednego piksela) — bardziej „algorytmiczny" niż referencja. Animowany pixel sorting migocze, bo progi zmieniają się między klatkami.
- Nuke STMap/IDistort: STMap ze zmodyfikowanym kanałem V (np. `v = min(v, vBreak)` per kolumna) to precyzyjna, kontrolowana implementacja pixel stretchu w VFX-owym pipeline; dla studenta animacji raczej nadmiar (licencja Nuke Non-Commercial jest darmowa [NIEZWERYFIKOWANE — sprawdzić aktualne warunki]).
- DaVinci Resolve/Fusion: wbudowane węzły Displace / Custom Tool (wyrażenia per-piksel) pozwalają odtworzyć STMap-like stretch [NIEZWERYFIKOWANE — brak źródła w tej sesji].
- Uczciwość błędu: wszystkie te narzędzia = **glitch-alike** (symulacja). Wyjątek: prawdziwy datamosh przez manipulację plikiem (usuwanie I-frame’ów, np. w Avidemux/ffmpeg) — błąd faktycznego kodeka; Datamosh 2 to jego symulacja/kontrolowana wersja.

### Gaps
- **„Pixel Encoder"** — nie znalazłem pluginu o tej nazwie; możliwe pomylenie z innym produktem. Traktować jako NIEPOTWIERDZONE.
- Cen pluginów Pixel Stretch i Datamosh 2 nie udało się pobrać (strona aescripts niedostępna z tego środowiska — błąd DNS). Sprawdzić na stronie produktu.
- Brak potwierdzonych nazw konkretnych skryptów „Stretch"/„Slit Scan" na aescripts poza wymienionymi.
- Dokumentacja IDistort (Foundry Learn) nie pojawiła się w wynikach — opis działania (przesunięcie UV wg kanałów wektorowych) jest z mojej wiedzy [NIEZWERYFIKOWANE].

---

## 3. Droga analogowa / ręczna

### Takeaway
Istnieją co najmniej trzy fizyczne procesy, które dają *prawdziwy* błąd rozciągnięcia: **skaner płaski z ruchomym obiektem (scanography)**, **kserokopiarka z ruchem oryginału („Copy Motion")** oraz **slit-scan fotograficzny/filmowy**. Każdy rejestruje czas linia po linii, więc ruch obiektu → rozmazanie/rozciągnięcie. Do tego dochodzą techniki czysto ręczne (węgiel/farba z wymazywaniem à la Kentridge, rozmazana glina w stop-motion), które naśladują błąd ręką. Dla tezy „ręka vs maszyna" to najmocniejszy materiał.

### Cited Findings
- **Scanography**: tworzenie obrazów obiektów skanerem płaskim jako sztuki; różni się od skanowania dokumentów i od fotografii — [Wikipedia: Scanography](https://en.wikipedia.org/wiki/Scanography)
- Brian Miller od 2003 r. pionierem ruchu, światła i tła w skanie, bez obróbki cyfrowej — [Wikipedia: Scanography](https://en.wikipedia.org/wiki/Scanography)
- See-ming Lee (2009): głowa na szybie, ruch podczas skanu; skan trwał ok. minuty, więc ruch zamienił się w „pociągnięcia pędzla" — [See-ming Lee blog](https://seeminglee.com/blog/me-2009-scanography) (relacja autora, nie recenzja)
- Skaner rejestruje obraz linia po linii, czyli „plaster czasu"; scannograf może zapisać serię ruchów stop-motion na jednym obrazie — [Scannography exhibition PDF](https://www.scannography.org/PDFs/scannography.pdf)
- Maitha Demithan: portrety ze zwykłego skanera A4, dziesiątki skanów (do 100) sklejanych w Photoshopie; Armand Croisonnier: zdeformowane, ściśnięte twarze z dystorsji skanera — [PetaPixel](https://petapixel.com/2019/06/20/these-portraits-were-made-with-an-ordinary-flatbed-scanner); [It's Nice That](https://www.itsnicethat.com/articles/armand-croisonnier-photography-discover-150726)
- Praktyka: szyba może się porysować/pęknąć, pokrywę zwykle się zdejmuje; przy twarzach zamyka się oczy z powodu jasnego światła skanera — [Omid Saffari: Directing the Glass](https://omidsaffari.com/resources/scanography-directing-the-glass); [Adobe Express: Lakenya Furr](https://express.adobe.com/page/SX4OBa9XKBMjE)
- **Copy art / Xerox art**: od lat 60.; Charles Arnold Jr. — pierwsze kopie z intencją artystyczną (1961); technika **„Copy Motion"** = efekty przez ruch obiektu/obrazu na szybie w trakcie skanowania; ruch lub niepełne przykrycie → zniekształcenie — [Wikipedia: Xerox art](https://en.wikipedia.org/wiki/Xerox_art)
- Robert Whitman (połowa lat 70.) akceptował utratę informacji przy kopiowaniu i zniekształcenia cieni — [Wikipedia: Xerox art](https://en.wikipedia.org/wiki/Xerox_art); wystawa Whitney 1966–1986 — [Collector Daily](https://collectordaily.com/experiments-in-electrostatics-photocopy-art-from-the-whitneys-collection-1966-1986-whitney)
- **Slit-scan** ma korzenie w fotografii XIX w.; *strip photography* (fotofinisz) — film się przesuwa, szczelina stała, oś pozioma = czas; na tym oparto Stargate w *2001* (Douglas Trumbull) — [RedShark News](https://www.redsharknews.com/douglas-trumbull-and-how-slit-scan-changed-sfx); [Neil Oseman](https://neiloseman.com/?p=12297)
- Definicja Levina: w fotografii filmowej slit-scan = naświetlanie filmu przesuwającego się za szczeliną — [kottke.org / flong](https://kottke.org/08/07/an-informal-catalogue-of-slitscan-video-artworks-and-research-flong)
- **William Kentridge**: animacja węglem na jednym arkuszu — rysowanie, wymazywanie, przerysowywanie, każdy etap fotografowany (16 mm); ślady wcześniejszych faz zostają („palimpsest"), co daje szarpany efekt — [SFMOMA: transformation with animation](https://www.sfmoma.org/william-kentridge-transformation-with-animation/); [Wikipedia: William Kentridge](https://www.wikipedia.org/wiki/William_Kentridge); określenie „stone-age animation" tylko w jednym źródle — [180 Studios](https://180studios.com/artist/william-kentridge)

### Jak animować klatka po klatce (wnioski/propozycje — bez źródeł)
- **Skaner + ruch**: 1 skan = 1 klatka. Seria skanów twarzy z powtarzalnym ruchem (np. przesunięcie głowy w kierunku przesuwu głowicy w ostatniej ⅓ skanu) → sekwencja, w której rozciągnięcie „rośnie". Prędkość skanu ustawiana rozdzielczością (wyższa DPI = wolniej = dłuższe smugi). Rejestrację trzeba stabilizować w post (tracking w AE). Koszt: używany skaner płaski (CCD lepiej niż CIS — CIS ma małą głębię ostrości, co dla twarzy ma znaczenie) [NIEZWERYFIKOWANE]. Czas: ~1–2 min/skan → 12 klatek/s × 10 s = 120 skanów = pół dnia sesji.
- **Ksero „Copy Motion"**: wydruk portretu przesuwany po szybie w trakcie kopiowania → klatki; potem skan kopii. Dodaje fakturę tonera, kontrast; tanie (punkt ksero).
- **Slit-scan analogowy / pół-analogowy**: nagranie twarzy kamerą (nawet telefonem) obracającą się/ruszającą głową + cyfrowy slit-scan; „czysty" analog (szczelina + przesuw filmu) jest dla studenta zbyt kosztowny.
- **Ręczny smear**: druk/ksero klatki (np. z fotografii lub renderu) → rozmazanie węglem/pastelem/farbą w dół palcem lub szpachlą → skan → następna klatka (metoda Kentridge’a na jednym arkuszu albo na osobnych kartkach). Odmiana: rotoskopia na wydrukach.
- **Glina (stop-motion)**: rzeźba głowy z plasteliny, w każdej klatce przeciąganie fragmentów w dół (narzędzie zębate daje „kolumny") — fizyczna wersja pionowych pasów z ref01.
- **Drapanie taśmy filmowej / kamera-less**: rysy na emulsji dają pionowe linie (zgodnie z kierunkiem przesuwu taśmy) — bliskie wizualnie pionowym kolumnom, ale wymaga dostępu do projektora/skanera taśmy [NIEZWERYFIKOWANE dla dostępności na uczelni].
- **Długie naświetlanie z ruchomym światłem**: daje smugi światła, nie rozciągnięcie powierzchni — mniej pasuje do ref01.

### Inferences
- Skaner i ksero dają **sprowokowany pure glitch**: artefakt jest rzeczywistą właściwością urządzenia (odczyt linia-po-linii), autor jedynie wprowadza ruch. To najmocniejszy argument w tezie, bo materialnie pokazuje *maszynę widzącą w czasie*.
- Kierunek smugi w skanerze jest zgodny z osią przesuwu głowicy — pionowe kolumny jak w ref01 uzyskuje się obracając skaner/obiekt odpowiednio.
- Ręczny smear (węgiel, glina) = glitch-alike wykonany ręką — świetny kontrapunkt dla sekwencji AI/cyfrowych; w filmie może oznaczać „ludzkie" przeżycie błędu.

### Gaps
- Brak źródeł o animacjach (nie fotografiach) zrobionych w całości ze skanów z ruchem — możliwe, że istnieją, ale nie znalazłem konkretnych tytułów.
- Nie sprawdziłem, jakie skanery/sprzęt (np. kamera 16 mm, projektor) są dostępne na uczelni autora.

---

## 4. Droga AI-assisted

### Takeaway
AI może pełnić trzy role: (a) **narzędzie pomocnicze** — mapa głębi ze zdjęcia (Depth Anything V2, MiDaS) do 2.5D displacementu, który przybliża „kolumny po bryle" bez modelowania 3D; (b) **generator stylu klatek** — SD img2img + ControlNet (depth/pose) + AnimateDiff w ComfyUI, wideo-do-wideo w Runway (Aleph) i podobnych; (c) **źródło geometrii** — Gaussian splatting z wideo z telefonu (Scaniverse, Postshot). Najsensowniejsze dla tej referencji jest (a) i (c); (b) daje mniej kontroli nad precyzyjnym, geometrycznym smearem (modele dyfuzyjne „wygładzają" błąd).

### Cited Findings
- **Depth Anything V2** (NeurIPS 2024): oficjalne repo `github.com/DepthAnything/Depth-Anything-V2`; modele Small (24,8M), Base (97,5M), Large (335,3M), Giant (1,3B — „coming soon" w tamtym snapshocie); `model.infer_image(raw_img)` zwraca mapę głębi jako tablicę NumPy; są też warianty metric depth i checkpointy Hugging Face Transformers — [arXiv 2406.09414](https://arxiv.org/pdf/2406.09414); [Hugging Face: Depth-Anything-V2-Large](https://huggingface.co/depth-anything/Depth-Anything-V2-Large); [NeurIPS poster](https://neurips.cc/virtual/2024/poster/94431)
- **AnimateDiff + ControlNet w ComfyUI**: AnimateDiff zapewnia spójność czasową, ControlNet kopiuje ruch z wideo referencyjnego, prompt travel zmienia prompt w czasie; „wysoka spójność klatka do klatki" w porównaniu z Deforum — [Stable Diffusion Art](https://stable-diffusion-art.com/animatediff-prompt-travel-video2video/)
- Wymagania: ok. 10 GB VRAM do vid2vid, GPU NVIDIA; węzły: ComfyUI-AnimateDiff-Evolved, ComfyUI-Advanced-ControlNet, ComfyUI-Manager — [aituts](https://aituts.com/animatediff-comfyui/) (poradniki z ok. 2023 r., mogą być przestarzałe)
- Gotowe workflowy online (RunComfy): AnimateDiff + ControlNet (+ IPAdapter) vid2vid — [RunComfy](https://www.runcomfy.com/comfyui-workflows/comfyui-animatediff-controlnet-and-ipadapter-workflow-video2video); [ThinkDiffusion](https://learn.thinkdiffusion.com/amazing-animations-with-animatediff-inside-comfyui/)
- **Runway Aleph** (premiera 25.07.2025): model video-to-video do edycji istniejącego materiału (zmiana obiektów, otoczenia, światła, nowe ujęcia kamery); dostępny też przez API pośredników (Runware, FloraFauna); szczegóły techniczne pochodzą ze źródeł wtórnych — [Scenario Help](https://help.scenario.com/en/articles/runway-aleph-the-essentials/); [FloraFauna docs](https://docs.florafauna.ai/models/video-models/runway-aleph-by-runway); [Runware](https://runware.ai/models/runway-aleph)
- **Gaussian splatting z telefonu**: Scaniverse (Niantic) — darmowa aplikacja iOS/Android, przetwarzanie splatów na urządzeniu; splaty tylko na iPhone 12+; **Postshot** — lokalny trener 3DGS z darmowym tierem, wymaga GPU NVIDIA (Windows); Polycam — darmowy tier, płatny ~26,99 USD/mies. (w czasie testu); KIRI Engine — 3DGS płatny (~90 €/rok) — [Radiance Fields: getting started](https://radiancefields.com/getting-started-with-gaussian-splatting-tools-for-beginners); [Radiance Fields: Luma alternatives](https://radiancefields.com/luma-ai-alternatives); [Scaniverse support](https://scaniverse.com/support)

### Inferences
- **Depth → 2.5D pixel stretch** (najlepszy stosunek efekt/koszt): zdjęcie lub wideo twarzy → Depth Anything V2 (per klatka) → mapa głębi jako warstwa sterująca dla Pixel Stretch (Satori) lub jako maska/`yBreak` w kodzie p5.js albo Displacement Map w AE. Daje kolumny „przyklejone" do bryły jak w ref01, bez 3D. Uwaga: Depth Anything per-klatka może migotać — potrzebne wygładzenie czasowe (np. Echo/temporal blur mapy) [NIEZWERYFIKOWANE; istnieje wariant Video Depth Anything, którego nie sprawdziłem].
- **Gaussian splatting** to właściwie droga 3D tylnymi drzwiami (chmura splatów to geometria), ale bez modelowania — splaty mają naturalny artefakt „rozmycia/kolców" przy złym kadrze, co może być ciekawym *prawdziwym* błędem rekonstrukcji (bliżej pure glitch niż smear z pluginu).
- **SD/AnimateDiff/Runway**: modele dyfuzyjne mają tendencję do „naprawiania" obrazu w stronę prawdopodobnego, więc precyzyjny, ostry pixel stretch z ref01 jest trudny do uzyskania samym promptem; lepiej najpierw zrobić smear w 2D, potem ewentualnie przepuścić przez AI z niską siłą denoise (stylizacja), albo wręcz odwrotnie — świadomie wykorzystać to, jak AI *przetwarza* błąd (np. vid2vid na materiale z pixel stretchem: co model z nim zrobi?). To drugie jest ciekawe tezowo: obserwacja, jak maszyna interpretuje błąd.
- **Etyka/teza**: (1) użycie AI do *przedstawienia* błędu AI to glitch-alike drugiego stopnia, ale niezamierzone artefakty modelu (migotanie, morfing twarzy, „halucynowane" detale) to autentyczne błędy maszyny — można je kolekcjonować jak found footage; (2) ręczne odtwarzanie błędów maszyny (węgiel, glina) odwraca relację: człowiek uczy się „widzieć jak maszyna"; (3) kwestie praw/danych treningowych modeli (SD, Runway) i deklaracji użycia AI w pracy dyplomowej — warto sprawdzić regulamin uczelni [NIEZWERYFIKOWANE — brak źródła w tej sesji]; (4) modele lokalne (SD/ComfyUI, Depth Anything) dają transparentność procesu (widoczny workflow), chmurowe (Runway) są „czarną skrzynką" — to różnica istotna dla dokumentacji procesu w pracy.

### Gaps
- MiDaS — nie weryfikowałem w tej sesji (wiadomo z wiedzy ogólnej, że to wcześniejszy model głębi z Intel ISL) [NIEZWERYFIKOWANE].
- Kling (video-to-video) — nie sprawdziłem aktualnych funkcji ani cen.
- Aktualne ceny Runway (plany, kredyty) — nie sprawdzone.
- Nie sprawdziłem ControlNet Depth konkretnie (wersje dla SDXL/Flux) ani nowszych modeli wideo open-source (Wan, LTX), które w 2026 mogły wyprzeć AnimateDiff.

---

## 5. Porównanie dróg i rekomendacja pipeline’ów hybrydowych

### Takeaway
Dla studenckiego filmu najlepiej sprawdzi się **hybryda**: geometria/głębia z tanich narzędzi (zdjęcie/wideo + Depth Anything lub splat), smear sterowany w 2D (Pixel Stretch / kod), a w kluczowych momentach fizyczny, „prawdziwy" błąd ze skanera lub ksero albo ręczny smear — co bezpośrednio materializuje temat pracy (ręka vs maszyna).

### Cited Findings
- Pixel Stretch steruje rozciąganiem luminancją lub warstwą wejściową (czyli może przyjąć mapę głębi/maskę) — [aescripts: Pixel Stretch](https://aescripts.com/pixel-stretch/)
- Skaner rejestruje czas linia po linii, więc ruch obiektu = smuga — [Scannography PDF](https://www.scannography.org/PDFs/scannography.pdf)
- Depth Anything V2 zwraca mapę głębi z pojedynczego obrazu — [arXiv 2406.09414](https://arxiv.org/pdf/2406.09414)

### Tabela porównawcza (wnioski; koszty/czasy to szacunki autora notatki, nie dane ze źródeł)

| Droga | Narzędzia | Wierność wobec ref01 | Kontrola | Koszt | Czas (10 s ujęcia) | Uczciwość błędu (Moradi) | Wartość dla tezy |
|---|---|---|---|---|---|---|---|
| **3D** (skan/fotogrametria + deformacja w Blender/Houdini) | Blender, Houdini, RealityScan/Polycam | Najwyższa (kolumny po bryle, światło, ruch kamery) | Pełna | Niski–średni (Blender darmowy) | Dni–tygodnie (nauka) | Glitch-alike (symulacja proceduralna) | Średnia |
| **2D compositing** | AE + Pixel Stretch / Time Displacement / Datamosh 2; Photoshop marquee; Nuke STMap; p5.js/Processing/TD | Średnio-wysoka (płaska, chyba że z mapą głębi) | Wysoka | Niski (plugin + subskrypcja Adobe; kod za darmo) | Godziny–1 dzień | Glitch-alike; prawdziwy datamosh (plik) bliżej pure | Średnia; kod = „autorski algorytm" |
| **Analog** | Skaner płaski, ksero, węgiel/farba, glina, taśma | Średnia, ale unikalna faktura; mniej powtarzalna | Niska–średnia (przypadek) | Bardzo niski | 1–3 dni sesji + post | Skaner/ksero = **sprowokowany pure glitch**; ręczny smear = glitch-alike ręką | **Najwyższa** (materialność, ręka vs maszyna) |
| **AI** | Depth Anything V2, SD + ControlNet + AnimateDiff (ComfyUI), Runway Aleph, Scaniverse/Postshot (3DGS) | Zależnie: depth+2D wysoka; dyfuzja niska–średnia (wygładza błąd) | Średnia (dyfuzja), wysoka (depth) | Niski (lokalnie, GPU ≥10 GB) – średni (kredyty chmurowe) | Godziny–dni (iteracje) | Glitch-alike II stopnia; artefakty modelu = autentyczne | Wysoka (meta: AI o błędzie AI), wymaga refleksji etycznej |

### Rekomendowane pipeline’y hybrydowe (propozycje)

**A. „Skaner + głębia" (analog prowadzi, cyfra porządkuje)**
1. Sesja skanowania twarzy (aktor/autor) na skanerze płaskim: seria klatek z kontrolowanym ruchem w trakcie przesuwu głowicy (smear „prawdziwy").
2. Równolegle: niezmącone skany/zdjęcia tej samej twarzy → Depth Anything V2 → mapy głębi.
3. W AE: stabilizacja/rejestracja skanów, przejścia między „czystym" skanem a smear-skanem; Pixel Stretch sterowany mapą głębi do wydłużenia/animowania smug tam, gdzie analog nie wystarczył.
4. Dokumentacja procesu (zdjęcia sesji) jako materiał do pracy pisemnej.
*Plus:* najmocniejsza narracja tezowa (maszyna-skaner widzi w czasie). *Minus:* niepowtarzalność, praca z rejestracją klatek.

**B. „Kod jako pędzel" (2D/proceduralny, tani, w pełni autorski)**
1. Wideo twarzy z telefonu (lub sekwencja zdjęć / prosty splat ze Scaniverse wyrenderowany jako wideo z ruchem kamery).
2. Depth Anything V2 per klatka → mapa głębi (wygładzona czasowo).
3. Własny sketch p5.js/Processing (pixel stretch z `yBreak` z mapy głębi + szum) lub TouchDesigner (Time Machine TOP do slit-scanu) → eksport sekwencji PNG.
4. Composite w AE/Resolve, grading.
*Plus:* pełna kontrola, zero kosztów licencji, „własny algorytm błędu" (autorskość). *Minus:* trzeba napisać/debugować kod (pomoc Claude możliwa).

**C. „Ręka kontra maszyna" (montaż kontrapunktowy, najbliższy tezie)**
1. Ta sama krótka akcja (np. obrót głowy) zrealizowana dwukrotnie: (a) cyfrowo — Pixel Stretch/kod lub AI vid2vid; (b) ręcznie — wydruki klatek rozmazywane węglem/farbą w dół (metoda Kentridge’a) albo glina przeciągana w kolumny, skanowane klatka po klatce.
2. Opcjonalnie (c): przepuszczenie wersji ręcznej przez AI (img2img/vid2vid, niski denoise) — obserwacja, jak model „naprawia" ludzki błąd.
3. Montaż przeplatający wersje — wizualna teza filmu.
*Plus:* bezpośrednio ilustruje pytanie badawcze; materiał do analizy w pracy. *Minus:* najwięcej pracy ręcznej; wymaga spójnej koncepcji dramaturgicznej (do omówienia w części fabularnej).

### Inferences
- Jeśli celem jest *wygląd* ref01 przy minimum czasu: Pixel Stretch + mapa głębi (pipeline B w wersji AE).
- Jeśli celem jest *spójność z tezą*: pipeline A lub C — analogowy, „sprowokowany" błąd maszyny daje autorowi pozycję badawczą (nie tylko odtwarza modny efekt).

### Gaps
- Brak źródeł z rzeczywistymi kosztami czasowymi poszczególnych dróg — wartości w tabeli to szacunki.
- Nie zweryfikowano dostępności sprzętu (GPU, skaner, licencje Adobe/Nuke) u autora.
- Droga 3D jest omówiona tylko porównawczo — szczegóły w osobnej notatce (inny researcher).
