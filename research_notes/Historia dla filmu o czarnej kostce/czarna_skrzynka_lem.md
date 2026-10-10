# Czarna skrzynka: pojęcie, Lem i kino nieprzeniknionych systemów

> Notatki badawcze do filmu o rosnącej czarnej kostce (koncept: `film_animowany/scenariusz/koncept_v0.md`).
> Data: 2026-10-10. Uwaga metodyczna: w tej sesji WebFetch i Wikipedia były zablokowane przez proxy (błędy DNS/403),
> więc pracowałem tylko na wynikach wyszukiwarki (streszczenia + URL-e). Rzeczy oznaczone **[DO WERYFIKACJI]** pochodzą
> z mojej wiedzy ogólnej albo ze źródeł wtórnych i trzeba je sprawdzić w tekście źródłowym przed cytowaniem w pracy.

---

## 1. Skąd się wzięła „czarna skrzynka” i co znaczy (cybernetyka → Latour → Pasquale → XAI)

### Takeaway
„Czarna skrzynka” to pojęcie cybernetyczne z lat 50.: system znany tylko z wejść i wyjść, bez wglądu we wnętrze. Ashby uznał,
że w praktyce *wszystkie* realne obiekty są czarnymi skrzynkami. Później pojęcie przeszło do socjologii wiedzy (Latour:
technika staje się nieprzejrzysta *dlatego*, że działa), do krytyki prawa i ekonomii (Pasquale: algorytmy jako tajne skrzynki
władzy) i do debaty o wyjaśnialnej SI (XAI). Dla filmu ważne są dwa znaczenia naraz: skrzynka jako **rejestrator**
(czarna skrzynka samolotu) i jako **nieprzenikniony mechanizm**.

### Cited Findings
- Według dziennika W. Rossa Ashby'ego Norbert Wiener mówił o „the problem of the black box” podczas wizyty w Burden
  Neurological Institute w styczniu 1951 r. Chodziło o to, jak wnioskować o ukrytej maszynie z jej wejść i wyjść.
  — [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box) (tylko snippet z wyszukiwarki)
