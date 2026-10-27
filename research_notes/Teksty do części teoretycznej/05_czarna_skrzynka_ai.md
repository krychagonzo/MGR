# Czarna skrzynka i krytyczna teoria AI (z „halucynacją”): teksty do części teoretycznej

> Notatki do pracy „Estetyka błędu w animacji — ślad ręki vs ślad maszyny (AI)”. Data: 2026-10-27.
> Pogłębiają (nie powtarzają) `research_notes/Historia dla filmu o czarnej kostce/czarna_skrzynka_lem.md`.
>
> **Uwaga metodyczna.** W tej sesji WebFetch i curl nie miały dostępu do sieci (błędy DNS dla springer, archive.org,
> pmc, nature, excavating.ai), a w połowie pracy wyczerpał się limit wyszukiwań. Pracowałem więc **wyłącznie na wynikach
> wyszukiwarki** (streszczenia, abstrakty, cytaty w źródłach wtórnych). Oznaczenia:
> - **[ZWERYFIKOWANE]**: dane bibliograficzne lub sformułowanie potwierdzone w co najmniej jednym wiarygodnym źródle (katalog, wydawca, abstrakt).
> - **[CYTAT WTÓRNY]**: brzmienie znane tylko ze źródła wtórnego; przed cytowaniem sprawdzić w oryginale i dopisać stronę.
> - **[DO WERYFIKACJI]**: z mojej wiedzy ogólnej, bez potwierdzenia w tej sesji. **Nie cytować** bez sprawdzenia.
> Nigdzie nie podaję numerów stron, których nie potwierdziłem.

---

## 1. Źródła cybernetyczne: Ashby i Wiener. Czym jest czarna skrzynka „u źródła”?

### Takeaway
U Ashby'ego czarna skrzynka to **metoda poznania, a nie wada**: badacz celowo nie zagląda do środka i opisuje system
przez wejścia i wyjścia. Najważniejsza teza brzmi: *każdy* realny obiekt jest czarną skrzynką. Wiener dostarcza ramy
(sterowanie + komunikacja, sprzężenie zwrotne). Dla pracy to punkt wyjścia: „nie wiemy, co jest między wejściem a wyjściem”
nie jest nowym problemem AI, tylko warunkiem poznania każdego złożonego systemu, **także ręki animatora**.

