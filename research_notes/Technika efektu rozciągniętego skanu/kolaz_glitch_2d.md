# Referencja 02 — łąka / glitch / kolaż UI: identyfikacja, techniki, workflow do filmu

Plik referencji: `film_animowany/materialy_wizualne/referencje/ref02_laka_glitch_kolaz.webp`
Kontekst: film o czarnej kostce, która pochłania codzienność (kolor, klatkaż, dźwięk, 3D→2D) aż do Czarnego kwadratu Malewicza (`film_animowany/scenariusz/koncept_v1.md`); praca: estetyka błędu w animacji — ręka vs maszyna/AI.

Status weryfikacji: przy każdym fakcie podane źródło. Część stron (Rhizome, networkcultures.org, Vielmetter, Aesthetica) nie dała się pobrać w całości z tego środowiska (błąd DNS), więc część ustaleń opiera się na fragmentach z wyszukiwarki. Oznaczam je jako **[snippet]**. Opis samego obrazu to moja obserwacja wizualna, a nie fakt ze źródła, i tak jest oznaczony.

---

## 1. Kto jest autorem referencji i czym ona jest (malarstwo, kolaż cyfrowy czy AI)?

### Takeaway
Nie udało się zidentyfikować autora ani dzieła. Wyszukiwania opisowe („glitch painting meadow”, „pixel stretch landscape”, „glitch landscape UI collage”) nie dały trafienia. Bez wyszukiwania obrazem (reverse image search, którego nie mam w tym środowisku) obraz pozostaje **niezidentyfikowany**. Cechy obrazu pasują do trzech hipotez naraz. Najwięcej przemawia za obrazem wygenerowanym lub współtworzonym przez AI albo za cyfrowym kolażem z domalówkami, ale to wnioskowanie, a nie ustalenie.