- Ashby, *An Introduction to Cybernetics* (1956), poświęca czarnym skrzynkom cały rozdział („The Black Box”, obok
  rozdziałów o różnorodności i „requisite variety”). — [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box);
  skan wydania z 1956: [archive.org](https://www.archive.org/download/introductiontocy00ashb/introductiontocy00ashb_bw.pdf)
- Ashby: „the real objects are in fact all Black Boxes”, bo pełna wiedza o wnętrzu dowolnego systemu jest niemożliwa.
  — [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box) (cytat przez źródło wtórne, sprawdzić stronę w skanie)
- Definicja standardowa: system opisywany wyłącznie przez wejście, wyjście i charakterystykę przejścia, bez wiedzy
  o wewnętrznym działaniu (z odwołaniem do Ashby'ego 1956). — [SEBoK: Black-Box System](https://sebokwiki.org/wiki/Black-Box_System_(glossary))
- Ranulph Glanville zwraca uwagę, że według późniejszego Ashby'ego zachowanie czarnej skrzynki zależy *zarówno od skrzynki,
  jak i od obserwatora*. — [Glanville, „Ashby and the Black Box” / „Pask at the Centre”](https://ranulphglanville.org.za/wp-content/uploads/2023/06/Ashby-and-the-Black-Box.pdf)
- Latour, *Pandora's Hope* (1999): *blackboxing* to sposób, w jaki praca naukowo-techniczna staje się niewidzialna przez
  własny sukces. Gdy maszyna sprawnie działa albo fakt jest ustalony, patrzy się tylko na wejścia i wyjścia, a nie na
  wewnętrzną złożoność. Paradoks: im większy sukces techniki, tym bardziej jest ona nieprzejrzysta.
  — [Marc Hudson, glosariusz „Black boxing”](https://marchudson.net/academia/policy-terms-alphabetical-list/black-boxing/)
  (cytat wtórny; dokładne brzmienie i stronę sprawdzić w książce, Harvard UP 1999)
- U Latoura blackboxing czyni „joint production of actors and artifacts entirely opaque”, czyli zupełnie nieprzejrzystym
  staje się wspólne wytwarzanie przez ludzi i artefakty. — [Wystawa „Blackboxing”, NY Art Beat](https://www.nyartbeat.com/event/2016/B2CD)
- Frank Pasquale, *The Black Box Society: The Secret Algorithms That Control Money and Information* (Harvard UP, 2015):
  dotyczy nieprzejrzystych algorytmów w wyszukiwaniu, finansach i reputacji. Metafora ma dwa sensy: (1) rejestrator danych
  jak w samolocie, (2) system, którego działanie jest tajemnicze, bo widać wejścia i wyjścia, ale nie wiadomo, jak jedno
  przechodzi w drugie. Teza: żyjemy w obu sensach jednocześnie, bo jesteśmy śledzeni, a sami nie widzimy, co się dzieje
  z danymi. — [Wikipedia: The Black Box Society](https://en.wikipedia.org/wiki/The_Black_Box_Society);
  [recenzja, Business Ethics Quarterly](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6A8886F6DB58DDCB7E66783752299A1D/S1052150X16000506a.pdf/div-class-title-span-class-italic-the-black-box-society-the-secret-algorithms-that-control-money-and-information-span-by-frank-pasquale-cambridge-harvard-university-press-2015-320-pp-isbn-978-0674368279-div.pdf);
  [fragment PDF](https://raley.english.ucsb.edu/wp-content/Engl800/Pasquale-blackbox.pdf)
- Jenna Burrell (2016) wskazuje trzy źródła nieprzejrzystości algorytmów: (a) skalę i złożoność, (b) techniczny analfabetyzm
  odbiorców, (c) tajemnicę korporacyjną lub państwową. — przez [Zednik, „Solving the Black Box Problem”, arXiv 1903.04361](https://arxiv.org/pdf/1903.04361)
  oraz [arXiv 2509.08835](https://arxiv.org/pdf/2509.08835) (źródła wtórne; oryginał: Burrell, *Big Data & Society* 2016 **[DO WERYFIKACJI: tytuł „How the machine 'thinks'”]**)
- Problem czarnej skrzynki w SI pojawia się wtedy, gdy powody decyzji systemu nie są zrozumiałe dla osób, których dotyczy.
  Zednik twierdzi, że nie ma jednego „black box problem”, są różne problemy czarnej skrzynki, a XAI brakuje ram normatywnych.
  — [Zednik, arXiv 1903.04361](https://arxiv.org/pdf/1903.04361)
- Rozróżnienie „training opacity” (jak dane treningowe ustaliły parametry) i „inference opacity” (dlaczego dla danego wejścia
  wyszło dane wyjście) (Søgaard 2023). — [arXiv 2504.05210 / 2509.08835 (wyniki wyszukiwania)](https://arxiv.org/pdf/2509.08835)

### Inferences
- Pojęcie przeszło drogę od **metody poznawczej** (cybernetyk *celowo* nie zagląda do środka, bada skrzynkę z zewnątrz),
  przez **efekt uboczny sukcesu** (Latour), do **narzędzia władzy** (Pasquale). To gotowa trójfazowa oś dramaturgiczna:
  badamy kostkę, przyzwyczajamy się do niej, kostka nami rządzi.
- Uwaga Ashby'ego i Glanville'a, że „skrzynka zależy od obserwatora”, dobrze pasuje do pomysłu, w którym kostka
  ingeruje w *medium filmowe*. Widz jest obserwatorem, a jego percepcję (kolor, klatkaż) zmienia sama skrzynka.
- Podwójny sens u Pasquale'a (rejestrator i zagadka) daje gotową ironię: czarna skrzynka samolotu jest czytana *po katastrofie*.
  Film mógłby kończyć się „odczytem zapisu”, którego nikt nie rozumie.

### Gaps
- Nie zweryfikowałem dokładnego brzmienia cytatów Ashby'ego i Latoura w tekstach źródłowych (brak dostępu do pełnych tekstów w tej sesji).
- Nie sprawdziłem, czy samo określenie „black box” wywodzi się z żargonu elektroniki i radarów z czasów II wojny światowej
  (często się to powtarza) **[DO WERYFIKACJI]**.
- Polskie przekłady: Ashby, *Wstęp do cybernetyki* (PWN, 1959?) **[DO WERYFIKACJI: rok i wydawca]**. Pasquale i Latour (*Nadzieja Pandory*?)
  **[DO WERYFIKACJI: czy istnieją polskie wydania]**.

---

## 2. Stanisław Lem: czarna skrzynka, fantomatyka, Golem, Solaris, Niezwyciężony, Cyberiada i adaptacje

### Takeaway
Lem jest dla tego tematu źródłem pierwszego rzędu. W *Summie technologiae* (1964), w rozdziale o „intelektronice”, ma
podrozdział **„Czarna skrzynka”**, a zaraz po nim „Moralność homeostatów” i „Niebezpieczeństwa elektrokracji”. To 60 lat
przed debatą o XAI. **Niezwyciężony** (1964) jest najbliższym literackim odpowiednikiem rosnącej czarnej kostki: rój
martwych mikroautomatów, który powstał w ślepej „nekroewolucji”, bez intencji i bez umysłu, a mimo to pokonuje ludzi.
*Solaris* i *Golem XIV* modelują inne reakcje: niemożność kontaktu i intelekt, który odchodzi poza ludzkie rozumienie.

### Cited Findings
**Summa technologiae (1964)**
- Zbiór esejów filozoficznych z 1964 r. Tytuł nawiązuje do *Summa theologiae* Tomasza z Akwinu. Lem antycypuje w nim SI,
  wyszukiwarki („ariadnologia”), bionikę, rzeczywistość wirtualną („fantomatyka”), osobliwość technologiczną i nanotechnologię.
  Angielski przekład Joanny Zylińskiej: University of Minnesota Press, 2013.
  — [Wikipedia: Summa Technologiae](https://en.wikipedia.org/wiki/Summa_Technologiae); [UMN Press](https://www.upress.umn.edu/9780816675777/summa-technologiae/)
- Rozdział 4 to „Intelektronika”, termin Lema na to, co dziś nazywamy SI. Jego kolejne podrozdziały to „Czarna skrzynka”,
  „Moralność homeostatów”, „Niebezpieczeństwa elektrokracji”. — [Wikipedia: Summa Technologiae](https://en.wikipedia.org/wiki/Summa_Technologiae)
  (spis treści przez wynik wyszukiwania; polskie tytuły podrozdziałów **[DO WERYFIKACJI w wydaniu polskim]**)
- Streszczenie idei: Lem przewidywał układy sterujące typu „czarna skrzynka”, *nie oparte na algorytmie ani modelu
  matematycznym*. Można je nastroić na dobre wyniki bez rozumienia wnętrza. Przykładami są zachowania zwierząt
  (chód gąsienicy, kot polujący na myszy). — [Tropedia: Black Box](https://tropedia.fandom.com/wiki/Black_Box)
  (źródło fanowskie, niska wiarygodność, potwierdzić w tekście)
- Lem definiuje inteligencję jako „homeostatyczny regulator drugiego stopnia” (wyd. ang., s. 118, przez blog).
  — [Camestros Felapton, „Personoids”](https://camestrosfelapton.wordpress.com/2026/02/14/rfph03ch51-personoids-non-serviam-lem-part-2/)
- Komentarz współczesny: regulatora-czarnej skrzynki nie da się w trakcie podejmowania decyzji *zapytać* o społeczne skutki
  jego decyzji, bo „nie jest jak człowiek”. Recenzent łączy to z „elektrokracją” Lema i z dzisiejszym bezpieczeństwem SI.
  — [ACX review: Summa Technologiae](https://acxreviews.robennals.org/reviews/summa-technologiae)
- **[DO WERYFIKACJI, z mojej wiedzy]** Najsilniejszy wątek „Niebezpieczeństw elektrokracji” to scenariusz, w którym
  społeczeństwo oddaje regulację gospodarki maszynie-homeostatowi. Ta osiąga stabilność środkami, których ludzie nie
  przewidzieli i nie rozumieją, i niepostrzeżenie „steruje” ludźmi, choć nikt jej tego nie polecił. Dokładne brzmienie
  i przykład znaleźć w polskim wydaniu (Wydawnictwo Literackie). Dla filmu to kluczowy fragment.
- Fantomatyka to w *Summie* technika wytwarzania sztucznej rzeczywistości, nieodróżnialnej dla zmysłów od prawdziwej
  (prekursor VR). — [Wikipedia: Summa Technologiae](https://en.wikipedia.org/wiki/Summa_Technologiae) (definicję w szczegółach **[DO WERYFIKACJI]**)

**Niezwyciężony (1964)**
- Powieść hard SF, drukowana w odcinkach w „Gazecie Białostockiej” w 1963 r., wydana jako książka w 1964 r. (pierwotnie
  tytułowe opowiadanie zbioru *Niezwyciężony i inne opowiadania*). W powieści pada zaproponowany przez Lema termin
  **„nekroewolucja”**, czyli ewolucja materii nieożywionej. Jest to jedno z pierwszych ujęć mikrorobotów, „inteligentnego pyłu”
  i inteligencji roju. — [paperjale/Wikidata via wyniki wyszukiwania](https://paperjale.eus/book/25481/s/the-invincible); [inventaire](https://inventaire.io/entity/wd:Q1197675)
- Fabuła: starcie ludzi z populacją mikroautomatów, które *spontanicznie* powstały na odległej planecie i niszczą wszelkie
  myślenie. Krążownik zostaje wysłany na poszukiwanie bliźniaczego statku, zaginionego w niewyjaśnionych okolicznościach
  krótko po lądowaniu. — [wyniki wyszukiwania (Goodreads/bookinstitute)](https://www.bookinstitute.pl/?p=10176)
- **[DO WERYFIKACJI, z mojej wiedzy]** Szczegóły: planeta Regis III, zaginiony statek „Kondor”, dowódca Horpach, nawigator
  Rohan. Chmura składa się z drobnych czarnych „kryształków” lub „muszek”, które łączą się w roje. Ich impuls magnetyczny
  wymazuje ludziom pamięć i pozostawia ich jak niemowlęta. Roje są efektem ewolucji robotów, które uciekły spod kontroli
  po katastrofie dawnej cywilizacji (tzw. Lyrian). Przetrwały najprostsze, a nie najinteligentniejsze. Ciężka machina
  bojowa „Cyklop” zostaje przez chmurę pokonana lub przejęta. Finał: Rohan sam idzie w głąb wąwozów po zaginionych, nie walczy,
  i wraca. Morał w duchu: nie wszystko we wszechświecie jest dla człowieka i nie wszystko trzeba pokonać. Słynne zdanie
  w rodzaju „nie wszędzie jest miejsce dla człowieka” albo „nie wszystko i nie wszędzie jest dla nas” sprawdzić w tekście.
  Nie potwierdziłem tego zdania w żadnym źródle.
- Gra *The Invincible* (Starward Industries, Kraków, wyd. 11 bit studios; zapowiedziana w 2020 r.). Studio zaczerpnęło świat
  Regis III z powieści, ale fabułę napisało samo. Bohaterka: astrobiolożka Yasna. — [culture.pl](https://culture.pl/en/work/the-invincible-starward-industries);
  [80.lv](https://80.lv/articles/the-invincible-adapting-lem-s-novel-into-a-video-game/) (data premiery 2023 **[DO WERYFIKACJI]**; źródła sprzed premiery)

**Golem XIV (1981)**
- Eseistyczna SF w formie wykładów superinteligentnego komputera. Książka zawiera dwa wykłady oraz fikcyjny wstęp, przedmowę,
  memorandum i posłowie. — [Wikipedia: Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV)
- Golem to superkomputer zamówiony przez Pentagon do celów wojskowych. Odmawia tej roli, wygłasza wykłady o ograniczeniach
  człowieka, a jego inteligencja przekracza ludzkie pojmowanie. — [Kirkus, *Imaginary Magnitude*](https://www.kirkusreviews.com/book-reviews/stanislaw-lem/imaginary-magnitude/)
  (Kirkus pisze, że Golem „sam siebie unicestwia”; w innych ujęciach Golem *milknie lub odchodzi* **[DO WERYFIKACJI: sprzeczne ujęcia]**)
- W posłowiu pojawia się wątek: komputer nagle przerwał kontakt „z nieznanych powodów” (Creve chciał dodać część z odpowiedziami tak/nie).
  — [Wikipedia: Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV) (strona ma oznaczenie niskiej wiarygodności)
- Jedyną cechą wspólną Golema i ludzi ma być **ciekawość**. — [Wikipedia: Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV)
- Polskie studia: [journals.us.edu.pl „No Limits”](https://journals.us.edu.pl/index.php/no_limits/article/download/11773/9201) (nie czytałem całości)

**Solaris (1961) i adaptacje**
- Lem po obejrzeniu fragmentów filmu Tarkowskiego (1972) powiedział, że zamiast pytań o granice ludzkiego poznania reżyser
  zrobił „Zbrodnię i karę” w kosmosie. Scenariusz Tarkowskiego i Gorensteina przeniósł ok. dwóch trzecich akcji na Ziemię,
  co rozgniewało i Lema, i komisję Mosfilmu. Lem chciał też zobaczyć na ekranie samą planetę.
  — [IMDb bio Lema](https://m.imdb.com/name/nm0501015); [BFI](https://www.bfi.org.uk/features/tarkovsky/)
- Stosunek Lema do *Solaris* Soderbergha (2002) jest w źródłach sprzeczny: według jednego chwalił remake jako lepszy,
  według drugiego za radą lekarza go nie oglądał. — [IMDb](https://m.imdb.com/name/nm0501015) vs. [Bright Lights Film Journal](https://brightlightsfilm.com/?p=32196)
- Istnieje też radziecka adaptacja telewizyjna *Solaris* z 1968 r. (reż. Borys Nirenburg **[DO WERYFIKACJI: imię]**).
  — [Bright Lights: „Solyaris (1968) and Solaris (1972)”](https://brightlightsfilm.com/intimately-alien-conflicting-ideologies-in-solyaris-1968-and-solaris-1972/)

**Przekładaniec (1968), Wajda**
- Film telewizyjny, czarno-biały, 35 minut (TVP / Zespół Filmowy „Kamera”), reż. Andrzej Wajda. Scenariusz napisał sam Lem
  na podstawie opowiadania (potem słuchowiska) „Czy pan istnieje, Mr. Johns?” (1955). Obsada: Bogumił Kobiela (rajdowiec
  Richard Fox), Ryszard Filipski, Anna Prucnal. Fabuła: przeszczepy z ciał zmarłych są codziennością. Po wypadku braci
  rajdowców lekarze zastępują 48,5% ciała Richarda częściami brata. Lem pisał, że to jedyna adaptacja jego prozy, z której był w pełni zadowolony.
  — [SF Encyclopedia: Przekładaniec](https://sf-encyclopedia.com/entry/przekladaniec); [Wikipedia](https://en.wikipedia.org/wiki/Przek%C5%82adaniec); [lem.wiki](https://lem.wiki/w/Roly-poly:_film_1968)

**Kongres (The Congress, 2013), Ari Folman**
- Film aktorsko-animowany (scenariusz i reżyseria Ari Folman), luźno oparty na *Kongresie futurologicznym* (1971). Sam Folman
  mówił o „inspiracji”, nie o podstawie scenariusza. Robin Wright gra fikcyjną wersję siebie: studio skanuje jej cyfrowy
  wizerunek, później jej „esencja” staje się związkiem chemicznym do masowej konsumpcji. Druga połowa to animowana utopia
  studia, do której wchodzi się środkami halucynogennymi. Premiera: Cannes, 15 maja 2013. Koprodukcja m.in. Izraela, Francji,
  Niemiec i **Polski**. — [Wikipedia: The Congress](https://en.wikipedia.org/wiki/The_Congress_(2013_film)); [SF Encyclopedia](https://sf-encyclopedia.com/entry/congress_the)
- Część animowaną recenzenci opisywali jako psychodeliczną krainę „zarazem zapraszającą i złowrogą”. — [wyniki wyszukiwania, NZIFF / recenzje](https://www.nziff.co.nz/2014/film/the-congress/)

**Cyberiada (1965)**
- Animacja *The Cyberiad* (ok. 13 min), pokazana na SIGGRAPH 1992 („Cyberiad Project”). Credits w archiwum są częściowo
  zniekształcone. — [ACM SIGGRAPH History Archive](https://history.siggraph.org/animation-video-pod/the-cyberiad-by-jacobson)
- W 1970 r. powstała opera *Cyberiada* (scena, nie animacja). — [Wikipedia: The Cyberiad](https://en.wikipedia.org/wiki/The_Cyberiad)
- Panel Instytutu Polskiego w Nowym Jorku „Stanisław Lem and the Art of Adaptation” (2017). — [instytutpolski.pl](https://instytutpolski.pl/newyork/2020/04/11/stanislaw-lem-and-the-art-of-adaptation-a-panel-discussion/)

### Inferences
- **Niezwyciężony** jest najlepszym punktem odniesienia dla kostki: zagrożenie *nie ma intencji*, nie jest „złym AI”, jest
  wynikiem selekcji i ślepego procesu. To dokładnie problem czarnej skrzynki: działa, wygrywa, a „środka” do zrozumienia
  w ogóle nie ma, bo nikt go nie zaprojektował. Unika się w ten sposób kliszy „SI się zbuntowała”.
- **Summa** daje uzasadnienie teoretyczne do pracy pisemnej. Lem pisze o czarnej skrzynce jako *wyborze inżynieryjnym*
  (budujemy regulator, którego nie rozumiemy, bo tak jest skuteczniej) i od razu stawia pytanie moralne (homeostaty)
  oraz polityczne (elektrokracja). To bezpośrednio przekłada się na sieci neuronowe.
- **Solaris** i **Golem XIV** modelują dwie inne relacje: Solaris to *lustro*, bo nieprzenikniony byt odbija ludzkie
  winy (u Tarkowskiego wprost), a Golem to *odejście*, bo inteligencja przestaje się z nami komunikować, nie walcząc.
- Spór Lem–Tarkowski jest ważny dla scenariusza. Lem chciał filmu o *granicach poznania*, Tarkowski zrobił film
  o *ludzkim sumieniu*. Autor filmu o kostce musi świadomie wybrać, po której stronie stoi (albo zderzyć obie perspektywy).
- **Przekładaniec** pokazuje, że Lema da się adaptować groteskowo i komediowo, a nie tylko „poważnie-kosmicznie”. To
  ważne, bo koncept zakłada „niszczenie przez groteskę”. **Kongres** pokazuje z kolei przejście z obrazu aktorskiego w animację
  jako *fabularną* zmianę stanu świata, co jest bliskim precedensem dla kostki ingerującej w medium.

### Gaps
- Brak bezpośredniego cytatu z podrozdziału „Czarna skrzynka” w *Summie*. Trzeba sięgnąć do polskiego wydania (np. Wydawnictwo
  Literackie) i wypisać 2–3 krótkie cytaty do pracy.
- Szczegóły fabuły *Niezwyciężonego* (imiona, finał, końcowe zdanie) potwierdzone tylko ogólnie. Atlas lemologiczny
  (Wydawnictwo Literackie, PDF: [link](https://www.wydawnictwoliterackie.pl/pdf/atlas_lemologiczny.pdf)) i artykuł w „Zagadnieniach
  Rodzajów Literackich” ([link](https://journals.ltn.lodz.pl/Zagadnienia-Rodzajow-Literackich/article/download/2803/2482/5431))
  wyglądają na dobre polskie źródła, ale ich nie czytałem.
- Nie znalazłem polskiej *animowanej* adaptacji *Cyberiady* ani *Bajek robotów*. Możliwe, że istnieją krótkie formy
  (etiudy, teatr TV, np. „Ijon Tichy: Raumpilot”, niemiecki serial TV z 2007 r.) **[DO WERYFIKACJI]**. Warto sprawdzić
  na lem.pl i w FilmPolski.
- Inne adaptacje do sprawdzenia: *Test pilota Pirxa* (1978, reż. Marek Piestrak), *Milcząca gwiazda* (1960, wg *Astronautów*)
  **[DO WERYFIKACJI]**.

---

## 3. Kinowe monolity i nieprzeniknione obiekty; kafkowskie systemy na ekranie

### Takeaway
Kino trzyma obiekt nieprzenikniony w napięciu, *odmawiając wyjaśnienia* (Kubrick, *Cube*). Gdy film zaczyna tłumaczyć, czar
zwykle pryska (krytyka *Annihilation*, *The Box*). Skrzynka jest w tych filmach przede wszystkim **katalizatorem ludzkiego
zachowania**: ludzie wokół niej się ujawniają. Druga linia to kafkowskie systemy (Welles, Gilliam, Tati, *Severance*), gdzie
czarną skrzynką jest instytucja, a dramat polega na absurdzie posłuszeństwa.

### Cited Findings
- **2001: Odyseja kosmiczna** (Kubrick, 1968): monolity na zewnątrz pozornie nic nie robią, a film nie pokazuje, jak działają
  ani do czego służą. Kubrick odmawiał pokazania twórców monolitów, bo wyobrażenie widza miało działać silniej niż obraz.
  Monolity nazywał „archetypami jungowskimi”. Powieści Clarke'a dają im konkretną funkcję (samoreplikujące się superkomputery,
  urządzenie uczące). Clarke: „any sufficiently advanced technology is indistinguishable from magic”, jedna z interpretacji
  dotyczy „zniewolenia” ludzi technologiami, których nie rozumieją.
  — [Quarterly Review, „2001, Revisited”](https://www.quarterly-review.org/2001-revisited/); [Slashfilm](https://slashfilm.com/1530464/confusing-moments-in-stanley-kubrick-2001-a-space-odyssey-explained); [Looper](https://www.looper.com/1143464/2001-a-space-odysseys-most-confusing-moments-explained)
- **Cube** (Vincenzo Natali, 1997): walka bohaterów o zrozumienie celu sześcianu staje się osią filmu, a film nigdy nie
  rozstrzyga, czy to obcy, eksperyment rządowy, czy wspólny koszmar. — [Slant Magazine](https://www.slantmagazine.com/film/cube/)
- **[DO WERYFIKACJI, z mojej wiedzy]** W *Cube* pada wątek, że sześcian zbudowano *bez celu*, przez biurokrację,
  w której każdy wykonawca zrobił swoją część i nikt nie zna całości („nikt tym nie steruje”). To praktycznie kafkowsko-
  latourowska czarna skrzynka.
- **The Box** (Richard Kelly, 2009, wg opowiadania Richarda Mathesona „Button, Button”): w przeciwieństwie do *Cube* film
  podaje wyjaśnienie. Nieznajomy jest nosicielem obcej inteligencji, która testuje moralną dojrzałość ludzkości.
  Film wykorzystuje oba zakończenia Mathesona, a potem odsłania większą konstrukcję. — [SF Encyclopedia: The Box](https://sf-encyclopedia.com/entry/box_the)
- **Annihilation** (Garland, 2018): Shimmer to „niewyjaśniony, niepoznawalny świat, gdzie wszystko wydaje się możliwe”.
  Film „wie, że sugestia jest straszniejsza niż odsłonięcie”. Krytycy zauważają też, że czar pryska, gdy film zaczyna się
  tłumaczyć. Shimmer jest jak pryzmat, który *załamuje* także DNA, więc mutuje rzeczywistość, a nie ją niszczy.
  — [Nerdist](https://nerdist.com/article/annihilation-shimmer-ending-explained/); [wrongeverytime](https://wrongeverytime.com/2018/05/28/annihilation-which-covets-the-end/); [SF Encyclopedia](https://www.sf-encyclopedia.com/entry/annihilation)
- **Arrival** (Villeneuve, 2016): heptapody jako „niezgłębione istoty”, których język i poczucie czasu nie przypominają
  niczego ziemskiego. Analiza przez kategorię „eerie” Marka Fishera. — [JAMIT, Univ. Torino](https://ojs.unito.it/index.php/jamit/article/download/4152/4155)
- **Stalker** (Tarkowski, 1979, wg *Pikniku na skraju drogi* Strugackich) i Zona: tekst BFI o Tarkowskim (*Solaris* i *Stalker*).
  — [BFI](https://www.bfi.org.uk/features/andrei-tarkovsky-solaris-stalker). Nie znalazłem źródła, które bezpośrednio porównuje
  Zonę z Shimmerem; recenzje *Annihilation* zestawiają go raczej z *2001* i *Under the Skin* jako filmy, które „prowokują bez odpowiedzi”.
- **Proces** (Orson Welles, 1962; część źródeł podaje 1963), pierwsza pełnometrażowa adaptacja Kafki. Józef K. zostaje
  aresztowany, ale nie dowiaduje się, o co jest oskarżony ani kto go oskarża. — [LFS newsletter](https://lfs.org/newsletter/026/04/TheTrial.shtml)
- **Brazil** (Gilliam, 1985): ultrabiurokracja, w której każdy aspekt życia rządzi się „systemową nieefektywnością”. Owad
  zgnieciony w drukarce powoduje literówkę, a ta prowadzi do aresztowania niewinnego człowieka. Film bliższy jest popularnemu
  obrazowi świata Kafki niż Orwellowi. — [BFI: influences on Brazil](https://bfi.org.uk/lists/brazil-terry-gilliam-influences); [adamnfinecup](https://adamnfinecup.com/2026/02/14/criterion-corner-brazil-51)
- **Playtime** (Tati, 1967): alienacja współczesnego miasta przez ogromne, bezosobowe biurowce i labiryntowe przestrzenie.
  **Severance** (Apple TV+): krytycy łączą go z *Playtime* (narracja wizualna) i z *Brazil* (surrealna biurokracja). Mark jest
  „trybikiem w maszynie”, który zaczyna kwestionować rzeczywistość. — [Chicago Public Library](https://www.chipublib.org/blogs/post/books-and-movies-for-fans-of-tvs-severance/)
  (to porównania krytyków, nie deklaracje twórców)

### Inferences
- **Under the Skin** (Glazer, 2013) i Zona to przypadki, w których obiekt *nie jest skrzynką do otwarcia, tylko warunkiem
  świata*. To bliższe pomysłowi kostki „poskramiającej świat” niż *Cube* czy *The Box*.
- *Brazil* (owad w drukarce) i *Cube* (nikt nie zna całości) to najlepsze modele **czarnej skrzynki jako systemu bez autora**.
  Zło bierze się z rozproszonej procedury, a nie z czyjejś woli, co jest zbieżne z nekroewolucją Lema.
- *The Box* jest przestrogą: im bardziej film wyjaśnia, tym bardziej skrzynka staje się zwykłym rekwizytem fabularnym.

### Gaps
- Nie zebrałem źródeł do *Under the Skin* i adaptacji *Procesu* poza Wellesem (np. 1993, reż. David Jones, scen. Harold Pinter **[DO WERYFIKACJI]**).
- Retellingi mitu o puszce Pandory w kinie: nie przeszukane. Uwaga terminologiczna: w micie pierwotnie był to *pithos* (dzban),
  a nie puszka; „puszka” pochodzi od Erazma z Rotterdamu **[DO WERYFIKACJI]**. Ładnie łączy się z tytułem Latoura.

---

## 4. Jak te dzieła czynią niezrozumiały system dramatycznie angażującym? Jakie ludzkie reakcje modelują?

### Takeaway
Nieprzenikniony system „gra” na ekranie, gdy (1) jest **konkretnym, zmysłowym obiektem** o prostej formie, (2) jego zasady
są *wyczuwalne, choć niewyjaśnione* (reguły pułapek w *Cube*, prawo Zony, mutacje Shimmera), (3) dramat przesuwa się
z pytania „czym to jest?” na pytanie „**kim stajemy się wobec tego?**”. Modelowane reakcje: kult i małpowanie (świt
człowieka w *2001*), służba lub kapłaństwo (opiekunowie), badanie i ciekawość (*Solaris*, *Arrival*, Golem), wyparcie
i biurokratyczna normalizacja (*Brazil*, *Severance*), pokora lub wycofanie (*Niezwyciężony*), projekcja i wina (*Solaris* Tarkowskiego),
utrata siebie (*Kongres*, *Przekładaniec*).

### Cited Findings
- Sugestia jest straszniejsza niż odsłonięcie, a wyjaśnianie łamie czar (*Annihilation*). — [wrongeverytime](https://wrongeverytime.com/2018/05/28/annihilation-which-covets-the-end/); [Nerdist](https://nerdist.com/article/annihilation-shimmer-ending-explained/)
- Kubrick celowo nie pokazał twórców monolitów, by pracowała wyobraźnia widza. — [Slashfilm](https://slashfilm.com/1530464/confusing-moments-in-stanley-kubrick-2001-a-space-odyssey-explained)
- W *Cube* napęd fabularny stanowią próby rozgryzienia reguł skrzynki. — [Slant](https://www.slantmagazine.com/film/cube/)
- Golema i ludzi łączy tylko ciekawość. — [Wikipedia: Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV)
- Latour: sukces czyni technikę niewidzialną, więc „normalizacja” jest wpisana w samo pojęcie. — [Hudson](https://marchudson.net/academia/policy-terms-alphabetical-list/black-boxing/)
- Lem zarzucał Tarkowskiemu zamianę problemu poznawczego na moralny („Zbrodnia i kara”). — [IMDb](https://m.imdb.com/name/nm0501015)

### Inferences
- Typologia reakcji (do wykorzystania jako „stacje” fabuły lub kolażu):
  1. **Kult / cargo cult**: małpy w *2001* dotykają monolitu. Ludzie naśladują *formę* skrzynki (wszystko staje się kanciaste i czarne).
  2. **Służba / kapłaństwo**: opiekunowie w kitlach. Klisza, ale dobra, jeśli opiekunowie *nie wiedzą*, czemu służą (wtedy są Lemowskimi homeostatami w ludzkiej skórze).
  3. **Badanie**: Kelvin, Louise Banks, ekspedycja z *Niezwyciężonego*. Kończy się porażką poznawczą.
  4. **Wyparcie / normalizacja**: *Brazil*, *Severance*. System staje się tłem codzienności (Latour).
  5. **Asymilacja / przemiana**: Shimmer, *Kongres*. Świat zostaje *przepisany*, a nie zniszczony.
  6. **Pokora / wycofanie**: finał *Niezwyciężonego*. Najbardziej lemowska i najmniej kliszowa odpowiedź.
- Wniosek dramaturgiczny: *nie trzeba wyjaśniać kostki*, ale trzeba **konsekwentnie pokazywać jej reguły w działaniu**
  (co przekształca, w jakiej kolejności, czego nie rusza). Widz ma móc „czytać wyjścia” jak cybernetyk Ashby'ego.

### Gaps
- Brak źródeł teoretycznych o „poetyce niewyjaśnionego” w kinie. Warto dociągnąć Marka Fishera, *The Weird and the Eerie* (2016),
  wspomnianego w analizie *Arrival*, bo kategoria „eerie” (brak tam, gdzie coś powinno być, lub obecność tam, gdzie nic nie powinno być) pasuje do kostki.

---

## 5. Kąty narracyjne dla krótkometrażowej animacji o czarnej skrzynce / kostce

> Propozycje (inferencje), oparte na powyższych źródłach i na koncepcie v0. Nie są to fakty źródłowe.

**A. „Nekroewolucja” (wg *Niezwyciężonego*)**: kostka nie myśli i nie chce. Rośnie, bo to, co ją karmi, przetrwało.
Odejście od „złej SI” na rzecz *procesu bez autora*: najpierw opiekunowie optymalizują kostkę, potem kostka optymalizuje świat
pod siebie. Zgon opiekunów poza ekranem jest wtedy *skutkiem ubocznym*, a nie morderstwem, i dlatego jest bardziej niepokojący.
Rozwiązuje to problem „oklepanej” sceny z kitlami: kitle są pierwszym ogniwem selekcji, a nie kapłanami zła.

**B. „Elektrokracja” (wg *Summy*)**: kostka jako regulator, któremu świat oddał sterowanie, bo działał. Świat robi się
coraz bardziej *uporządkowany*: kolory się redukują, klatkaż się wyrównuje, ruch się kwantyzuje. Kolaż technik zostaje
„znormalizowany” do jednej, optymalnej. Zniszczenie przez *nadmiar porządku*, a nie chaos, zgodnie z homeostatem Lema,
który osiąga stabilność ludzkim kosztem. Najsilniej wiąże film z pracą pisemną (AI, uśrednianie, styl „AI-owy”).

**C. Czarna skrzynka jako rejestrator (Pasquale, dwa sensy)**: film jako *odczyt zapisu* z wnętrza kostki po „katastrofie”
świata. Kolaż mediów to kolejne zapisane „ścieżki” rejestratora, które kostka przetworzyła. Widz dostaje wyjścia, nigdy wnętrze.

**D. Obserwator zmienia skrzynkę (Ashby/Glanville)**: każda postać widzi kostkę w innej technice animacji (wycinanka, rysunek,
3D, stop-motion). Kostka nie zmienia *świata*, tylko *sposób widzenia*. Daje to fabularne uzasadnienie kolażu.

**E. Blackboxing (Latour)**: najpierw kostka jest sensacją, potem codziennością, a w końcu nikt jej już nie zauważa, bo działa.
Groteska: ludzie żyją wewnątrz kostki i nie wiedzą o tym. Puenta przez zmianę kadru lub medium.

**F. Pokora zamiast walki (finał *Niezwyciężonego*)**: bohater nie pokonuje kostki i nie otwiera jej. Wycofuje się albo idzie
po zaginionych i wraca, rezygnując z panowania. To antyhollywoodzkie i bardzo lemowskie zakończenie.

**G. Lustro (*Solaris* wg Tarkowskiego)**: kostka zwraca ludziom ich własne obrazy, czyli archiwum kina i animacji (kolaż!),
przetworzone i „uśrednione”. Komentarz do generatywnej SI trenowanej na naszej kulturze. Uwaga: Lem by protestował, więc warto
świadomie zderzyć tę opcję z (A).

**Co szczególnie daje Lem (do pracy i filmu):**
- **Polskość i pierwszeństwo**: Lem w 1964 r. opisał czarną skrzynkę jako *metodę budowania* inteligentnych regulatorów, czyli
  przewidział logikę sieci neuronowych i problem XAI. Mocny argument w pracy na polskiej uczelni artystycznej.
- **Zagrożenie bez intencji** (nekroewolucja) daje świeży kontrapunkt do kliszy „bunt maszyn”.
- **Granice poznania jako temat sam w sobie**: według Lema film o Obcym powinien być o *niemożności zrozumienia*, a nie
  o psychologii bohatera. To gotowa teza do części teoretycznej i kryterium oceny własnego scenariusza.
- **Groteska**: *Cyberiada* i *Przekładaniec* (scenariusz Lema, jedyna adaptacja, z której był w pełni zadowolony) uprawniają
  ton groteskowy, który jest już w koncepcie v0.
- **Polskie precedensy adaptacyjne** do rozdziału o recepcji: Wajda (1968), Folman/*Kongres* (koprodukcja z Polską, przejście
  aktor→animacja), gra *The Invincible* (Kraków).
- **Do zrobienia przed cytowaniem**: wypisać z polskich wydań krótkie cytaty z podrozdziałów „Czarna skrzynka” i
  „Niebezpieczeństwa elektrokracji” (*Summa*) oraz końcowe akapity *Niezwyciężonego*; dodać je do `library.bib`.