### Cited Findings
**W. Ross Ashby, *An Introduction to Cybernetics*, London: Chapman & Hall, 1956** [ZWERYFIKOWANE]
- Wydania: Chapman & Hall 1956; przedruk Science Editions (Nowy Jork) 1963; Methuen University Paperbacks 1964. Istnieje
  przekład rosyjski z przedmową Kołmogorowa (Moskwa 1959). — [CiNii](https://ci.nii.ac.jp/ncid/BA45934167?l=en);
  [Cambridge, recenzja w *Mathematical Gazette*](https://resolve.cambridge.org/core/journals/mathematical-gazette/article/an-introduction-to-cybernetics-by-w-ross-ashby-pp-ix-295-12s-6d-1964-methuen-university-paperbacks/4851101B83C464A322F1043A4768174B)
- Rozdział 6 nosi tytuł „The Black Box”. Wyjściowy przykład to inżynier, który dostaje zaplombowaną skrzynkę z zaciskami
  wejścia i wyjścia i ma wywnioskować, co jest w środku, wyłącznie manipulując wejściami i obserwując wyjścia.
  — [Berrisford, „Ashby's cybernetics”](https://grahamberrisford.com/Bookvol1/2%20Ashbys%20Cybernetics.htm); [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box)
- Ashby: „the theory of the Black Box is merely the theory of real objects or systems” [CYTAT WTÓRNY].
  Komentatorzy czytają to tak: realne obiekty stają się czarnymi skrzynkami, gdy bada się je z coraz większą rozdzielczością.
  — [arXiv 1411.3405, „Building the Observer into the System”](https://arxiv.org/pdf/1411.3405)
- Ashby: „the real objects are in fact all Black Boxes” [CYTAT WTÓRNY, przez Wikipedię]. —
  [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box). Często przytaczane zdanie, że „całe życie operujemy
  czarnymi skrzynkami”, **nie zostało potwierdzone** w żadnym wyniku wyszukiwania. Nie cytować bez sprawdzenia w skanie.
- Glanville (komentarz do Ashby'ego): to, co „robi” czarna skrzynka, zależy zarówno od skrzynki, jak i od obserwatora.
  Opis jest relacją, a nie własnością obiektu. — [Glanville, „A (Cybernetic) Musing: Ashby and the Black Box”](https://ranulphglanville.org.za/wp-content/uploads/2023/06/Ashby-and-the-Black-Box.pdf);
  [Nizami, „Glanville's 'Black Box': what can an observer know?”, PhilArchive](https://philarchive.org/archive/NIZGBB)
- Polski przekład Ashby'ego: wyszukiwanie **nie potwierdziło** polskiego wydania. **[DO WERYFIKACJI]**: z pamięci
  „Wprowadzenie do cybernetyki”, PWN, ok. 1961–1963. Sprawdzić w katalogu BN (katalogi.bn.org.pl). Jeśli przekład nie
  istnieje, cytować z oryginału we własnym tłumaczeniu z adnotacją „tłum. własne”.

**Norbert Wiener, *Cybernetics: Or Control and Communication in the Animal and the Machine*, 1948 (wyd. 2 rozszerzone, 1961)** [ZWERYFIKOWANE]
- Polski przekład: **N. Wiener, *Cybernetyka, czyli sterowanie i komunikacja w zwierzęciu i maszynie*, tłum. J. Mieścicki,
  Warszawa: PWN, 1971** [ZWERYFIKOWANE w dwóch polskich artykułach]. — [Trąbka, „Moje spotkanie z cybernetyką”, *Idea* 11 (1999)](https://repozytorium.uwb.edu.pl/jspui/bitstream/11320/20423/1/Idea_11_1999_J_Trabka_Moje_spotkanie_z_cybernetyka.pdf);
  [Lubański, *Studia Philosophiae Christianae* 1973, t. 9, nr 2](https://bazhum.muzhp.pl/media/texts/studia-philosophiae-christianae/1973-tom-9-numer-2/studia_philosophiae_christianae-r1973-t9-n2-s63-88.pdf)
- Wyd. 2 (1961) zawiera dwa dodatkowe rozdziały. — [Wikipedia: Cybernetics (book)](https://en.wikipedia.com/wiki/Cybernetics_(book))
- Według dziennika Ashby'ego Wiener mówił o „problemie czarnej skrzynki” w Burden Neurological Institute w 1951 r.
  (było już w notatce o Lemie, tu tylko przypomnienie). — [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box)
- **[DO WERYFIKACJI]** Drugi polski Wiener, przydatny do wątku humanistycznego: *Cybernetyka a społeczeństwo* (*The Human
  Use of Human Beings*), Warszawa: Książka i Wiedza, 1960. Wyszukiwanie tego **nie potwierdziło**.

**Polski kontekst recepcji**
- Materiał AGH „Cybernetyczne przygody Stanisława Lema” łączy polską cybernetykę lat 50. i 60. z *Summą*. Może się
  przydać do akapitu o tym, jak Lem czytał Wienera i Ashby'ego. — [AGH, prezentacja PDF](https://kis.agh.edu.pl/wp-content/uploads/2025/05/Cybernetyczne-przygody-Stanislawa-Lema-Prezentacja-Dark.pdf) (nie czytałem całości)

### Inferences
- **Zwrot dla tezy:** jeśli „wszystkie realne obiekty są czarnymi skrzynkami”, to **ręka animatora też jest czarną skrzynką**
  (motoryka, nawyk, zmęczenie, intuicja). Różnica między śladem ręki a śladem maszyny nie polega więc na tym, że jeden
  proces jest przejrzysty, a drugi nie. Polega na tym, **jakiego rodzaju nieprzejrzystość zostawia jaki ślad** i komu
  ufamy, że „wie, co robi”. To mocniejsza i mniej naiwna teza niż „człowiek = jasny, maszyna = ciemna”.
- Wątek obserwatora (Glanville) przyda się w części o halucynacji (pkt 5): „błąd” jest relacją między wyjściem
  a oczekiwaniem obserwatora, a nie stanem skrzynki.

### Gaps
- Brak bezpośredniego dostępu do skanu Ashby'ego (archive.org niedostępne). Do zrobienia: przeczytać rozdz. 6 (§6/1 i nast.)
  i wypisać 2–3 cytaty ze stronami.
- Nie ustaliłem, czy istnieje polski przekład Ashby'ego.

---

## 2. Nieprzejrzystość jako efekt sukcesu, władzy i złożoności: Latour, Pasquale, Burrell, Bridle

### Takeaway
Cztery teksty dają **typologię nieprzejrzystości**. U Latoura skrzynka czernieje, *bo* technika działa. U Pasquale'a
skrzynka jest zamknięta celowo, jako narzędzie władzy. Burrell dzieli nieprzejrzystość na trzy rodzaje: tajemnicę,
analfabetyzm techniczny i nieprzejrzystość wpisaną w samo uczenie maszynowe. Bridle rozszerza to do diagnozy kulturowej:
rośnie złożoność systemów, a maleje nasze ich rozumienie. Dla pracy najważniejszy jest trzeci typ Burrell, bo tylko on
dotyczy *samego modelu*, a nie ludzi, którzy go ukrywają.

### Cited Findings
**Bruno Latour, *Pandora's Hope: Essays on the Reality of Science Studies*, Cambridge, MA: Harvard University Press, 1999** [ZWERYFIKOWANE]
- **Polski przekład: *Nadzieja Pandory. Eseje o rzeczywistości w studiach nad nauką*, tłum. Krzysztof Abriszewski i in.,
  Toruń: Wydawnictwo Naukowe UMK, 2013, 399 s., ISBN 978-83-231-3140-3** [ZWERYFIKOWANE]. Uwaga: w katalogach podtytuł
  występuje raz jako „eseje”, raz jako „esej”; sprawdzić na stronie tytułowej. Rozdział „Działanie przynosi coś
  nieoczekiwanego: fakty, fetysze, fektysze” (tłum. Marcelina Zuber) jest na s. 330–358. — [Indeks przekładów, UŚ](https://pif.us.edu.pl/z.latour.bruno.htm);
  [Digilab UWr](https://digilab.uwr.edu.pl/en/dlibra/publication/122684/dzialanie-przynosi-cos-nieoczekiwanego-fakty-fetysze-fektysze-latuor-bruno);
  [MOCAK, biblioteka](https://en.mocak.pl/library/detail/4363)
- Książka ma glosariusz pojęć. Hasło „blackboxing” jest powszechnie przypisywane właśnie jemu, ale wyszukiwanie **nie
  pokazało** samego hasła. — [Spinuzzi, blog 2005](https://spinuzzi.blogspot.com/2005_05_15_archive.html)
- Definicja w obiegu: blackboxing to sposób, w jaki praca naukowa i techniczna staje się niewidzialna przez własny sukces.
  Gdy maszyna działa sprawnie, patrzy się tylko na wejścia i wyjścia, więc im większy sukces, tym większa nieprzejrzystość
  [CYTAT WTÓRNY]. — [Wikiwand: Blackboxing](https://wikiwand.com/en/Blackboxing). Pojęcie „czarnej skrzynki” Latour
  rozwija też w *Science in Action* (1987); polski przekład tej książki **[DO WERYFIKACJI]**.
- Jednym z tłumaczy i badaczy Latoura w Polsce jest Krzysztof Abriszewski (UMK). Jego teksty o Latourze mogą dać polską
  terminologię („czarnoskrzynkowanie”?). — [RCIN, Abriszewski, PDF](https://rcin.org.pl//Content/66978/PDF/WA248_86935_P-I-2524_abriszewski-czy_o.pdf) (nie czytałem)
- Inne polskie teksty: [pressto.amu.edu.pl](https://pressto.amu.edu.pl/index.php/prt/article/download/453/375/724) (pojawił się w wynikach, treści nie sprawdziłem)

**Frank Pasquale, *The Black Box Society: The Secret Algorithms That Control Money and Information*, Cambridge, MA: Harvard University Press, 2015** [ZWERYFIKOWANE]
- Podwójna metafora: (1) urządzenie rejestrujące, jak monitoring danych czy rejestrator lotu; (2) system, którego działanie
  jest tajne lub nieznane. — [Wikipedia (mirror): The Black Box Society](https://wiki.riteme.site/wiki/The_Black_Box_Society).
  Rok: wyd. I w twardej oprawie z 2015 (część źródeł podaje 2016, czyli wydanie w miękkiej oprawie). Do bibliografii: 2015.
- **Polskiego przekładu nie znaleziono** (wyszukiwanie po polsku bez wyniku). Cytować z oryginału.

**Jenna Burrell, „How the machine 'thinks': Understanding opacity in machine learning algorithms”, *Big Data & Society* 3(1), 2016, DOI 10.1177/2053951715622512** [ZWERYFIKOWANE, open access]
- Trzy formy nieprzejrzystości: (1) celowa tajemnica korporacyjna lub państwowa; (2) analfabetyzm techniczny; (3)
  nieprzejrzystość, która wynika z cech algorytmów uczenia maszynowego i ze skali, w jakiej muszą działać, by były
  użyteczne. — [UC Berkeley iSchool](https://www.ischool.berkeley.edu/research/publications/2016/how-machine-thinks-understanding-opacity-machine-learning-algorithms);
  [DOAJ](https://doaj.org/article/e24df3681a27440f95339729c7a4e28c)
- Zakres: systemy klasyfikacji i rankingu o skutkach społecznych (filtry spamu, wykrywanie oszustw, wyszukiwarki, scoring
  kredytowy itd.). Teza praktyczna: rozpoznanie, *która* forma nieprzejrzystości działa w danym przypadku, decyduje
  o tym, jakie rozwiązania techniczne lub nietechniczne mogą zapobiec szkodom. — [Berkeley iSchool](https://www.ischool.berkeley.edu/research/publications/2016/how-machine-thinks-understanding-opacity-machine-learning-algorithms)
- **[DO WERYFIKACJI]** Burrell pisze, że trzecia forma wynika z niezgodności między matematyczną optymalizacją
  wielowymiarową a ludzkim rozumowaniem i interpretacją semantyczną. Sprawdzić brzmienie w tekście (OA).

**James Bridle, *New Dark Age: Technology and the End of the Future*, London–New York: Verso, 2018** [ZWERYFIKOWANE]
- Przekład niemiecki: C.H. Beck, 2019. — [ZKM](https://zkm.de/en/node/26459)
- Teza: przekonanie, że świat jest zrozumiały przez obliczenia i że więcej danych wystarczy, by zbudować lepszy świat,
  stoi za trendem, w którym rośnie złożoność technologii, a maleje nasze jej rozumienie. Tematy: algorytmy, AI, nadzór,
  tajemnica państwowa, historia sztuki i systemów informacyjnych. — [James Bridle, about](https://www.jamesbridle.com/about); [ZKM](https://zkm.de/en/node/26459)
- **Polskiego wydania „Nowa ciemna epoka” nie znaleziono** (wyszukiwanie bez wyniku). **[DO WERYFIKACJI]** w katalogu BN
  i u wydawców (Karakter, Krytyka Polityczna). Do tego czasu traktować jako nieprzetłumaczoną.
- **[DO WERYFIKACJI]** Bridle jest też autorem *Something Fishy / Elsagate*-owego eseju „Something is wrong on the internet”
  (2017) o automatycznie generowanych filmach dla dzieci na YouTube. To ewentualny ciekawy przypadek „animacji bez autora”.

### Inferences
- **Typologia do rozdziału teoretycznego:** (a) skrzynka *zamknięta* (Pasquale, Burrell 1: tajemnica); (b) skrzynka
  *nieczytelna dla nas* (Burrell 2: kompetencje); (c) skrzynka *z natury ciemna* (Burrell 3, Ashby); (d) skrzynka
  *zaczerniona przez sukces* (Latour). Generatywne AI w animacji łączy wszystkie cztery, ale estetycznie istotne są
  (c) i (d): im „gładszy” wynik, tym mniej widać proces. **Błąd jest momentem, w którym skrzynka się uchyla.** To Latour
  na odwrót: awaria (u Latoura moment otwarcia skrzynki) staje się dla artysty narzędziem poznania.
- Bridle pomaga w tonie eseistycznym (artysta-teoretyk, a nie informatyk), co pasuje do uczelni artystycznej.

### Gaps
- Nie widziałem dokładnego brzmienia hasła „blackboxing” w glosariuszu *Pandora's Hope* ani strony w przekładzie polskim
  (UMK 2013). To priorytet: polski przekład jest dostępny, więc cytat powinien pochodzić z wydania polskiego.
- Polskie wydania Pasquale'a i Bridle'a nie zostały potwierdzone ani wykluczone w katalogu BN.

---

## 3. Lem: „Czarna skrzynka” w *Summie technologiae* i *Golem XIV*. Co dodać do wcześniejszej notatki?

### Takeaway
Wcześniejsza notatka ustaliła miejsce podrozdziału. Nowe jest to, że w podrozdziale „Czarna skrzynka” Lem opisuje
regulator, który **optymalizuje, nie rozumiejąc**: wychwytuje korelacje, nie znając przyczyn, i działa „nie wiedząc,
co czyni”. To najkrótsza możliwa definicja dzisiejszego modelu generatywnego, napisana w 1964 r. Golem XIV jest
przeciwieństwem: maszyna, która *rozumie więcej*, a mimo to (albo dlatego) przestaje być dla nas czytelna.

### Cited Findings
**Stanisław Lem, *Summa technologiae*, Kraków: Wydawnictwo Literackie, 1964** [ZWERYFIKOWANE]
- Pierwsze wydanie: Wydawnictwo Literackie, 1964. W spisie treści podrozdział „Czarna skrzynka” sąsiaduje z rozdziałem
  „Intelektronika”. — [Encyklopedia Fantastyki](https://encyklopediafantastyki.pl/index.php?title=Summa_technologiae);
  [Stanisław Lem Wiki, wyd. WL 1964](https://stanislaw-lem.fandom.com/wiki/Summa_Technologiae_Polish_WL_1964);
  [Wydawnictwo Literackie, wyd. aktualne](https://www.wydawnictwoliterackie.pl/index.php/produkt/3795/summa-technologiae)
- „Intelektronika”: termin Lema na sztuczną inteligencję, ukuty w *Summie*. — [Rok Lema / RMF Classic, „Intelektronika”](https://roklema.pl/intelektronika/)
- Fragment „Czarnej skrzynki” (w obiegu przez rosyjskie Wikicytaty, więc **możliwy przekład zwrotny**): czarna skrzynka
  jako regulator ma optymalizować stosunki ekonomiczne i będzie działała „jeszcze bardziej pośrednio, stopniowo, «nie
  wiedząc, co czyni»” [CYTAT WTÓRNY]. — [Wikicytaty (ros.): Сумма технологии](https://ru.wikiquote.org/wiki/%D0%A1%D1%83%D0%BC%D0%BC%D0%B0_%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D0%B8).
  **Przed cytowaniem odszukać polskie brzmienie w wydaniu WL.**
- Wątek z forum lemologicznego: Lem opisuje czarne skrzynki jako układy, w których *celowo nie wykonano* wszystkich
  połączeń między podukładami, a urządzenie nadrzędne samo kieruje przełączeniami [CYTAT WTÓRNY, forum]. — [forum.lem.pl, „Akademia Lemologiczna [Summa]”](https://forum.lem.pl/index.php?topic=1570.120)
- Angielski przekład *Summy*: Joanna Zylinska, University of Minnesota Press, 2013 (już w poprzedniej notatce). To ważny
  łącznik: **ta sama badaczka przełożyła Lema i napisała *AI Art***. Patrz pkt 6.

**Stanisław Lem, *Golem XIV*** **[DO WERYFIKACJI: dane wydania]**
- Z wcześniejszej notatki: wykłady superkomputera, który odmawia roli wojskowej i przerywa kontakt; jedyną wspólną cechą
  z ludźmi ma być ciekawość. — [Wikipedia: Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV)
- **[DO WERYFIKACJI]** Bibliografia: wstęp do Golema ukazał się najpierw w zbiorze *Wielkość urojona* (Czytelnik, 1973),
  całość jako *Golem XIV* (Wydawnictwo Literackie, 1981). W powieści występuje też druga maszyna, „Honest Annie”, która
  w ogóle odmawia komunikacji. Limit wyszukiwań nie pozwolił tego potwierdzić.

### Inferences
- **„Nie wiedząc, co czyni”** to gotowy łącznik z pkt 5: jeśli maszyna „nie wie, co czyni”, to nie może się *pomylić*
  w ludzkim sensie, bo nie ma intencji, od której mogłaby się odchylić. Lem w 1964 r. daje więc filozoficzną podstawę
  do krytyki terminu „halucynacja”.
- Para Lemowska do pracy: **regulator z *Summy*** (ciemny, bo głupi, czyli statystyka bez rozumienia) kontra **Golem**
  (ciemny, bo za mądry). Dzisiejsza generatywna AI jest bliżej pierwszego, a dyskurs marketingowy sprzedaje ją jako drugiego.
  To dobra oś krytyczna.

### Gaps
- Brak polskiego brzmienia cytatu z „Czarnej skrzynki” i numeru strony. Sięgnąć po wydanie WL (np. 2010 lub nowsze)
  i wypisać 2–3 zdania.
- Dane wydawnicze *Golema XIV* i wątek Honest Annie niezweryfikowane.

---

## 4. Krytyczna teoria AI: materialność, praca, klasyfikacja, rekursja (Crawford, Crawford i Paglen, Pasquinelli, Shumailov i in.)

### Takeaway
Ta grupa „otwiera skrzynkę” od zewnątrz. Nie pyta, co dzieje się w wagach sieci, tylko **z czego i z czyjej pracy
skrzynka jest zrobiona**: z surowców i pracy (Crawford), z etykiet i taksonomii (Crawford i Paglen), z podziału pracy
i jej automatyzacji (Pasquinelli). Shumailov i in. pokazują, co się dzieje, gdy skrzynka karmi się własnymi wyjściami:
**znika to, co rzadkie**, czyli dokładnie to, co w sztuce nazywamy indywidualnym śladem.

### Cited Findings
**Kate Crawford, *Atlas of AI: Power, Politics, and the Planetary Costs of Artificial Intelligence*, New Haven–London: Yale University Press, 2021** [ZWERYFIKOWANE]
- **Polski przekład: *Atlas sztucznej inteligencji. Władza, pieniądze i środowisko naturalne*, tłum. Tadeusz Chawziuk,
  konsultacja: dr Kamil Filipek, Kraków: Bo.wiem / Wydawnictwo Uniwersytetu Jagiellońskiego, 2024, 336 s.,
  ISBN 978-83-233-5326-3** (premiera 28.02.2024). — [WUJ](https://wuj.pl/en/book/atlas-sztucznej-inteligencji)
- Polska recenzja: Ewa Drygalska, „Księga ekskursji przez nieznane lądy sztucznej inteligencji”, *Widok. Teorie i praktyki
  kultury wizualnej* 2024, nr 38. — [Widok](https://www.pismowidok.org/pl/archiwum/2024/38-cyfrowe-splatania/ksiega-ekskursji?getPdf=1)
- **[DO WERYFIKACJI]** Rozdziały oryginału: Earth, Labor, Data, Classification, Affect, State, Power. Najczęściej
  przytaczana teza: AI „is neither artificial nor intelligent”. Brzmienie i stronę sprawdzić w polskim wydaniu.

**Kate Crawford, Trevor Paglen, „Excavating AI: The Politics of Images in Machine Learning Training Sets”, 2019 (excavating.ai)** [ZWERYFIKOWANE]
- Pytania wyjściowe: skąd pochodzą zdjęcia, dlaczego ludzie zostali opisani tak, a nie inaczej, i jaka polityka działa,
  gdy obrazy łączy się z etykietami i używa do trenowania systemów technicznych. — [SSRC MediaWell](https://just-tech.ssrc.org/citation/excavating-ai-the-politics-of-images-in-machine-learning-training-sets/);
  [przedruk w *The Brooklyn Rail / Biennial* (PDF)](https://archive.biennial.com/journal/issue-9/pdf/excavating-ai-the-politics-of-images-in-machine-learning-training-sets)
- Przedmiot: kategoria „person” w ImageNecie, czyli zdjęcia ściągnięte z internetu i etykietowane przez nisko opłacanych
  pracowników Amazon Mechanical Turk. Towarzyszący projekt artystyczny *ImageNet Roulette* stał się viralem. Po nim
  ImageNet ogłosił usunięcie kategorii osób (w prasie: ok. 600 tys. zdjęć). — [Artforum](https://www.artforum.com/news/image-database-purges-600k-photos-after-trevor-paglen-project-reveals-biases-80829);
  [The Art Newspaper](https://www.theartnewspaper.com/2019/09/23/leading-online-database-to-remove-600000-images-after-art-project-reveals-its-racist-bias)
- Polemika: Michael Lyons, „Excavating 'Excavating AI'” (arXiv 2009.01215) zarzuca esejowi błąd taksonomiczny.
  W pracy warto to odnotować dla rzetelności. — [ar5iv 2009.01215](https://ar5iv.labs.arxiv.org/html/2009.01215)
  (autorstwo Lyonsa **[DO WERYFIKACJI]**)
- Dla pracy artystycznej to przykład **artysty jako „archeologa” skrzynki**: Paglen otwiera ją praktyką, nie tylko tekstem.

**Matteo Pasquinelli, *The Eye of the Master: A Social History of Artificial Intelligence*, London–New York: Verso, 2023 (10.10.2023), 272 s., ISBN 9781788730068** [ZWERYFIKOWANE]
- Teza: wewnętrzna logika AI pochodzi z pracy i stosunków społecznych, a nie z naśladowania mózgu. Autonomia AI to
  fantazja, a jej „tajemnica” to automatyzacja pracy w najwyższym stopniu, a nie inteligencja jako taka (parafraza blurbu
  wydawcy). — [matteopasquinelli.com](https://matteopasquinelli.com/the-eye-of-the-master/); [London Review Bookshop](https://www.londonreviewbookshop.co.uk/stock/the-eye-of-the-master-a-social-history-of-artificial-intelligence-matteo-pasquinelli)
- Struktura: część o epoce przemysłowej (Babbage, „machinery question”, Marksowski *general intellect*, abstrakcja pracy)
  i część o epoce informacji (cybernetyka, rozpoznawanie wzorców, Hayek i koneksjonizm, wynalezienie perceptronu).
  Zakończenie: „The Automation of General Intelligence”. Shortlista Deutscher Prize 2024. Wersja rozdz. 4 ukazała się
  wcześniej w *Radical Philosophy* 2.06 (2019). — [matteopasquinelli.com](https://matteopasquinelli.com/the-eye-of-the-master/)
- **Polskiego przekładu nie znaleziono** (nie szukałem osobno, bo skończył się limit) **[DO WERYFIKACJI]**.

**Ilia Shumailov, Zakhar Shumaylov, Yiren Zhao, Nicolas Papernot, Ross Anderson, Yarin Gal, „AI models collapse when trained on recursively generated data”, *Nature* 631 (8022), 2024, s. 755–759, DOI 10.1038/s41586-024-07566-y** [ZWERYFIKOWANE]
- Abstrakt: bezkrytyczne używanie treści wygenerowanych przez modele do trenowania powoduje nieodwracalne defekty, w których
  „tails of the original content distribution disappear” (znikają ogony pierwotnego rozkładu). Zjawisko nazwano „model
  collapse”; dotyczy LLM, VAE i GMM. — [RePEc/IDEAS](https://ideas.repec.org/a/nat/nature/v631y2024i8022d10.1038_s41586-024-07566-y.html)
- We wczesnej fazie model traci wariancję i wydajność na danych mniejszościowych, choć ogólne wyniki mogą się nawet
  poprawiać, więc kolaps jest trudny do zauważenia. — [Gizmodo](https://gizmodo.com/ai-learning-from-its-own-nonsense-might-just-self-destruct-experts-warn-2000478095);
  [Wikipedia (mirror): Model collapse](https://wiki.krisyotam.com/content/wikipedia_en_all_nopic_2026-03/Model_collapse)
- (Dane bibliograficzne są też w `Historia dla filmu o czarnej kostce/zjawiska_ai_inspiracje.md`; tu tylko potwierdzenie.)

### Inferences
- **Pasquinelli i Crawford/Paglen przesuwają „ślad maszyny” w stronę „śladu ręki”**. W skrzynce są ręce: etykieciarzy,
  moderatorów, autorów danych treningowych (także animatorów!). Ślad maszyny jest więc **uśrednionym śladem wielu
  anonimowych rąk**. To bardzo dobra, nieoczywista teza dla pracy o śladzie ręki.
- **Model collapse to estetyczny argument za błędem ludzkim:** jeśli rekursja maszyny usuwa „ogony” (rzadkie, dziwne,
  idiosynkratyczne), to błąd ręki, czyli odchylenie od normy, jest dokładnie tym, czego statystyka nie odtworzy. Uwaga:
  nie przesadzać. Artykuł dotyczy trenowania na danych syntetycznych, a nie estetyki. Używać jako analogii, nie dowodu.

### Gaps
- Brak cytatów z polskiego wydania *Atlasu* (Bo.wiem 2024). Warto wypisać fragmenty z rozdziałów „Praca” i „Klasyfikacja”.
- Nie sprawdziłem polskich przekładów Pasquinellego ani autorstwa polemiki z „Excavating AI”.

---

## 5. „Halucynacja”: skąd termin, dlaczego jest krytykowany i czy to w ogóle błąd?

### Takeaway
Krytyka idzie trzema drogami. **Lingwistyczna** (Bender, Gebru i in.): model zszywa formy językowe bez odniesienia
do znaczenia, a sens jest „w oku patrzącego”. **Filozoficzna** (Hicks, Humphries, Slater): to nie halucynacja, tylko
*bullshit* we Frankfurtowskim sensie, bo ten sam proces produkuje zdania prawdziwe i fałszywe, obojętny na prawdę.
**Kliniczna** (Østergaard i Nielbo): metafora jest nieprecyzyjna i stygmatyzująca. Wniosek dla pracy: tak zwana
halucynacja **nie jest awarią mechanizmu, tylko jego normalnym działaniem**, które *obserwator* ocenia jako błąd.

### Cited Findings
**Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, Shmargaret Shmitchell [Margaret Mitchell], „On the Dangers of Stochastic Parrots: Can Language Models Be Too Big? 🦜”, w: *Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency (FAccT '21)*, New York: ACM, 2021, s. 610–623, DOI 10.1145/3442188.3445922** [ZWERYFIKOWANE; DOI z mojej wiedzy, zgodny z linkiem ACM]
- Definicja: model językowy to system, który „haphazardly stitching together sequences of linguistic forms it has observed
  in its vast training data, according to probabilistic information about how they combine, but without any reference to
  meaning: a stochastic parrot” (s. 616–617 według Quote Investigator) [CYTAT WTÓRNY, ale z podaną stroną]. —
  [Quote Investigator](https://quoteinvestigator.com/2022/10/07/word-parrot/); [Wikipedia: Stochastic parrot](https://Www.wikipedia.org/wiki/Stochastic_parrot)
- „Shmargaret Shmitchell” to pseudonim Margaret Mitchell. Termin ukuła Bender (Gebru przyznała jej autorstwo).
  — [Quote Investigator](https://quoteinvestigator.com/2022/10/07/word-parrot/)
- **[DO WERYFIKACJI]** W tekście jest też myśl, że spójność tekstu modelu jest „in the eye of the beholder”, czyli że
  sens dopisuje czytelnik. Sprawdzić brzmienie w PDF ACM (OA).

**Michael Townsen Hicks, James Humphries, Joe Slater, „ChatGPT is bullshit”, *Ethics and Information Technology* 26, art. 38, 2024, DOI 10.1007/s10676-024-09775-5** (online 8.06.2024; korekta: *EIT* 26, 46, DOI 10.1007/s10676-024-09785-3) [ZWERYFIKOWANE, open access; wersja w repozytorium Glasgow: [eprints.gla.ac.uk/327588](https://eprints.gla.ac.uk/327588/1/327588.pdf)]
- Teza z abstraktu: nieprawdy produkowane przez LLM lepiej opisywać jako *bullshit* w sensie Frankfurta (*On Bullshit*,
  2005), bo modele nie śledzą prawdziwości swoich wypowiedzi. Takie ujęcie lepiej niż „halucynacja” przewiduje i wyjaśnia
  ich zachowanie. — [Paperity](https://paperity.org/p/329926690/chatgpt-is-bullshit); [beSpacific](https://bespacific.com/?p=107126)
- Rozróżnienie: **soft bullshit** to wypowiedź obojętna na prawdę, bez zamiaru wprowadzenia w błąd co do intencji mówiącego.
  Według autorów ChatGPT jest *co najmniej* soft bullshitterem. **Hard bullshit** wymaga aktywnej próby zwiedzenia słuchacza
  co do własnych zamiarów. To, że ChatGPT jest hard bullshitterem, jest bardziej sporne, bo zależy od przypisania mu intencji
  (np. przez projekt, który ma sprawiać wrażenie dbania o prawdę). — [streszczenie, LLRX](https://www.llrx.com/2024/08/chatgpt-is-bullshit/);
  [Substack, Estes](https://llmpromptu.substack.com/p/is-chatgpt-bullshit) [parafrazy; dokładne brzmienie sprawdzić w PDF]
- Krytyka „halucynacji”: termin antropomorfizuje (sugeruje percepcję, której model nie ma). Ponieważ ten sam proces
  daje wyjścia prawdziwe i fałszywe, słowo „halucynacja” pozwala producentom zrzucać winę na „chwilową usterkę” modelu.
  — [streszczenia, LLRX](https://www.llrx.com/2024/08/chatgpt-is-bullshit/); [Pivot to AI](https://pivot-to-ai.com/2024/06/29/chatgpt-is-bullshit-scientifically-speaking/) [parafrazy]
- Polemika: krytycy zarzucają, że „soft bullshit” to wygodne wyminięcie wymogu intencji i że sam termin *bullshit* też
  antropomorfizuje. — [Substack, Estes](https://llmpromptu.substack.com/p/is-chatgpt-bullshit); [AI Goes to College](https://aigoestocollege.substack.com/p/chatgpt-isnt-bullhit)

**Søren Dinesen Østergaard, Kristoffer Laigaard Nielbo, „False Responses From Artificial Intelligence Models Are Not Hallucinations”, *Schizophrenia Bulletin* 49(5), 2023, s. 1105–1107, DOI 10.1093/schbul/sbad068** (online 23.05.2023) [ZWERYFIKOWANE]
- **Korekta do zlecenia: drugi autor to Nielbo, nie „Nielsen”.**
- Teza: w medycynie halucynacja to percepcja bez zewnętrznego bodźca, a błędne odpowiedzi AI tej definicji nie spełniają.
  Metafora jest nieprecyzyjna i stygmatyzuje osoby doświadczające halucynacji. Proponują konkretniejsze nazwy, np. „non
  sequitur” czy „hasty generalization”. — [PMC10483440](https://pmc.ncbi.nlm.nih.gov/articles/PMC10483440/);
  [Aarhus University, CHC](https://chc.au.dk/news/view/artikel/new-article-in-schizophrenia-bulletin-false-responses-from-artificial-intelligence-models-are-not-hallucinations)
- Kontynuacja: Østergaard w 2025 r. pisał o chatbotach i urojeniach („AI psychosis”). — [PsyPost](https://www.psypost.org/chatgpt-psychosis-this-scientist-predicted-ai-induced-delusions-two-years-later-it-appears-he-was-right/)

**Inne do krytyki metafory**
- „AI Hallucinations: A Misnomer Worth Clarifying”, arXiv 2401.06796 (2024): przegląd definicji „halucynacji” w literaturze
  AI. — [arXiv 2401.06796](https://arxiv.org/pdf/2401.06796) (autorzy wg mojej wiedzy: N. Maleki, B. Padmanabhan, K. Dutta **[DO WERYFIKACJI]**)
- **[DO WERYFIKACJI]** Wątek terminologiczny „konfabulacja” zamiast „halucynacji” pojawia się w literaturze neurokognitywnej
  i ML. Nie szukałem źródła w tej sesji.

### Inferences: stanowisko, czy „halucynacja” AI to w ogóle błąd
**Teza robocza (do rozwinięcia w pracy):** *Halucynacja AI nie jest błędem w tym samym sensie co błąd ręki.* Uzasadnienie:
1. **Brak intencji, od której można się odchylić.** Błąd ręki to rozjazd między zamiarem a wykonaniem (drżenie, zmęczenie,
   nawyk) i dlatego jest *śladem*, czyli indeksem ciała. Model nie ma zamiaru „trafienia w prawdę”. Lem: działa
   „nie wiedząc, co czyni”. Hicks i in.: obojętność na prawdę.
2. **Ten sam mechanizm daje „trafienie” i „halucynację”.** Nie ma osobnego „trybu awarii”: fałszywe zdanie, szósty palec
   czy morfujący kadr powstają tą samą operacją co poprawny wynik (Hicks i in.; Bender i in.). Z perspektywy skrzynki
   wszystko jest wyjściem, a „halucynacją” jest dopiero dla nas.
3. **Błąd jest relacją obserwatora** (Ashby i Glanville): kategorię „błędu” dopisuje odbiorca, który oczekuje prawdy
   (tekst) albo spójności świata przedstawionego (obraz, ruch). W generowaniu obrazów „halucynowanie” jest wręcz *funkcją*
   systemu, bo zamówiliśmy coś, czego nie było.
4. **Słowo „halucynacja” jest metaforą zarazem uczłowieczającą i rozgrzeszającą** (Østergaard i Nielbo; Hicks i in.):
   przypisuje maszynie przeżycie, a producentowi zdejmuje odpowiedzialność. W pracy warto więc pisać o „tak zwanej
   halucynacji” albo wprowadzić własny termin opisowy, np. **artefakt statystyczny** czy **ślad uśrednienia**.
- **Konsekwencja dla „estetyki błędu”:** błąd AI jest *estetycznie* błędem (widz go czyta jako usterkę), ale *ontologicznie*
  nie jest błędem. To zderzenie jest ciekawe artystycznie. Glitch ręki mówi: „tu był człowiek”, a tak zwana halucynacja
  mówi: „tu nie było nikogo, kto mógłby się pomylić”. To mocny kontrapunkt do tezy o śladzie.
- Zastrzeżenie uczciwości: w technicznym języku ML „hallucination” bywa zdefiniowana operacyjnie (wynik niezgodny ze źródłem
  lub z danymi), więc *w sensie inżynierskim* jest błędem względem specyfikacji. Stanowisko pracy powinno to przyznać
  i rozdzielić **błąd względem specyfikacji** (inżynierski) od **błędu względem intencji** (artystyczny, ludzki).

### Gaps
- Nie przeczytałem pełnych tekstów Hicksa i in. ani Bender i in. (sieć zablokowana). Dosłowne cytaty o „halucynacji”
  z Hicksa trzeba wziąć z PDF w repozytorium Glasgow i dopisać strony.
- Nie znalazłem tekstu, który krytykowałby „halucynację” konkretnie w odniesieniu do **obrazu/wideo** (wszystkie dotyczą
  LLM). To luka w literaturze i szansa na oryginalny wkład pracy.

---

## 6. Sztuka i estetyka AI oraz źródła polskie: Zylinska, Zawojski, Przegalińska

### Takeaway
Zylinska jest naturalnym pomostem: tłumaczka *Summy* Lema i autorka dwóch kluczowych książek o AI w sztuce i fotografii,
obu w open access. Z polskich autorów najpewniejszy jest Zawojski (2025, OA). Przegalińska to popularno-naukowy głos
o AI w polskim obiegu, ale **dane jej książek nie zostały w tej sesji zweryfikowane**.

### Cited Findings
**Joanna Zylinska, *AI Art: Machine Visions and Warped Dreams*, London: Open Humanities Press, 2020 (seria Media : Art : Write : Now), OA** [ZWERYFIKOWANE wcześniej]
- Teza: aby zrozumieć AI w sztuce, trzeba wyjść poza estetykę i zapytać o miejsce człowieka w układzie technicznym:
  o pracę, robotyzację i wymieranie. — [OHP](https://www.openhumanitiespress.org/books/titles/ai-art); szczegóły
  w `Estetyka błędu w animacji/ai_estetyka_bledu.md`.
- **[DO WERYFIKACJI]** Krytyka „AI art” typu DeepDream/GAN jako estetyki przewidywalnej, efektownej, „psychodelicznej”
  (w tytule „warped dreams”), a więc maszynowe „śnienie” jako *styl*, a nie wgląd. Sprawdzić w tekście.

**Joanna Zylinska, *The Perception Machine: Our Photographic Future between the Eye and AI*, Cambridge, MA: MIT Press, 2023, OA (Direct to Open)** [ZWERYFIKOWANE]
- „Maszyna percepcji” ma dwa sensy: (1) techniczny świat obrazów i ich infrastruktur, (2) kondycja społeczno-polityczna,
  która wynika z automatyzacji widzenia. Metoda: teoria mediów i neuronauka, „remiks Flussera i Virilio”. Pojęcia m.in.
  „loser images” i „sensography”. W książce są projekty autorki, część współtworzona z AI. — [SDU CultTech](https://www.sdu.dk/en/forskning/cult-tech/news_culttech/the_perception_machine);
  [mediarep](https://mediarep.org/entities/book/ee2ac1e8-13b8-46b2-b9c8-e68b30e2458f/full); [LitSciArts](https://litsciarts.org/?p=6114)
- Nie znalazłem potwierdzenia, że Zylinska pisze wprost o „halucynacji” AI. Nie przypisywać jej tego bez lektury.
- Polskich przekładów obu książek nie znaleziono (wcześniejsza notatka `zrodla_polskie.md`).

**Piotr Zawojski** [ZWERYFIKOWANE wcześniej, szczegóły w `Estetyka błędu w animacji/zrodla_polskie.md`]
- *Cztery eseje o sztuce i kulturze w czasach AI*, Katowice: Wydawnictwo UŚ, 2025, OA (wariant tytułu do sprawdzenia
  na stronie tytułowej). — [PDF, Wyd. UŚ](https://monograph.us.edu.pl/index.php/wydawnictwo/catalog/download/PN.4313/539/349?inline=1)
- „Kulturowe i filozoficzne konteksty ekspansji sztucznej inteligencji”, *Konteksty* 2025, nr 2 (349), s. 209–216
  (pasożyt Serresa, dominacja algorytmiczna). — [Academia.edu](https://www.academia.edu/143905403/Piotr_Zawojski_Kulturowe_i_filozoficzne_konteksty_ekspansji_sztucznej_inteligencji)
- **[DO WERYFIKACJI]** Czy Zawojski używa pojęcia „czarnej skrzynki”, np. przez Flussera (aparat jako czarna skrzynka
  w *Ku filozofii fotografii*)? Nie sprawdzone: wyczerpał się limit wyszukiwań. Pomost Flusser → Zawojski → Zylinska
  („Flusser–Virilio remix”) jest bardzo prawdopodobny i wart sprawdzenia w PDF.

**Aleksandra Przegalińska** **[DO WERYFIKACJI: całość]**
- Z mojej wiedzy (bez potwierdzenia w tej sesji): *Sztuczna inteligencja. Nieludzka, arcyludzka* (współautor Paweł
  Oksanowicz, Kraków: Znak, 2020); *Converging Minds: The Creative Potential of Collaborative AI* (z Dariuszem Jemielniakiem,
  MIT Press, 2024?); *Strategizing AI in Business and Education* (z D. Jemielniakiem, Cambridge UP, 2023). Wyszukiwanie
  zwróciło wyniki niezwiązane. **Nie wpisywać do bibliografii bez sprawdzenia w katalogu BN / u wydawcy.**
- Przydatność: raczej kontekst popularyzatorski i perspektywa „współpracy” człowiek–AI, czyli kontrapunkt do krytycznej
  linii Crawford/Pasquinelli, a nie źródło teorii błędu.

**Flusser (wzmianka)** **[DO WERYFIKACJI]**
- Vilém Flusser, *Ku filozofii fotografii*, tłum. J. Maciejczyk, Katowice: Wydawnictwo Uniwersytetu Śląskiego, 2015
  (wcześniejsze polskie wydanie: 2004?), z pojęciem aparatu jako czarnej skrzynki. Niesprawdzone w tej sesji, ale
  tematycznie kluczowe dla połączenia czarnej skrzynki z *obrazem* (a nie tylko z algorytmem decyzyjnym).

### Inferences
- **Zylinska łączy cały materiał:** przełożyła Lema (czarna skrzynka, intelektronika) i pisze o AI w sztuce oraz
  o automatyzacji widzenia. Można jej użyć jako „mostu” w strukturze rozdziału: Lem (1964) → Zylinska (2013 przekład,
  2020, 2023).
- Flusser jest prawdopodobnie *brakującym ogniwem* między cybernetyczną czarną skrzynką a teorią obrazu. Fotograf nie
  wie, co dzieje się w aparacie, i gra jego programem. To prosto przenosi się na generatywne AI i na animatora pracującego
  z AI. Zdecydowanie warto dodać (osobny research).

### Gaps
- Dane Przegalińskiej i Flussera niezweryfikowane.
- Nie wiem, czy Zawojski 2025 analizuje błąd lub halucynację; trzeba przejrzeć spis treści PDF.

---

## 7. Synteza: „core 5”, jak przedstawić impuls (czarną skrzynkę) i stanowisko wobec halucynacji

### Takeaway
Najmocniejszy, najlepiej udokumentowany (i dostępny po polsku lub w OA) zestaw to: **Ashby → Latour → Lem → Burrell →
Hicks i in.** (z Crawford jako szóstą pozycją w polskim przekładzie). Ta linia prowadzi od czarnej skrzynki jako
metody, przez skrzynkę jako efekt sukcesu i jako regulator „nie wiedzący, co czyni”, po typologię nieprzejrzystości
i krytykę „halucynacji”.

### Cited Findings
- „Core 5” (uzasadnienie w pkt 1–5):
  1. **W. R. Ashby, *An Introduction to Cybernetics* (1956), rozdz. 6 „The Black Box”.** Źródło pojęcia; teza o realnych
     obiektach jako czarnych skrzynkach; obserwator (Glanville). — [Wikipedia: Black box](https://en.wikipedia.org/wiki/Black_box); [arXiv 1411.3405](https://arxiv.org/pdf/1411.3405)
  2. **B. Latour, *Nadzieja Pandory* (UMK 2013; oryg. 1999).** Blackboxing: niewidzialność przez sukces. Polski przekład
     daje cytowalne polskie brzmienie. — [Indeks przekładów UŚ](https://pif.us.edu.pl/z.latour.bruno.htm)
  3. **S. Lem, *Summa technologiae* (WL 1964), podrozdz. „Czarna skrzynka”.** Regulator, który optymalizuje „nie wiedząc,
     co czyni”; polski klasyk na uczelni polskiej. — [Encyklopedia Fantastyki](https://encyklopediafantastyki.pl/index.php?title=Summa_technologiae)
  4. **J. Burrell, „How the machine 'thinks'” (2016, OA).** Trzy formy nieprzejrzystości: precyzyjne narzędzie
     analityczne. — [Berkeley iSchool](https://www.ischool.berkeley.edu/research/publications/2016/how-machine-thinks-understanding-opacity-machine-learning-algorithms)
  5. **M. T. Hicks, J. Humphries, J. Slater, „ChatGPT is bullshit” (2024, OA)** (+ Østergaard i Nielbo 2023 jako krótkie
     uzupełnienie). Krytyka „halucynacji”: ten sam proces dla prawdy i fałszu. — [eprints Glasgow](https://eprints.gla.ac.uk/327588/1/327588.pdf); [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10483440/)
  - Rezerwa: Crawford, *Atlas sztucznej inteligencji* (Bo.wiem 2024), czyli skrzynka materialna i praca; Pasquinelli
    (2023), czyli „ręce w maszynie”; Zylinska (2020/2023), czyli estetyka; Shumailov i in. (2024), czyli zanik „ogonów”.

### Inferences
**Jak przedstawić impuls (czarną skrzynkę) w pracy: propozycja na 3–4 zdania:**
> Punktem wyjścia pracy było pytanie o czarną skrzynkę: pojęcie, którym cybernetyka lat 50. (Ashby) opisywała system
> znany tylko z wejść i wyjść, a które Lem już w 1964 roku zastosował do maszyny działającej „nie wiedząc, co czyni”.
> Generatywna AI uczyniła to pytanie praktycznym problemem animatora: wpisuję polecenie, otrzymuję ruch, ale nie wiem,
> co wydarzyło się pomiędzy. Jedynym miejscem, w którym skrzynka się uchyla, jest błąd: zniekształcona dłoń, morfujący
> kadr, tak zwana halucynacja. Dlatego pytam o błąd jako *ślad*: co mówi o procesie błąd ręki, a co błąd maszyny?

(Zdanie z Lemem oprzeć na polskim brzmieniu z wydania WL po weryfikacji.)

**Stanowisko wobec halucynacji (skrót do tezy):** tak zwana halucynacja AI **nie jest błędem w sensie ludzkim**, bo
nie ma intencji, od której mogłaby się odchylić, a powstaje tym samym mechanizmem co poprawny wynik. Jest błędem
**względem specyfikacji i względem oczekiwań obserwatora**. Estetycznie działa jak błąd, ontologicznie jest normalnym
wyjściem statystyki. Stąd centralna opozycja pracy: **błąd ręki = ślad obecności (ktoś chciał i nie trafił); „błąd”
maszyny = ślad nieobecności (nikt niczego nie chciał, a uśrednienie wielu cudzych rąk dało wynik nieprawdopodobny)**.

### Gaps
- Wszystkie dosłowne cytaty oznaczone [CYTAT WTÓRNY] wymagają sprawdzenia w źródle i dopisania stron przed użyciem w pracy.
- Do zrobienia w kolejnej sesji (przy działającej sieci): polski cytat z „Czarnej skrzynki” (Lem), hasło „blackboxing”
  w *Nadziei Pandory*, katalog BN dla Ashby'ego, Bridle'a, Pasquale'a, Przegalińskiej, Flussera, a także sprawdzenie,
  czy Zawojski 2025 pisze o czarnej skrzynce lub błędzie.
