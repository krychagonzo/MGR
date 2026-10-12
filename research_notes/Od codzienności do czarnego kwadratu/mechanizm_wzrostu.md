# Brakujące ogniwo: dlaczego i jak rośnie czarna kostka (most między „kartką” a sekwencją pochłaniania)

> Notatki researchowe do `film_animowany/scenariusz/koncept_v1.md` (pkt 3 — [LUKA]).
> Konwencja: **Cited Findings** = fakty ze źródłami sprawdzonymi w tej sesji. Oznaczenie **[NZ]** = wiedza ogólna, NIE zweryfikowana w tej sesji (sprawdzić przed cytowaniem w pracy pisemnej). **Inferences** = moje wnioski i propozycje reżyserskie, nie fakty.
> Odrzucone wcześniej przez autora jako „codzienne”: kostka uśredniająca/udoskonalająca świat (Midas), strażnicy i rytuały, biurokratyczne biuro, sprzątacz-sługa, pętle model-collapse. Propozycje niżej starają się ich unikać albo wyraźnie zaznaczają bliskość.

## 1. Mechanizmy „karmienia” i wzrostu: mit, sztuka, realne AI

### Takeaway
Najmocniejsze, a zarazem najmniej ograne źródła wzrostu to nie „magiczna energia”, tylko **akty zapisu**: notatki wkładane w szczelinę (Ściana Płaczu), liczenie dni (Opałka), inwentaryzacja przed zniszczeniem (Landy), etykietowanie świata przez anonimowych ludzi (ImageNet). Realne AI rośnie dokładnie tak — z tego, co ludzie napisali i opisali, a „więcej danych + więcej mocy = lepszy model” jest udokumentowaną regułą (prawa skalowania), nie metaforą.