### Cited Findings
- Wyszukiwanie „glitch painting meadow flowers pixel stretch canvas” zwraca m.in. obrazy z feedu Krea.ai i Adobe Stock opisane jako „glitch data visuals… landscape with flowers… corrupted compression design”, czyli generowane lub stockowe, bez nazwisk autorów. To pokazuje, że ta estetyka (kwietny pejzaż + glitch) jest dziś masowo produkowana przez generatory obrazów — [Adobe Stock](https://stock.adobe.com/az/images/glitch-data-visuals-vibrant-abstract-landscape-with-flowers-and-structures-tech-abstract-art-corrupted-compression-design/1617674205); [Krea feed](https://www.krea.ai/feed/a-single-flower-resting-on-a-splattered-path-completely-d7b99105-70c8-50ff-b25f-5b5a41f689da) **[snippet, obrazy nieobejrzane]**
- Niall Staines (tekst w Aesthetica „Glitched Landscapes”) przekształca pejzaże w sceny glitchowe: „colours are smeared upwards, and vertical stripes are dragged out of natural panoramas”. Wizualnie to najbliższy trop, ale źródło opisuje prace cyfrowe i nie potwierdzono, że to autor ref02 — [Aesthetica](https://aestheticamagazine.com/glitched-landscapes/) **[snippet; strony nie udało się pobrać]**
- Brothers of Light pokazali w 2024 r. wystawę „Glitch”, na której malują na płótnie glitche wygenerowane przez AI („painted renderings of AI-generated glitches”). To precedens hybrydy AI → malarstwo — [Litvak Contemporary, press release](https://litvakcontemporary.com/exhibition/97/press_release/) **[snippet]**
- Badania nad wykrywaniem obrazów z modeli dyfuzyjnych opierają się na artefaktach częstotliwościowych (Synthbuster) i na błędzie rekonstrukcji (DIRE), a nie na ocenie „na oko” — [IEEE SPS, Synthbuster](https://signalprocessingsociety.org/index.php/publications-resources/ieee-open-journal-signal-processing/2024/01/synthbuster-towards-detection); [arXiv 2511.00352](https://arxiv.org/pdf/2511.00352v2)

### Inferences
- **Obserwacja wizualna (moja):** (a) „tekst” w panelach UI na dole wygląda jak pseudo-litery: ciągi przypominające słowa, które nie układają się w czytelne wyrazy. To typowy objaw generatorów obrazu, choć mógłby to też być celowy zabieg albo efekt niskiej rozdzielczości. (b) Pionowe smugi nieba nie są jednorodne, jak przy klasycznym pixel stretchu z jednego rzędu pikseli w Photoshopie. Mają w środku plamy, ciemniejsze „krople” i niebieskie kleksy, a to wskazuje na malarską albo generatywną interpretację stretchu. (c) Linia horyzontu (biało-błękitna „rozlana” strefa nad drzewami) wygląda jak zacieki i farba kryjąca, a nie jak cyfrowe przesunięcie danych. (d) Wszystkie „błędy” są rozłożone kompozycyjnie bardzo poprawnie (niebo, horyzont, łąka, pas UI na dole). Prawdziwy błąd danych rzadko układa się tak klasycznie.
- Najbardziej prawdopodobne, w kolejności: (1) obraz wygenerowany przez AI w stylu „glitch collage painting” albo jego przeróbka; (2) cyfrowy kolaż (zdjęcie łąki + stretch + screenshoty UI) z cyfrowymi domalówkami; (3) obraz malowany ręcznie na podstawie cyfrowego szkicu (jak u Besemer czy Golareh, patrz niżej). Hipotezy (1) nie da się ani potwierdzić, ani wykluczyć bez źródła publikacji.
- Dla pracy to i tak cenne: referencja jest **wizualnie nierozstrzygalna**, nie wiadomo, czy błąd zrobiła maszyna, ręka czy model AI. To dokładnie ta strefa, którą opisuje Menkman (pkt 5).

### Gaps
- Brak reverse image search (Google Lens, TinEye). **Zalecenie dla autora:** samodzielnie wrzucić plik do Google Lens / TinEye / Yandex Images i sprawdzić źródło (Pinterest, Instagram, Behance). Warto też sprawdzić metadane pliku (np. `exiftool`), choć format webp z Pinteresta zwykle ich nie ma.
- Nie potwierdzono, czy ref02 to praca Nialla Stainesa. To tylko trop.

---

## 2. Artyści malujący glitch ręcznie, malarze artefaktów cyfrowych, kolaż UI + pejzaż

### Takeaway
Istnieje wyraźna, sprawdzalna linia „ręki naśladującej maszynę”: Andy Denzler (olej, „zatrzymana kaseta”), Linda Besemer (ręcznie malowane błędy oprogramowania), Golareh (cyfrowy pixel sorting przeniesiony na płótno i domalowany impastem). Do tego Gerhard Richter, którego „Strip” idzie w odwrotną stronę: obraz malarski zamieniony w cyfrowy wydruk. Pixel sorting jako technikę cyfrową spopularyzował Kim Asendorf.

### Cited Findings
- **Andy Denzler** (ur. 1965, Zurych): obrazy olejne imitujące zakłócenia wideo. Przewija lub cofa kasetę, nagle zatrzymuje obraz i maluje zamrożoną klatkę smugami i poziomymi liniami. Pracuje na kolażu własnych zdjęć i przed wyschnięciem „ciągnie” farbę szpachlą lub nożem malarskim — [Creative Boom](https://www.creativeboom.com/inspiration/human-perspectives-andy-denzlers-glitched-paintings-of-people-in-their-intimate-moments); [Weburbanist](https://weburbanist.com/2013/03/18/image-hacking-40-glitch-art-photos-paintings-videos/); [Vice](https://www.vice.com/en/article/stuck-in-motion-with-slurred-glitch-paintings/) **[snippety]**
- Tekst galeryjny o Denzlerze zauważa ironię: glitch to zjawisko cyfrowe wywołane błędem odtwarzania, a Denzler używa go, żeby zwrócić uwagę na malarskie cechy płótna. Seria „The Goya Project” (2021–22) przetwarza Goyę w obrazy przypominające słabo ostry obraz z CCTV — [König Galerie](https://www.koeniggalerie.com/blogs/exhibitions/andy-denzler-the-goya-project); [Opera Gallery PDF](https://www.operagallery.com/media/522.pdf) **[snippet]**
- **Linda Besemer**: obrazy „glitch”. Komponuje na komputerze, zostawiając miejsce na błędy, a potem maluje kompozycje ręcznie. Wystawa w Vielmetter (2019) czerpała z „graphical chaos and disorder that appears on screen when software malfunctions”. Z bliska widać ręczny ślad pędzla — [Vielmetter](https://vielmetter.com/?p=87384); [What's On Los Angeles](https://whatsonlosangeles.com/lindabesemer.html) **[snippety; strona Vielmetter niedostępna do pełnego odczytu]**
- **Golareh (Safarian)**: najpierw koncepcja cyfrowa (fotografia, pikselizacja, digital painting, pixel sorting), potem przeniesienie na płótno i impastowe pociągnięcia olejem i akrylem. Opis materiału: „oil and acrylic on canvas with ink and digital distortion”. Artystka mówi o planowaniu, jak światła i cienie „zareagują na zniekształcenie” — [Singulart, „Red Baggage”](https://www.singulart.com/en/artworks/golareh-red-baggage-1262207); [Singulart, „Dilated”](https://www.singulart.com/en/artworks/golareh-dilated-1262585) **[snippety]**
- **Alexis Mata**: olejne pejzaże i bukiety, które wyglądają jakby „topniały” lub się rozciągały. Łączy szkice z referencjami foto i wideo — [Colossal](https://www.thisiscolossal.com/?p=447239) **[snippet]**
- Performans opisany przez Antonio Robertsa (hellocatfood): malarz malował na płótnie, na które rzutowano databentowe wideo, i dobierał kolory, patrząc na footage. To gotowy model „ręcznej kopii glitcha” — [hellocatfood, „Preserving the glitch”](https://hellocatfood.com/blog/preserving-the-glitch/) **[snippet]**
- **Gerhard Richter, „Strip”** (od 2011, wystawa „Painting 2012”, Marian Goodman): punktem wyjścia jest zdjęcie obrazu Abstraktes Bild 724-4 (1990). Obraz dzielono na pionowe pasy i wielokrotnie odbijano lustrzanie, aż powstało 8190 pasów o szerokości ok. 0,88 mm (źródło podaje „8.8 mm”, możliwy błąd zapisu, do sprawdzenia w katalogu). Richter dokonywał selekcji pasów. Gotowe prace to cyfrowe wydruki w Diasec (aluminium + pleksi). Richter mówi o przypadku i o roli artysty jako tego, kto „nadaje przypadkowi formę” — [Phillips](https://phillips.com/detail/gerhard-richter/HK010123/17); [Marian Goodman](https://www.mariangoodman.com/exhibitions/102-gerhard-richter-painting-2012/); [press release PDF](https://www.mariangoodman.com/usr/documents/exhibitions/press_release_url/102/richter-2012.pdf); [Artforum](https://www.artforum.com/events/gerhard-richter-6-191786/) **[snippety]**
- **Kim Asendorf** uchodzi za tego, kto spopularyzował pixel sorting. Jego skrypt ASDFPixelSort (Processing) jest na GitHubie jako `kimasendorf/ASDFPixelSort` — [Sessions College](https://www.sessions.edu/notes-on-design/all-about-glitch-pixelsorting/); [Trendshift](https://trendshift.io/repositories/105179)
- **JODI** (Joan Heemskerk, Dirk Paesmans) to kanoniczny punkt odniesienia dla dekonstrukcji interfejsu i kodu w sieci — [Parsons AMT](https://amt.parsons.edu/?p=29946) **[snippet]**
- Micah Alhadeff opisuje swoje glitchowane obrazy cyfrowe jako kolaż i asamblaż: ten sam obraz glitchowany na kilka sposobów i warstwowany w Photoshopie — [hackmd, B. Ivanyi](https://hackmd.io/@BenceIvanyi/ByhjjNXU3) **[snippet, źródło niskiej rangi]**

### Inferences
- Richter jest dla filmu kluczowym kontrapunktem. Jego pionowe pasy to **przypadek procesu cyfrowego, który kontroluje autor** (selekcja), a efekt wizualnie bardzo przypomina niebo z ref02.
- Denzler i Besemer to dowód, że „ręcznie malowany glitch” to uznana praktyka galeryjna, a nie ciekawostka. Dobre przykłady do rozdziału o ręce naśladującej maszynę.

### Gaps
- Nie znalazłem zweryfikowanego malarza, który **systematycznie maluje ręcznie pixel sorting w oleju** poza Golareh (u niej zaczyna się to od cyfrowego sortowania). Nie potwierdziłem kolejnych nazwisk z pamięci.
- Wiele opisów pochodzi z tekstów galeryjnych (promocyjnych). Szczegóły procesu Denzlera warto potwierdzić w katalogu Opera Gallery.

---

## 3. Techniki dla każdego widocznego elementu (stills i animacja)

### Takeaway
Każdy element ref02 da się odtworzyć dostępnymi narzędziami. Pixel stretch robi się w Photoshopie (Single Row/Column Marquee + Free Transform) albo w AE (aescripts Pixel Stretch). Pixel sorting robi się w ASDFPixelSort/Processing albo przez Pixel Sorter 3 w AE. Prawdziwą korupcję danych daje databending w Audacity (BMP/TIFF jako Raw Data), a datamosh powstaje przez usunięcie I-frame’ów w Avidemux. Kolaż UI i czarne maski to zwykły compositing. Malarskość dodaje się na końcu: domalówki cyfrowe albo wydruk, malowanie i ponowny skan.

### Cited Findings
**Pixel stretch (niebo, pionowe smugi; poziome belki):**
- Photoshop: zaznacz pasek 1 px narzędziem Single Column (lub Single Row) Marquee, skopiuj na nową warstwę, Ctrl/Cmd+T i rozciągnij, trzymając stałą wysokość lub szerokość. Wygaszanie maską z gradientem. Wariant Phlearn: trzy warstwy (oryginał, warstwa efektu, kopia obiektu na wierzchu) — [Phlearn](https://phlearn.com/tutorial/how-to-create-a-stretch-effect-in-photoshop/); [Tuts+](https://design.tutsplus.com/tutorials/how-to-create-a-pixel-stretch-in-photoshop--cms-39408); [Digital Photography School](https://digital-photography-school.com/pixel-stretching-photoshop/)
- Przy swobodnym przeciąganiu zmienia się też drugi wymiar, więc trzeba ograniczyć transformację do jednej osi — [Skillshare, Tim Wilson](https://www.skillshare.com/en/classes/easily-make-this-colour-trail-using-pixel-stretch-effect-from-a-photo-in-adobe-photoshop/1657440118)
- After Effects / Premiere: plugin **Pixel Stretch** (aescripts) rozciąga piksele nieliniowo, z dokładnością subpikselową, według krzywej luminancji albo warstwy sterującej, w kierunkach ortogonalnych. Pokrewny **Pixel Melt** symuluje niezależne rozciąganie i przemieszczanie pikseli — [aescripts Pixel Stretch](https://aescripts.com/pixel-stretch/); [aescripts, kategoria distortion](https://aescripts.com/premiere-pro/image/distortion/)

**Pixel sorting (łąka: pionowe „przeciągnięte” trawy i kwiaty, strefy przy prawej krawędzi):**
- `kimasendorf/ASDFPixelSort`: skrypt Processing sortujący fragmenty pikseli. Istnieją porty (np. crate Rust `asdf-pixel-sort`) oraz narzędzia do wideo (`DavidMcLaughlin208/PixelSorting`). Na forum Processing jest wątek o przerabianiu skryptu do wsadowego przetwarzania folderu obrazów, czyli sekwencji klatek — [Trendshift](https://trendshift.io/repositories/105179); [GitHub DavidMcLaughlin208](https://github.com/DavidMcLaughlin208/PixelSorting); [forum Processing](https://forum.processing.org/one/topic/attempting-to-modify-kim-asendorf-s-asdfpixelsort)
- AE/Premiere: **Pixel Sorter 3** (aescripts), dostępny też dla Nuke i DaVinci Resolve — [aescripts, pixelation](https://aescripts.com/after-effects/image/pixelation/) **[snippet; ceny i wersje do sprawdzenia]**

**Databending (prawdziwa korupcja danych):**
- Audacity: File > Import > Raw Data, kodowanie A-Law, Little-endian. Nie ruszać pierwszych i ostatnich ok. 5 s (nagłówek pliku). Nałożyć efekty (echo, reverse itp.), unikać efektów wydłużających plik. Eksport: Other uncompressed, Header RAW (header-less), A-Law. Lepiej działa na BMP/TIFF, bo JPEG częściej „pęka” całkowicie. Tutorial powstał dla Audacity 1.3.12, więc menu w obecnych wersjach mogą się różnić — [hellocatfood, Databending using Audacity](https://www.hellocatfood.com/databending-using-audacity/); [Smith College](https://sites.smith.edu/project-resources/?p=2822)
- Alternatywa: ImageMagick i surowe dane 16-bit little-endian; inne ustawienia (np. grayscale, Unsigned Long) bywają lepsze — [celesteh.com](https://www.celesteh.com/blog/?p=27); [GIMP forum](https://www.gimp-forum.net/Thread-databending-and-raw-import-settings)
- Hex-edycja JPEG: **nie znalazłem w tej sesji dobrego źródła.** Standardowa praktyka (edycja bajtów w danych obrazu, za nagłówkiem, w edytorze hex) jest powszechnie znana, ale tu niezweryfikowana. Patrz Gaps.

**Datamosh (do ruchu: „zlewanie” się ujęć przy pochłanianiu):**
- Avidemux: usunąć wszystkie I-frame’y poza pierwszym. Ustawienia x264: Max consecutive B-frames = 0, I-frame min = 0, max = 999. Nawigacja po I-frame’ach strzałką, zaznaczanie A/B, Delete. Nie włączać Smart Copy. Zalecany zapis do AVI. Starsze tutoriale dotyczą Avidemux 2.5.4; dla 2.7.0 opisano obejście — [FLOSS Manuals](https://archive.flossmanuals.net/a-look-at-open-video/encoding-explained); [Lonestar College](https://nhresearch.lonestar.edu/FreeVideoEditing/MakingWithAvidemux); [Born Digital](https://borndigital.hotglue.me/datamoshtutorial/); [hellocatfood 2.7.0](https://www.hellocatfood.com/tag/2-7-0/)
- AE: plugin **Datamosh 2** (aescripts), datamosh bez ręcznego cięcia I-frame’ów — [aescripts Datamosh](https://aescripts.com/datamosh)
- ffmpeg: **nie znalazłem zweryfikowanej receptury** w tej sesji (wątek VideoHelp dotyczy automatyzacji usuwania I-frame’ów) — [VideoHelp](https://forum.videohelp.com/threads/404025-Removing-I-frames-programmatically-(automatic-workflow))

**Real-time / procedural (TouchDesigner):**
- Derivative ma tutoriale: pseudo pixel sorting tylko na TOP-ach i pętli Feedback; sesję „glitches, pixel sorting and data moshing” (prawdziwy i udawany sorting, GLSL); feedback w postprocessingu dla efektu „buforowania” — [Derivative, pixel sort](https://derivative.ca/community-post/tutorial/pixel-sorting/62656); [Derivative, glitches/pixel sorting/data moshing](https://derivative.ca/community-post/tutorial/glitches-pixel-sorting-and-data-moshing/64888); [Derivative, feedback post-processing](https://derivative.ca/community-post/tutorial/touchdesigner-glitch-feedback-post-processing/73573)

**Ręczne / mieszane:**
- Denzler: farba ciągnięta szpachlą przed wyschnięciem to analogowy odpowiednik stretchu — [Creative Boom](https://www.creativeboom.com/inspiration/human-perspectives-andy-denzlers-glitched-paintings-of-people-in-their-intimate-moments)
- Golareh: wydruk lub przeniesienie cyfrowego glitcha na płótno, potem impasto — [Singulart](https://www.singulart.com/en/artworks/golareh-red-baggage-1262207)

### Inferences
- **Kolaż UI** (dół kadru): screenshoty z własnego komputera (terminal, Finder/Explorer, timeline programu do animacji, okna błędów), przycięte do prostokątów, z ograniczoną paletą (czerń, szarość, jeden niebieski, jeden zielony akcent, jak w ref02). Tryby mieszania Normal/Multiply. Bardziej autorska wersja: UI z własnego workflow filmu (timeline AE, okno renderu), czyli medium pokazuje samo siebie. To moja propozycja, bez źródła.
- **Czarne płaszczyzny**: zwykłe maski wektorowe lub kształty wypełnione #000 bez antyaliasingu. W filmie to oczywiste „ślady kostki”: czerń, która zjada kadr. Fabularnie najważniejszy element ref02.
- **Malarskość**: Procreate/Photoshop (pędzle z teksturą, „krople”, zacieki na granicy nieba i drzew) albo fizycznie: wydruk na papierze lub płótnie, gwasz, akryl lub tusz, skan albo fotografia kopii w stałym świetle.

### Gaps
- Brak zweryfikowanego źródła dla: hex-edycji JPEG, datamoshu w ffmpeg, aplikacji mobilnych do pixel sortingu. Narzędzia trzeba sprawdzić przed użyciem.

---

## 4. Spójność w animacji (temporal coherence)

### Takeaway
W ruchu ten styl „żyje” albo „migocze” w zależności od tego, ile parametrów zmienia się z klatki na klatkę. Bezpieczny workflow: warstwowy compositing (baza / stretch / sorting / UI / czarne maski / domalówki). Każda warstwa ma osobny „klatkaż”: baza na jedynkach lub dwójkach, glitch trzymany na dwójkach lub trójkach i przeskakujący, malarskie domalówki tylko na kluczowych klatkach lub zatrzymaniach.

### Cited Findings
- Narzędzia z warstwą sterującą (Pixel Stretch: luminancja albo „input layer”) pozwalają animować maskę sterującą zamiast parametrów globalnych. Daje to kontrolę nad tym, gdzie i kiedy pojawia się stretch — [aescripts Pixel Stretch](https://aescripts.com/pixel-stretch/)
- ASDFPixelSort da się przerobić na przetwarzanie wsadowe całego folderu klatek; istnieją też narzędzia do pixel sortingu wideo — [forum Processing](https://forum.processing.org/one/topic/attempting-to-modify-kim-asendorf-s-asdfpixelsort); [GitHub DavidMcLaughlin208](https://github.com/DavidMcLaughlin208/PixelSorting)
- TouchDesigner pozwala na pixel sorting i datamosh w czasie rzeczywistym przez Feedback TOP i GLSL. Można więc „grać” glitch na żywo i nagrywać wynik — [Derivative](https://derivative.ca/community-post/tutorial/glitches-pixel-sorting-and-data-moshing/64888)
- Model „ręka kopiuje glitch z projekcji” (malarz malujący na płótnie, na które rzutowano databentowe wideo) da się zaadaptować do rotoskopii: projekcja albo podkład glitcha i ręczne malowanie klatka po klatce — [hellocatfood](https://hellocatfood.com/blog/preserving-the-glitch/) **[snippet]**

### Inferences
- **Procedural vs hand-placed:** algorytmiczny sorting lub stretch na każdej klatce migocze (progi jasności zmieniają się od ziarna i ruchu). Rozwiązania: (a) stabilizacja bazy i zablokowanie progu, (b) **hold**: generować glitch co 2–4 klatki i trzymać, (c) ręcznie wybrane kluczowe „stany zepsucia” (jak selekcja pasów u Richtera) przełączane twardym cięciem.
- **Rotoskopowana korupcja:** wygenerować sekwencję glitcha cyfrowo, wydrukować co n-tą klatkę, domalować farbą, zeskanować i wstawić między klatki cyfrowe. Każdy „błąd” ma wtedy ślad ręki, a migotanie materii (boiling) staje się środkiem wyrazu. Pracochłonne, więc tylko dla kilku kluczowych ujęć.
- **Kolejność warstw (propozycja):** 1) baza (zdjęcie lub animacja świata codzienności), 2) stretch (pionowy dla nieba, poziome belki jako „cięcia”), 3) sorting (łąka), 4) UI (dół), 5) czarne maski (kostka), 6) domalówki i tekstura papieru. Maski czerni najlepiej animować **na dwójkach lub trójkach i skokowo**, jako „zjadanie” bez płynnego tweenu. To zgodne z narracją o odbieraniu klatkażu.
- **Dramaturgia efektu:** natężenie glitcha jako krzywa do Malewicza. Najpierw pojedyncze belki, potem stretch nieba, potem sorting, potem UI, które wychodzi spod obrazu (świat okazuje się „oknem programu”), na końcu czarne płaszczyzny scalają się w kwadrat.

### Gaps
- Brak źródeł opisujących wprost temporal coherence w animacji glitchowej (filmy, making-ofy). Te wnioski wynikają z logiki narzędzi i praktyki animacyjnej. Warto dobrać case study, np. teledyski z datamoshem.

---

## 5. Kąt teoretyczny: pure glitch vs glitch-alike vs glitch malowany ręcznie. Czym jest ref02 i co by znaczyło w filmie?

### Takeaway
Iman Moradi (2004) odróżnia **pure glitch** (przypadkowy, znaleziony, prawdziwy) od **glitch-alike** (zamierzony, zaprojektowany, sztuczny). Rosa Menkman (2010/2011) uznaje ten podział za zbyt powierzchowny i definiuje glitch jako „(actual and/or simulated) break”, czyli obejmuje też symulację. Ref02 to niemal na pewno **glitch-alike** (zaprojektowany). Jego status w osi ręka–maszyna–AI jest niepewny, i to jest argument do pracy.

### Cited Findings
- Moradi, „Glitch Aesthetics” (2004, praca licencjacka, University of Huddersfield), uchodzi za pierwszą akademicką pracę o glitchu. Tabela: pure glitch = accidental / found / real; glitch-alike = deliberate / designed / artificial — [Texto Digital, UFSC 2015](https://periodicos.ufsc.br/index.php/textodigital/article/download/1807-9288.2015v11n1p315/29781/132389); [CEUR-WS Vol-2719](https://ceur-ws.org/Vol-2719/paper4.pdf) **[snippety; oryginału pracy Moradiego nie znaleziono]**
- Moradi współredagował „Glitch: Designing Imperfection” (2009) — [Texto Digital, UFSC](https://periodicos.ufsc.br/index.php/textodigital/article/download/1807-9288.2015v11n1p315/29781/132389) **[snippet]**
- Menkman, „Glitch Studies Manifesto” (styczeń 2010, Video Vortex Reader II), włączony do „The Glitch Moment(um)” (2011, INC Network Notebooks). Glitch jako sprzeciw wobec utopii „bezszwowego” medium. Poszukiwanie kanału bez szumu nazywa „regrettable, ill-fated dogma”. Typologia artefaktów: kompresja, feedback, glitch — [ISEA archive](https://www.isea-symposium-archives.org/?p=49199); [CreativeApplications, recenzja G.J. Smitha](https://www.creativeapplications.net/review/the-glitch-momentum-by-rosa-menkman-review-by-greg-j-smith) **[snippety]**
- Menkman (2011): glitch to „(actual and/or simulated) break from an expected or conventional flow of information or meaning within (digital) communication systems that results in a perceived accident or error” (s. 9). Podział Moradiego uznaje za „too superficial” — [CEUR-WS Vol-2719](https://ceur-ws.org/Vol-2719/paper4.pdf) **[cytat z drugiej ręki; zweryfikować w PDF INC]**
- Krytyka manifestu (2012) wskazuje, że Menkman domaga się krytycznej uwagi wobec estetyzacji glitchy w standardowym designie. Nie znalazłem w jej tekstach frazy „domesticated glitch” — [Masters of Media, UvA](https://mastersofmedia.hum.uva.nl/2012/02/glitchno_glitch) **[snippet]**
- Richter opisuje przypadek jako podstawę pracy, a artystę jako tego, kto przypadek formuje i wykorzystuje — [Marian Goodman](https://www.mariangoodman.com/exhibitions/102-gerhard-richter-painting-2012/) **[snippet]**

### Inferences
- **Ref02 = glitch-alike.** Kompozycja jest zbyt „ułożona” jak na pure glitch. Jeśli to obraz AI, mamy czwartą kategorię, której Moradi (2004) nie mógł przewidzieć: **glitch-alike generowany statystycznie**. Model naśladuje wygląd błędu, sam nie popełniając błędu technicznego. To mocny punkt do pracy: AI produkuje „błąd bez błędu”.
- **Znaczenie każdej strategii w filmie:**
  - *Pure glitch* (databending, datamosh, prawdziwa korupcja plików świata codzienności): kostka **dosłownie psuje dane**. Uczciwe wobec tematu „zaniku materialności medium”, ale wynik jest mało sterowalny.
  - *Glitch-alike* (pluginy, stretch w PS/AE, TouchDesigner): kontrola i czytelność, ale to „glitch jako preset”, czyli dokładnie ta estetyzacja, którą krytykuje Menkman. W filmie o pochłanianiu przez system ma to sens: pochłanianie jest **zaprojektowane**, więc kostka to design, nie wypadek.
  - *Glitch malowany ręcznie* (Denzler, Besemer, rotoskopia korupcji): ręka imituje maszynę. W filmie to gest **oporu albo żałoby**: człowiek przerysowuje błąd, żeby go oswoić. Naturalnie prowadzi do Malewicza, bo Czarny kwadrat też jest **malowany**, nie generowany.
- **Propozycja dramaturgiczna:** przejść przez wszystkie trzy porządki: najpierw pure glitch (świat realny się psuje), potem glitch-alike (system przejmuje, UI wychodzi na wierzch), na końcu ręcznie malowana czerń (ręka powtarza gest Malewicza). Postać chodząca po czarnej powierzchni to zamieszkanie w obrazie zrobionym ręką.

### Gaps
- Nie udało się pobrać pełnego tekstu „The Glitch Moment(um)” (networkcultures.org był niedostępny z tego środowiska). Cytaty z s. 9 i fragment o „too superficial” trzeba zweryfikować w oryginalnym PDF przed cytowaniem w pracy.
- Oryginał pracy Moradiego (2004) jest niedostępny online. Tabela pochodzi z artykułu wtórnego (UFSC 2015).

---

### Podsumowanie A: rozbiór referencji element po elemencie → technika
(obserwacja wizualna + techniki ze źródeł powyżej)

| Element ref02 | Co widać | Technika cyfrowa (still) | W animacji | Wersja ręczna / mieszana |
|---|---|---|---|---|
| Niebo, górna 1/4 | pionowe niebiesko-białe smugi z plamami i „kleksami” w środku | Pixel stretch: Single Row Marquee z rzędu pikseli tuż nad drzewami, Free Transform w pionie. Plamy domalować albo użyć Pixel Stretch / Pixel Sorter z maską | aescripts Pixel Stretch sterowany warstwą luminancji; hold na 2–3 klatki | wydruk + akryl i gwasz ciągnięty pionowo pędzlem płaskim lub szpachlą (jak Denzler, ale pionowo) |
| Pionowy biały pas w osi kadru (od nieba w dół) | jasna kolumna przecinająca cały obraz | stretch jednej kolumny (Single Column) w pionie, maska | statyczny „zarysowany” pas, czasem przesuwany skokowo | biała farba kryjąca na wydruku |
| Poziome belki (niebieskie, czarne, białe), prawa góra i środek | cienkie, ostre paski z gradientem na końcu | Single Row Marquee + stretch w poziomie, ewentualnie gradient w masce | wjazdy skokowe 1–3 klatki, jako „cięcia” | taśma maskująca + wałek, potem skan |
| Linia horyzontu nad drzewami | błękitna, „rozlana”, ziarnista strefa | domalówka pędzlem z teksturą (Procreate/PS), ewentualnie databending fragmentu | trzymana jako tekstura (boiling co 2–3 klatki) | farba kryjąca, zacieki, sucha szczotka |
| Drzewa jako czarna masa | sylwetka bez detalu, krawędź poszarpana | Levels/Threshold na zdjęciu + ręczna maska | czerń „rośnie” skokowo (kostka) | tusz lub czarny akryl |
| Łąka z kwiatami | czytelne kwiaty, trawy przeciągnięte w pionie | pixel sorting (ASDFPixelSort, próg jasności, kierunek pionowy) | Pixel Sorter 3 w AE albo TouchDesigner; zablokować próg, hold | domalowane kwiaty (czerwień, biel) na wydruku sortu, by przywrócić „rękę” |
| Kolorowy pionowy „prążek” przy prawej krawędzi | wielobarwna kolumna, jak uszkodzony blok | databending (Audacity) albo zkorumpowany JPEG, wycięty i wklejony | podmiana co kilka klatek (cykl 3–4 wariantów) | — |
| Dół: panele UI, siatki, miniatury, linie tekstu | prostokątne screenshoty, pseudo-tekst, ciemne siatki | kolaż screenshotów (własny terminal, timeline, okna błędów) w prostokątach, paleta ograniczona | UI „wysuwa się” spod obrazu; tekst może przewijać się jak log | wydruk screenshotów, cięcie, klejenie (analogowy kolaż), skan |
| Duże czarne prostokąty na dole | płaska czerń bez tekstury | kształt #000 bez antyaliasu | **kluczowe dla fabuły**: czerń zjada kadr skokowo, na dwójkach lub trójkach | czarny akryl lub papier |
| Całość: faktura | malarska, lekko „wydrukowana” | nakładka tekstury papieru lub płótna (Multiply) | stała tekstura + subtelne boiling | wydruk–malowanie–skan |

### Podsumowanie B: rekomendowane workflow dla filmu (2–3)

**Workflow 1: „Cyfrowy kompozyt warstwowy” (AE, główny, sterowalny)**
1. Baza: ujęcia codzienności (foto, wideo albo animacja 3D), stabilizowane.
2. Warstwy w AE: Pixel Stretch (aescripts) z animowaną maską lub warstwą sterującą → Pixel Sorter 3 dla łąki → belki ze stretchu (pre-renderowane w PS jako PNG) → UI z własnych screenshotów → czarne maski kostki.
3. Glitch renderowany i trzymany na dwójkach lub trójkach (Posterize Time na prekompozycjach glitchowych). Baza na jedynkach, dopóki kostka „nie zabierze klatkażu”, potem także baza schodzi na dwójki, trójki, aż do stopklatki.
4. Plusy: kontrola i powtarzalność. Minusy: glitch-alike „z presetu” (trzeba to świadomie skomentować w pracy).

**Workflow 2: „Prawdziwa korupcja → selekcja” (pure glitch + kuratorstwo à la Richter)**
1. Eksport sekwencji klatek BMP/TIFF → databending wsadowy (Audacity / ImageMagick) albo datamosh ujęć w Avidemux (bez Smart Copy, AVI), ewentualnie Datamosh 2 w AE.
2. Z wyników wybrać ręcznie kilka „stanów zepsucia”, jak selekcję pasów u Richtera, i montować je twardo, w rytmie, zamiast puszczać ciągłą korupcję.
3. Kompozycję uzupełnić czarnymi maskami (kostka) w AE.
4. Plusy: autentyczny błąd, zgodny z tezą o materialności medium. Minusy: mało przewidywalny, wymaga wielu prób.

**Workflow 3: „Ręka po maszynie” (hybryda analogowa dla kluczowych ujęć i finału)**
1. Wygenerować glitchowane klatki (Workflow 1 lub 2), wydrukować co 2.–4. klatkę na papierze matowym w stałym formacie (rejestracja: punkty pasera lub zszywacz animacyjny).
2. Domalować: gwasz, akryl lub tusz (smugi szpachlą jak Denzler, czerń kostki pędzlem), zeskanować w stałych ustawieniach.
3. Wstawić jako held frames (na trójkach i czwórkach) albo przeplatać z czystymi klatkami cyfrowymi, żeby ręka i maszyna wymieniały się w kadrze.
4. Finał: czarny kwadrat **namalowany fizycznie** i zeskanowany. Kostka (cyfrowa) kończy się obrazem malarskim (Malewicz), co zamyka tezę ręka vs maszyna/AI.
5. Opcjonalnie TouchDesigner do „grania” glitcha na żywo z projekcją na kartkę, malowania po projekcji i fotografowania klatek (wariant opisanego performansu z hellocatfood).