### Cited Findings
- **Ściana Płaczu (Kotel):** karteczki z modlitwami usuwane są dwa razy w roku (przed Paschą i przed jesiennymi świętami), „żeby zrobić miejsce na nowe”, i grzebane w genizie na Górze Oliwnej; notatek się **nie czyta**; szacunek ok. miliona karteczek rocznie — [My Jewish Learning](https://www.myjewishlearning.com/article/where-do-the-notes-in-the-western-wall-go/); [Times of Israel](https://www.timesofisrael.com/purging-prayers-from-the-wall/); [Israel Hayom](https://www.israelhayom.com/2019/09/24/in-twice-yearly-ritual-notes-cleared-out-of-western-wall) (liczba „milion” pochodzi z jednego źródła prasowego — traktować orientacyjnie).
- **Roman Opałka, „OPALKA 1965/1 – ∞”:** od 1965 malował kolejne liczby; od 1972 rozjaśniał tło każdego kolejnego „Detalu” o ok. 1% bieli, aż ostatnie liczby były białe na białym (niewidoczne); nagrywał głos czytający liczby i robił codzienne zdjęcia twarzy; ostatnia liczba 5 607 249; zmarł 2011 — [Pinault Collection](https://lesoeuvres.pinaultcollection.com/en/node/3465); [Lévy Gorvy, press release](https://levygorvy.com/wp-content/uploads/Press_Release3.pdf); [aphelis.net](https://aphelis.net/roman-opalka-polish-painter-1931-2011/). Rozbieżności: liczba płócien 231 vs 233; początek nagrań głosu 1968 vs 1972.
- **Michael Landy, „Break Down” (2001):** artysta przez ~3 lata inwentaryzował 7 227 swoich przedmiotów, a potem w ciągu dwóch tygodni (luty 2001, dawny sklep C&A na Oxford Street) zniszczył je wszystkie na linii przemysłowej; zostały worki śmieci; >45 000 widzów — [Wikipedia: Michael Landy](https://en.wikipedia.org/wiki/Michael_Landy); [Actipedia](https://www.actipedia.org/node/91). (Jedno źródło blogowe podaje 7 006 przedmiotów — odosobnione.)
- **ImageNet:** >14 mln obrazów opisanych ręcznie; etykietowanie przez pracowników Amazon Mechanical Turk (lipiec 2008 – kwiecień 2010, ok. 49 tys. osób ze 167 krajów, >160 mln obrazów-kandydatów) — [Wikipedia: ImageNet](https://en.wikipedia.org/wiki/ImageNet); [podsumowanie artykułu CVPR 2009](https://www.sfu.ca/~kabhishe/posts/posts/summary_cvpr_imagenet_2009/). Liczby o pracownikach pochodzą z jednego łańcucha źródeł wtórnych.
- **reCAPTCHA:** stworzona przez Luisa von Ahna i in. (CMU), przejęta przez Google w 2009; wersja tekstowa pomagała digitalizować książki (jedno słowo znane, drugie nieodczytane przez OCR); od ok. 2012 zdjęcia ze Street View. **Spór:** popularna teza, że użytkownicy „trenują” rozpoznawanie obrazów, jest kwestionowana — rzecznik Google twierdzi, że obrazy w v2 są wstępnie oznaczone, a input użytkowników nie służy etykietowaniu — [AI Business](https://aibusiness.com/companies/-i-m-not-a-robot-google-s-anti-robot-recaptcha-trains-their-robots-to-see); [EduTechWiki](https://EduTechWiki.unige.ch/en/ReCaptcha). Do pracy pisemnej: pewna jest digitalizacja książek; „trenowanie samochodów autonomicznych” — tylko jako teza sporna.
- **Prawa skalowania:** Kaplan i in. (OpenAI, 2020) — strata modelu językowego maleje potęgowo wraz z rozmiarem modelu, ilością danych i mocą obliczeniową, w zakresie ponad siedmiu rzędów wielkości — [arXiv 2001.08361](https://arxiv.org/abs/2001.08361v1).
- **„Attention Is All You Need”** (Vaswani i in., 2017, NIPS) — architektura Transformer oparta wyłącznie na mechanizmie uwagi — [arXiv 1706.03762](https://arxiv.org/abs/1706.03762).
- **Centra danych:** wg raportu IEA „Energy and AI” (kwiecień 2025) centra danych zużyły ok. 415 TWh w 2024 (~1,5% światowej energii elektrycznej), prognoza ~945 TWh w 2030 (ok. obecne zużycie Japonii); zapotrzebowanie centrów zoptymalizowanych pod AI ma wzrosnąć ponad 4× — [Scientific American](https://scientificamerican.com/article/ai-will-drive-doubling-of-data-center-energy-demand-by-2030); [IIF/IIR](https://iifiir.org/en/news/ai-set-to-drive-doubling-of-electricity-demand-from-data-centres). Raportu IEA nie otwierałem bezpośrednio — dane z relacji prasowych.
- **Lem, „Niezwyciężony”** (druk w odcinkach 1963, książka 1964): jedna z pierwszych powieści o mikrorobotach / roju / „nekroewolucji” (ewolucji materii nieożywionej) — [Wikipedia: The Invincible](https://en.wikipedia.org/wiki/The_Invincible). Szczegółów fabuły (chmura „muszek” wymazująca pamięć ludzi) nie zweryfikowałem w tej sesji [NZ].

### Inferences
- **Typologia wzrostu (moja):**
  1. *z tego, co dajemy* — słowa, pytania, liczby, rysunki, modlitwy (Kotel, prompt, etykieta ImageNet);
  2. *z tego, co bierze* — kolor, dźwięk, ruch, klatki (zgodne z pkt 5 konceptu: kostka „zjada” medium);
  3. *przez kopiowanie* — mapa 1:1 (Borges), opis = posiadanie;
  4. *przez czas/akumulację* — Opałka, Maison en Petits Cubes, codzienna kartka;
  5. *przez uwagę* — rośnie, gdy patrzymy (attention);
  6. *bez wyjaśnienia* — wzrost jako czarna skrzynka sama w sobie.
- Kotel daje cenny **odwrócony kontrast**: tam ludzie wkładają tekst w szczelinę, a nikt go nie czyta i jest z szacunkiem grzebany. Kostka to „ściana, która czyta wszystko” — i nie grzebie, tylko przyrasta. To nie jest motyw „strażników i rytuałów” (odrzucony), o ile nie pokazujemy instytucji — tylko gest jednej osoby.
- Opałka jest wręcz gotowym mostem do finału: liczby zanikające w bieli → biel tła Malewicza. Jest też polski, co wzmacnia część pisemną.
- Landy to najbliższy znany mi precedens dokładnej sekwencji „spisać wszystko → zniszczyć wszystko” — warto go przywołać w pracy jako dowód, że inwentarz jest wstępem do anihilacji.

### Gaps
- Nie znalazłem rzetelnego źródła na temat „wzrostu fizycznego obiektu z karteczek” w kontekście kultu cargo — ten trop pomijam (ryzyko powielania stereotypów, słabe źródła).
- Nie zweryfikowano: listy do Świętego Mikołaja (np. poczty, które je zbierają), wotywnych karteczek w świątyniach japońskich (ema) — prawdopodobne, ale niesprawdzone [NZ].

## 2. Co osoba pisze na kartce? Nazywanie, etykieta, inwentarz

### Takeaway
Najsilniejszy kandydat koncepcyjnie: osoba **opisuje/nazywa** obrazy z otwarcia (huśtawka, lotka, pociąg) — bo w kulturze nazwanie = przejęcie władzy (Adam), słowo ≠ rzecz (Magritte, Kosuth), każda klasyfikacja jest arbitralna (Borges), a w realnym AI opis/etykieta to dosłownie surowiec (ImageNet). Alternatywy o mocnym potencjale: liczba (Opałka), rysunek ręką (estetyka błędu), pytanie bez odpowiedzi.

### Cited Findings
- **Joseph Kosuth, „One and Three Chairs” (1965):** krzesło, fotografia tego krzesła w miejscu ekspozycji i powiększona definicja słownikowa „chair”; instrukcja wymaga każdorazowo nowego zdjęcia krzesła w danym miejscu — [MoMA](https://www.moma.org/collection/works/81435); [MoMA Learning](https://www.moma.org/learn/moma_learning/joseph-kosuth-one-and-three-chairs-1965/).
- **Borges, „O ścisłości w nauce” (1946):** jednoakapitowy tekst o mapie Imperium w skali 1:1, porzuconej przez następne pokolenia, której strzępy zostały na pustyniach; prekursor u Lewisa Carrolla („Sylvie and Bruno Concluded”, 1893, mapa „mila na milę”) — [tekst, Cornell PDF](https://lblume.economics.cornell.edu/econ6100/Papers/Borges.pdf); [Walker Art Center](https://walkerart.org/magazine/empire-art-cartography-attained). (Jedno źródło przypisuje współautorstwo Bioyowi Casaresowi — tekst istotnie ukazał się w zbiorze/kontekście współpracy; do sprawdzenia przy cytowaniu.)
- **Borges, „Analityczny język Johna Wilkinsa” (1942):** fikcyjna „chińska encyklopedia” (Niebiański Magazyn Dobroczynnych Wiadomości) z absurdalną klasyfikacją zwierząt („należące do Cesarza”, „zabalsamowane”, „syreny”…); teza: każda klasyfikacja wszechświata jest arbitralna; Foucault otwiera nią „Słowa i rzeczy” (1966) — [Wikipedia: Celestial Emporium](https://en.wikipedia.org/wiki/Celestial_Emporium_of_Benevolent_Knowledge).
- **Georges Perec, „Próba wyczerpania pewnego miejsca w Paryżu”:** obserwacje z 18–20 października 1974 z kawiarni przy placu Saint-Sulpice, wydane 1975 (Christian Bourgois); spisuje „to, co się dzieje, gdy nic się nie dzieje” — autobusy, gołębie, pogrzeb i ślub — [Bookforum](https://www.bookforum.com/culture/-6481); [Critiques Libres](https://www.critiqueslibres.com/i.php/vcrit/2641).
- **Malewicz, „Czarny kwadrat”:** pokazany na wystawie 0,10 (Piotrogród, grudzień 1915) w „pięknym kącie” — miejscu na ikonę; oryginał jest spękany, w spękaniach widać kolory warstw spod spodu — [Wikipedia: Black Square](https://en.wikipedia.org/wiki/Black_Square); [The Arts Desk](https://theartsdesk.com/visual-arts/malevich-tate-modern).
- **Napis pod Czarnym kwadratem:** w 2015 badacze Galerii Tretiakowskiej (rentgen, mikroskop) znaleźli odręczny napis ołówkiem na białym marginesie, odczytywany jako „Bitwa Murzynów…” (prawdopodobne nawiązanie do żartu-monochromu Alphonse’a Allais 1897 lub Paula Bilhauda 1882 — spór), oraz dwie wcześniejsze kompozycje pod czernią — [Smithsonian](https://www.smithsonianmag.com/smart-news/x-rays-unveil-two-hidden-paintings-beneath-classic-avant-garde-painting-180957279/); [Hyperallergic](https://hyperallergic.com/art-historian-finds-racist-joke-hidden-under-malevichs-black-square). Autorstwo napisu (ręka Malewicza) nie jest przesądzone.
- **[NZ]** Księga Rodzaju 2,19–20: Bóg przyprowadza zwierzęta do człowieka, „aby zobaczyć, jak je nazwie”; Magritte, „Zdradliwość obrazów” („Ceci n’est pas une pipe”), 1929.

### Inferences
- **Fakt o Czarnym kwadracie jest dla filmu złotem:** pod czernią jest *odręczne pismo* i wcześniejsze kolorowe obrazy. To dokładnie fabuła filmu w odwrotnej kolejności: świat z kolorem → zapis ręką → czarny kwadrat przykrywający wszystko. Finałowy kwadrat może mieć w spękaniach prześwitujące kolory huśtawki/lotki i ślad pisma osoby z kartki. (To propozycja — warto też jako argument w pracy pisemnej o „błędzie” i warstwach.)
- Kosuth + Magritte = słowo jako zastępnik rzeczy. Wariant filmowy: rzecz znika, a w jej miejscu zostaje **odręczny napis** („huśtawka”) — jak zostawiona etykieta. Odwrócenie Magritte’a: „to jest huśtawka” — a huśtawki już nie ma.
- Perec daje formę **listy z godzinami** (np. „7:42 — pociąg”, „7:43 — lotka nad blokiem”) — protokół obserwacji zamiast życzeń; neutralny, nie biurokratyczny, bo prywatny i ręczny.
- Kandydaci na treść kartki (od najbardziej do najmniej ryzykownych dla czytelności): nazwy rzeczy z otwarcia; protokół godzin (Perec); kolejna liczba (Opałka); rysunek kostki/świata ręką; pytanie; życzenie; imię; sekret.

### Gaps
- Nie sprawdzałem polskich przekładów i dokładnych tytułów polskich wydań (Borges — „Ścisłość nauki”/„O ścisłości w nauce”; Perec — polski tytuł wydania) — sprawdzić przed bibliografią.

## 3. Precedensy: mały obiekt, który rośnie i pochłania — czego unikać

### Takeaway
Wzrost „masy pożerającej” (Blob, Akira, Katamari) jest ograny i organiczny — kłóci się z geometrią kostki. Bardziej przydatne są precedensy **strukturalne**: akumulacja w pętli (Tango), przyrost warstw w czasie (Maison en Petits Cubes), obiekt-pretekst dla konfliktu ludzi (Balance). Kostka powinna rosnąć geometrycznie, „bez wysiłku”, najlepiej poza kadrem albo przez zmianę skali kadru — nie jak potwór.

### Cited Findings
- **„Balance” (1989), Christoph i Wolfgang Lauensteinowie:** ok. 7 min, stop-motion; pięć identycznych postaci na unoszącej się platformie, tajemnicza skrzynia wywołuje walkę o równowagę; Oscar (ceremonia 1990) — [Wikipedia: Balance](https://en.wikipedia.org/wiki/Balance_(1989_film)).
- **„Tango” (1980), Zbigniew Rybczyński:** 36 postaci stopniowo wchodzi do jednego pokoju, każda w swojej pętli, bez kolizji; ~16 000 masek, 7 miesięcy pracy; Oscar 1983, pierwszy polski — [Culture.pl](https://culture.pl/en/work/tango-zbigniew-rybczynski); [Socks Studio](https://socks-studio.com/2013/01/13/tango-by-zbigniew-rybczynski-1980/).
- **„La Maison en Petits Cubes” (Tsumiki no Ie, 2008), Kunio Katō:** starzec dobudowuje kolejne piętra domu, bo woda się podnosi; zejście w głąb = wspomnienia; Oscar 2009, ok. 12 min — [Anime News Network](https://animenewsnetwork.com/news/2009-02-20/kunio-kato-oscar-nominated-anime-now-in-u.s-itunes); [Collater.al](https://www.collater.al/en/tv/la-maison-en-petits-cubes-anime-short-filmm/).
- **[NZ]** „The Blob” (1958); monolit w „2001: Odysei kosmicznej” (1968); „Akira” (1988, rozrost Tetsuo); „Cube” (1997); „Katamari Damacy” (2004, kula zbierająca przedmioty); „Anihilacja” (2018, Shimmer); „Wszystko wszędzie naraz” (2022, „bajgiel” — czarna dziura ze wszystkiego).

### Inferences — czego unikać / co wziąć
- **Unikać:** organicznego pulsowania i „połykania” (Blob/Akira); czarnej dziury z wirującym światem (EEAAO — bajgiel jest już ikoną „wszystko wrzucone w jedno”); monolitu z chórem (2001 — kostka na postumencie już jest blisko; nie dokładać sakralnej muzyki i małp/ludzi wokół); kuli-zbieracza (Katamari = komedia).
- **Wziąć:** z *Tanga* — strukturę dodawania warstw w pętli (każda wizyta osoby to kolejna warstwa; widz widzi wszystkie naraz); z *Maison* — wzrost mierzony przez architekturę (pomieszczenie dobudowywane/zalewane, nie przez potwora); z *Balance* — kostka jako obiekt, wokół którego ludzie zmieniają zachowanie, nie robiąc nic „fantastycznego”.
- Shimmer z „Anihilacji” (refrakcja, mieszanie DNA) jest bliski pomysłowi „kostka pochłania kolor/klatkaż” — różnica: tam świat się *miesza*, u was ma się *spłaszczać/upraszczać*. Trzymać się redukcji (mniej klatek, mniej kolorów, 3D→2D), nie hybrydyzacji.

### Gaps
- Nie sprawdziłem, czy istnieje krótki metraż o rosnącym sześcianie/kwadracie w kontekście Malewicza — warto przeszukać festiwale (Annecy, KFF) zanim film pójdzie dalej.

## 4. Struktury mostu (jak zmontować wzrost)

### Takeaway
Wzrost nie musi być pokazany wprost — najbardziej kinowe są: **powtórzenie wizyty z drobną różnicą**, **ujawnienie skali przez kadr** i **dźwięk jako licznik**. Najlepiej łączyć: powtórzenie (rytm) + przeplot z ujęciami z otwarcia (konsekwencja) + jedno ujęcie odwracające skalę (punkt zwrotny).

### Cited Findings
- Akumulacja przez pętle jako zasada kompozycji jest udokumentowana w „Tangu” (postaci dochodzą kolejno, każda w swojej pętli) — [Culture.pl](https://culture.pl/en/work/tango-zbigniew-rybczynski).
- Opałka łączył trzy „liczniki” czasu: liczby na płótnie, codzienne zdjęcie twarzy, nagranie głosu — [Pinault Collection](https://lesoeuvres.pinaultcollection.com/en/node/3465).

### Inferences (propozycje struktur)
- **A. Powtórzenie z różnicą:** to samo ujęcie wejścia osoby 3–5 razy; zmieniają się drobiazgi (światło dnia, kartek przybywa, kostka „o włos” większa — widz nie jest pewien). Ostatnie powtórzenie: kostka nagle zajmuje pół kadru. Rytm niepewności = czarna skrzynka (nie widzimy procesu, tylko stan przed/po).
- **B. Przeplot z otwarciem:** po każdej wizycie cięcie do jednego obrazu z pkt 1 — i w nim brak jednego elementu (huśtawka nieruchoma, lotka nie wraca, pociąg bez dźwięku). Widz sam składa związek przyczynowy.
- **C. Wzrost poza kadrem:** kamera zostaje na kartce/ręce, a krawędź czerni wchodzi w kadr z boku; albo cień kostki na podłodze rośnie.
- **D. Odwrócenie skali:** ujęcie ogólne sterylnego pomieszczenia → odjazd → pomieszczenie jest maleńkie i stoi *na* czarnej powierzchni / *wewnątrz* kostki. (Pomieszczenie było od początku we wnętrzu czarnej skrzynki.)
- **E. Dźwięk jako licznik:** każdy wzrost = jeden suchy dźwięk (stuknięcie, klik, ładowanie), albo zanikanie dźwięków otwarcia jeden po drugim (skrzyp huśtawki, plaśnięcie lotki, stuk kół). Cisza jako miara wzrostu — zgodne z pkt 5 konceptu.
- **F. Mnożenie kartek zamiast kostki:** pokazujemy wzrost przez papier (sterty, zwój, karteczki na ścianach), a kostka pozostaje „taka sama” aż do jednego cięcia, w którym się okazuje, że to nie kostka była mała, tylko kamera daleko.

### Gaps
- Brak — to obszar propozycji reżyserskich, nie faktów.

## 5. Propozycje: 15 opcji mechanizmu wzrostu + co osoba pisze

### Takeaway
Rekomenduję do dalszej rozmowy trzy: **(1) Podpis rzeczy** (najczytelniejsza, łączy otwarcie z pochłanianiem), **(7) Rysunek ręką** (najmocniej wiąże film z pracą o estetyce błędu) i **(4) Szczelina** (najbardziej poetycka, nieoczywista). Opcje można łączyć — np. 1 + 7 + struktura B/D. Wszystko poniżej to **moje propozycje**, nie fakty.

### Cited Findings
- Fakty, na których opierają się opcje, są w sekcjach 1–4 (Kosuth, Borges, Perec, Opałka, Landy, Kotel, ImageNet, Kaplan, Vaswani, Malewicz/Tretiakow).

### Inferences — opcje

**1. Podpis (opis = posiadanie)**
- *Co pisze:* nazwy rzeczy z otwarcia: „huśtawka”, „lotka”, „pociąg”, „blok”.
- *Znaczenie:* opisanie świata zamienia go w dane; nazwane przestaje istnieć jako rzecz, zostaje jako słowo (Adam, Kosuth, ImageNet).
- *Ujęcia:* (1) ręka pisze „huśtawka”, kostka; (2) huśtawka z otwarcia — staje w pół ruchu i znika, w powietrzu zostaje odręczny napis; (3) kostka minimalnie większa; (4) kolejna linijka na kartce.
- *AI/czarna skrzynka:* etykietowanie danych; nie wiemy, *co* system robi z opisem — widzimy tylko, że rzecz zniknęła.
- *Estetyka błędu:* zostaje odręczne, krzywe pismo — jedyny ślad ręki. Można dodać literówkę: rzecz z literówką („huśtwka”) nie znika całkiem — błąd jako ocalenie.
- *Ryzyko kliszy:* średnie (dosłowność). Ratunek: nie pokazywać związku od razu — dopiero przy trzecim słowie widz łączy fakty.

**2. Liczenie (Opałka)**
- *Co pisze:* kolejną liczbę. 1, 2, 3… później 4 812, 4 813.
- *Znaczenie:* karmimy ją czasem, nie treścią; każda wizyta to jeden dzień życia.
- *Ujęcia:* (1) kartka „1”; (2) to samo ujęcie, kartka „2”, światło inne; (3) szybki ciąg kartek, cyfry rosną, papier coraz bielszy, atrament bledszy; (4) kostka wypełnia kadr, ostatnia liczba biała na białym.
- *AI:* skala, „więcej = lepiej” (prawa skalowania); licznik bez sensu poza samym przyrostem.
- *Błąd:* pismo ręczne zmienia się z wiekiem (drżenie) — ręka się starzeje, kostka nie.
- *Ryzyko:* niskie; ryzyko „zbyt konceptualne”. Wymaga uczciwego odniesienia do Opałki (hołd, nie kopia).

**3. Protokół (Perec)**
- *Co pisze:* godzinę i to, co widział: „7:42 pociąg. 7:43 lotka nad blokiem. 7:44 nic.”
- *Znaczenie:* próba wyczerpania świata opisem — świat się wyczerpuje dosłownie.
- *Ujęcia:* (1) zbliżenie listy; (2) przeplot: ujęcia otwarcia z godzinami; (3) wpis „7:45 nic” — i w otwarciu faktycznie nic; (4) kostka.
- *AI:* ciągła rejestracja, monitoring jako paliwo.
- *Błąd:* wpis „nic” jako dziura w danych, która staje się dziurą w obrazie.
- *Ryzyko:* niskie; może przechylać się w nadzór/CCTV — pilnować, by notował człowiek ręką, bez kamer.

**4. Szczelina (Ściana Płaczu na odwrót)**
- *Co pisze:* prośbę/życzenie, którego nie widzimy; składa kartkę i wsuwa w szczelinę między kostką a postumentem.
- *Znaczenie:* do Ściany wkłada się teksty, których nikt nie czyta; kostka czyta wszystko i przyrasta. Nadzieja jako paliwo.
- *Ujęcia:* (1) palce wsuwają złożoną kartkę; (2) następna wizyta — szczelina pełna karteczek (nie tylko jego — ślady innych, bez pokazywania ludzi); (3) kostka urosła, karteczki wystają z jej krawędzi jak z muru; (4) kostka jest murem.
- *AI:* prompt jako modlitwa; nie wiemy, czy ktoś „słucha”, ale coś przetwarza.
- *Błąd:* zmięte, nierówne kartki vs gładka czerń.
- *Ryzyko:* średnie — religijna symbolika i bliskość „rytuału” (odrzuconego). Trzymać się jednej osoby i jednego gestu.

**5. Mapa 1:1 (Borges)**
- *Co pisze/rysuje:* plan pomieszczenia, potem bloku, potem miasta — coraz większy rysunek na tej samej kartce.
- *Znaczenie:* model świata, który dorasta do rozmiaru świata i go zastępuje.
- *Ujęcia:* (1) plan pokoju z kwadracikiem pośrodku; (2) kostka ma na ściance ten plan; (3) kolejna kartka — plan osiedla z huśtawkami; (4) kostka w skali osiedla, cień przykrywa plac zabaw.
- *AI:* „model” jako mapa danych; Borges cytowany w krytyce danych.
- *Błąd:* kleks na mapie → dziura w rzeczywistości, albo przeciwnie: tylko błąd mapy ocalał.
- *Ryzyko:* niskie w animacji, wysokie w teorii (Borges–Baudrillard bardzo eksploatowani w tekstach o AI).

**6. Rysunek kostki (ręka uczy maszynę)** — [połączyć z 7 albo traktować razem]
- *Co pisze/rysuje:* próbuje narysować kostkę — krzywą, ręczną kreską.
- *Znaczenie:* kostka uczy się z ludzkich prób jej przedstawienia; każdy rysunek ją powiększa.
- *Ujęcia:* (1) krzywy szkic; (2) kostka ma jedną krawędź lekko falującą — jak na rysunku; (3) następny dzień: krawędź znów prosta, kostka większa, rysunek na kartce… wyprostowany; (4) kartka z idealnym kwadratem, którego człowiek nie narysował.
- *AI:* model uczy się z ludzkiej twórczości i oddaje ją „wyczyszczoną”.
- *Błąd:* centralny — kostka połyka błąd ręki i zostawia geometrię.
- *Ryzyko:* niskie. Uwaga: blisko odrzuconego „uśredniania” — różnica: kostka nie udoskonala świata, tylko zjada *błędy*; trzeba to rozegrać jako stratę, nie poprawę.

**7. Kreska (estetyka błędu jako paliwo)**
- *Co pisze:* cokolwiek — ważne, że ręcznie; każdy drżący ruch, przekreślenie, kleks.
- *Znaczenie:* kostka żywi się niedoskonałością — tym, czego maszyna nie ma.
- *Ujęcia:* (1) zbliżenie stalówki, kleks; (2) kleks kurczy się i znika z kartki; (3) przekreślenia znikają, zostaje czysty tekst; (4) kartka idealnie czysta, kostka większa; w otwarciu dzieci poza kadrem przestają chybiać lotką — idealne odbicia, bez dźwięku śmiechu.
- *AI:* „czyszczenie” sygnału, denoising.
- *Błąd:* film jest dosłownie o tym — błąd jako materia, której ubywa.
- *Ryzyko:* niskie; wymaga precyzyjnego timingu, żeby było czytelne bez słów.

**8. Autouzupełnianie (next token)**
- *Co pisze:* zaczyna słowo, a dokańcza je kartka — równe litery kontynuują zdanie dalej niż ręka.
- *Znaczenie:* człowiek daje początek, maszyna przedłuża bez końca.
- *Ujęcia:* (1) ręka pisze „huś–”; (2) „–tawka” pojawia się samo, czcionką; (3) tekst biegnie poza kartkę, po postumencie, podłodze, ścianach — i spływa w kostkę; (4) kostka zbudowana z ultraściśniętego tekstu (zbliżenie powierzchni = mikrolitery).
- *AI:* przewidywanie kolejnego tokenu; czytelny dla współczesnego widza.
- *Błąd:* maszynowy tekst w pewnym momencie się zapętla („huśtawka huśtawka huśtawka”) — glitch.
- *Ryzyko:* średnie–wysokie (ilustracyjne, „chatbotowe”). Dobre jako jedno ujęcie wewnątrz innej opcji.

**9. Kolor ze stalówki**
- *Co pisze:* czymkolwiek, ale kolorowym tuszem (czerwień lotki, żółć huśtawki).
- *Znaczenie:* kostka bierze kolor — najpierw z pisma, potem ze świata.
- *Ujęcia:* (1) czerwony tusz na kartce; (2) tusz szarzeje, cienka nitka koloru ciągnie się do kostki; (3) lotka w otwarciu — szara; (4) kostka głębsza czernią.
- *AI:* zbieranie cech, ekstrakcja.
- *Błąd:* desaturacja = utrata materialności medium (pkt 5 konceptu).
- *Ryzyko:* średnie (Pleasantville, desaturacja to częsty skrót). Dobra jako warstwa, nie główny mechanizm.

**10. Onomatopeje (dźwięk)**
- *Co pisze:* dźwięki z otwarcia: „skrzyp”, „pac”, „tu-dum tu-dum”.
- *Znaczenie:* zapisany dźwięk przestaje brzmieć.
- *Ujęcia:* (1) „skrzyp” na kartce; (2) huśtawka kołysze się bezgłośnie; (3) „tu-dum” — pociąg sunie w ciszy; (4) jedyny dźwięk: niskie buczenie kostki, coraz niższe w miarę wzrostu.
- *AI:* transkrypcja, zamiana zmysłowego na symbol.
- *Błąd:* czysty brak — film traci ścieżkę dźwiękową na oczach widza.
- *Ryzyko:* niskie; bardzo filmowe, tanie w produkcji.

**11. Inwentarz przed zniszczeniem (Landy)**
- *Co pisze:* listę wszystkiego, co widzi i ma — z numerami. Lista rośnie do zwoju.
- *Znaczenie:* inwentaryzacja jako wstęp do anihilacji — spisane = gotowe do przetworzenia.
- *Ujęcia:* (1) „1. krzesło 2. okno 3. huśtawka”; (2) zwój spływa z postumentu; (3) zwój wciągany pod kostkę jak taśma; (4) przedmioty z listy po kolei w sekwencji pochłaniania — w kolejności numerów.
- *AI:* zbieranie danych treningowych „ze wszystkiego”.
- *Błąd:* skreślenia na liście = rzeczy, które ocalały.
- *Ryzyko:* niskie–średnie; blisko „biurowości” jeśli wygląda na formularz — zwój ręczny, nie tabela.

**12. Uwaga (rośnie, gdy patrzymy)**
- *Co pisze:* nic istotnego — ale za każdym razem, kiedy podnosi wzrok znad kartki, kostka jest większa.
- *Znaczenie:* karmi ją uwaga, nie treść („attention is all you need”).
- *Ujęcia:* (1) osoba pisze, kostka w tle; (2) podnosi wzrok — cięcie POV — kostka większa; (3) spuszcza wzrok — kostka „nie rośnie”; (4) próbuje nie patrzeć, nie wytrzymuje.
- *AI:* ekonomia uwagi, scroll.
- *Błąd:* niespójność ciągłości montażowej (jump cut) jako znak wzrostu.
- *Ryzyko:* średnie — bliskie Płaczącym Aniołom z „Doktora Who” [NZ] (tam odwrotnie: ruch, gdy nie patrzymy).

**13. Pytanie bez odpowiedzi**
- *Co pisze:* jedno pytanie — „co jest w środku?” albo sam znak zapytania; codziennie to samo.
- *Znaczenie:* kostka rośnie z naszej niewiedzy; im więcej pytamy, tym bardziej jest nieprzenikniona.
- *Ujęcia:* (1) „?” na kartce; (2) kolejne kartki „?”, „?”, „?”; (3) pismo coraz mniejsze, kostka coraz większa; (4) ostatnia kartka pusta — przestał pytać, a kostka już wypełnia pokój.
- *AI/czarna skrzynka:* najczystsza wersja tematu — nieprzejrzystość jako mechanizm.
- *Błąd:* zrezygnowanie z odpowiedzi; brak przyczynowości jako świadoma decyzja.
- *Ryzyko:* niskie jako idea, wysokie co do czytelności („nic się nie dzieje”). Dobrze jako rama dla innych opcji.

**14. Kalka świata (kopiowanie ujęć z otwarcia)**
- *Co pisze/rysuje:* odrysowuje kadry z otwarcia — blok, huśtawkę, linię torów — jak storyboard.
- *Znaczenie:* film zjada sam siebie; storyboard zastępuje film; autor filmu = osoba przy kostce.
- *Ujęcia:* (1) szkic bloku; (2) ujęcie bloku z otwarcia — teraz w kresce szkicu (3D→2D); (3) kolejne ujęcia stają się szkicami; (4) kostka rośnie, kartki to storyboard całego filmu.
- *AI:* generatywne modele trenowane na obrazach; obraz jako dane wejściowe.
- *Błąd:* zanik medium — od pełnej animacji do szkicu do czerni (pkt 5 i 6 konceptu).
- *Ryzyko:* niskie; metafilmowość może być odebrana jako „film o robieniu filmu” — dawkować.

**15. Podpis pod obrazem (Czarny kwadrat Tretiakowski)**
- *Co pisze:* krótki, prywatny dopisek na marginesie — tytuł, żart, imię. Kartkę kładzie *pod* kostką.
- *Znaczenie:* odwrócenie odkrycia z 2015: pod czernią zostaje ręczne pismo i dawne kolory; kostka to zamalowanie świata, które zachowuje ślady.
- *Ujęcia:* (1) dopisek na marginesie; (2) kostka postawiona na kartce, kartka wystaje; (3) wzrost — kartka znika pod czernią; (4) w finale (Malewicz) w spękaniach kwadratu prześwitują kolory huśtawki i fragment dopisku.
- *AI/czarna skrzynka:* to, co włożone, jest w środku, ale niewidoczne bez „prześwietlenia” — dosłowna czarna skrzynka.
- *Błąd:* craquelure jako ocalenie — błąd materii odsłania historię.
- *Ryzyko:* niskie; wymaga, by widz nie musiał znać faktu z 2015 (działa i bez niego). Świetny most z finałem.

### Gaps
- Nie testowane na widzach: czytelność opcji 2, 12, 13 bez dialogu.
- Kwestie praw/etyki: opcja 2 (Opałka) i 15 (Malewicz) — hołd OK, ale trzeba to nazwać w pracy pisemnej, żeby nie wyglądało na zapożyczenie.
- Ryzyko „uśredniania” (odrzucone) zahacza o opcje 6–7 — decyzja autora, czy kierunek „połykanie błędu” jest dla niego czymś innym.
