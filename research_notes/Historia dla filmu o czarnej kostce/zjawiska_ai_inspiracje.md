# Zjawiska współczesnej AI (2022–2026) jako zalążki fabularne i metafory dla filmu o czarnej kostce

Kontekst: krótki film animowany, czarna kostka = AI / czarna skrzynka, która „atakuje” medium filmowe; ton groteskowy; ma komentować sytuację bez moralizowania. Praca pisemna: estetyka błędu (błąd ręki vs błąd AI).

Legenda wiarygodności: **[pewne]** — potwierdzone w źródle pierwotnym lub kilku niezależnych; **[do sprawdzenia]** — tylko źródła wtórne lub rozbieżności; **[niepotwierdzone]** — nie znalazłem źródła.

---

## Pytanie 1: Które zjawiska mają silną metaforę wizualną lub dramaturgiczną?

### Takeaway
Najmocniejszy potencjał wizualny mają zjawiska, które są *procesami przemiany obrazu*: zapadanie się modelu (obraz kopiowany z kopii aż do zaniku), zbieżność obrazów do „windowej muzyki wizualnej” (12 motywów), zatrucie danych (obraz, który dla człowieka jest psem, a dla maszyny kotem) oraz trend „Ghibli” (styl jednego mistrza wchłonięty i rozmnożony w milionach kopii, aż „topią się GPU”). Ukryta praca ludzka i ślad energetyczny dają silną metaforę *wnętrza kostki* (co/kto naprawdę jest w środku).

### Cited Findings

**A. Model collapse / „Habsburg AI”**
- Artykuł: Shumailov, Shumaylov, Zhao, Papernot, Anderson, Gal, „AI models collapse when trained on recursively generated data”, *Nature* 631, s. 755–759 (lipiec 2024), DOI 10.1038/s41586-024-07566-y. **[pewne]** — [Oxford OATML](https://oatml.cs.ox.ac.uk/publications/202407_Shumailov_ModelCollapse.html); [PDF, Edinburgh](https://www.pure.ed.ac.uk/ws/portalfiles/portal/460496122/ShumailovEtalNature2024AIModelsCollapseWhen.pdf)
- Mechanizm: trening na wynikach wcześniejszych modeli powoduje nieodwracalne defekty — znikają „ogony” rozkładu, czyli rzadkie, nietypowe treści; zjawisko dotyczy LLM, VAE i GMM. **[pewne]** — [OATML](https://oatml.cs.ox.ac.uk/publications/202407_Shumailov_ModelCollapse.html)
- W eksperymentach rekurencyjnie trenowane modele językowe zaczynały powtarzać frazy; autorzy wnioskują, że dane z prawdziwych interakcji ludzkich będą coraz cenniejsze. **[pewne, źródło wtórne zgodne z abstraktem]** — [TechXplore](https://techxplore.com/news/2024-07-ai-collapse-llms.html)
- Termin „Habsburg AI” (analogia do degeneracji dynastii przez chów wsobny) przypisywany Jathanowi Sadowskiemu (Monash University). **[do sprawdzenia — atrybucję potwierdza tylko słownik slangu, nie znalazłem źródła pierwotnego, prawdopodobnie wpis na X/Twitterze z 2023]** — [explainx.ai](https://explainx.ai/dictionary/habsburg-ai); por. esej [„Habsburg AI: Portrait of a metaphor and its family”](https://makingsciencepublic.com/tag/design/)

**B. Zbieżność estetyczna / uśrednianie kultury**
- Hintze, Proschinger Åström, Schossau, „Autonomous language-image generation loops converge to generic visual motifs”, *Patterns* (19.12.2025): pętla Stable Diffusion XL ↔ LLaVA (obraz → opis → obraz…), 700 trajektorii, 7 temperatur, 100 iteracji — wszystkie zbiegały się do niemal identycznych obrazów; tylko 12 dominujących motywów o „bezpiecznej komercyjnie” estetyce (np. latarnia morska w burzy, pałacowe wnętrza); autorzy nazywają to „visual elevator music”. **[pewne]** — [PMC (pełny tekst)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12827715/); [Scimex](https://www.scimex.org/newsfeed/asked-to-generate-diverse-pictures-describe-them-then-reproduce-them-ais-veer-towards-the-generic). Uwaga: część mediów podaje 1000 przebiegów — rozbieżność; wniosek dotyczy tej konkretnej pętli, nie wszystkich generatorów.
- Doshi & Hauser, *Science Advances* 10 (12.07.2024), eadn5290: pomysły od AI poprawiają ocenę kreatywności pojedynczych opowiadań (najbardziej u słabszych autorów), ale opowiadania z AI są do siebie bardziej podobne — „dylemat społeczny”: indywidualnie lepiej, zbiorowo węższy zakres nowości. **[pewne]** — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532); [Exeter](https://news.exeter.ac.uk/?p=13749)

**C. Halucynacje**
- Maj 2024: Google AI Overviews (wdrożone dla wszystkich w USA w połowie maja 2024) radziło dodać „nietoksyczny klej” do pizzy (źródło: post na forum/Reddit) i jeść małe kamienie (źródło: artykuł satyryczny). Google mówiło o „odosobnionych przykładach” i przyznało, że część zrzutów była sfałszowana. **[pewne]** — [The Register](https://www.theregister.com/2024/05/31/google_ai_search_update/); [PYMNTS](https://www.pymnts.com/artificial-intelligence-2/2024/google-scrambles-to-fix-ai-after-glue-on-pizza-glitch/)

**D. AI slop, dead internet, enshittification**
- Merriam-Webster wybrał „slop” słowem roku 2025 (ogłoszenie 15.12.2025); definicja: niskiej jakości treści cyfrowe, zwykle masowo produkowane przez AI; słowo z XVIII w. znaczyło „miękkie błoto”. **[pewne, za AP]** — [ABC7/AP](https://abc7news.com/post/merriam-websters-2025-word-year-is-slop/18288780/)
- „Enshittification” — termin Cory'ego Doctorowa (blog Pluralistic, 2023): platformy najpierw służą użytkownikom, potem wykorzystują użytkowników dla klientów biznesowych, potem wykorzystują klientów biznesowych, „a potem umierają”. American Dialect Society — słowo roku 2023 (głosowanie styczeń 2024). **[pewne]** — [American Dialect Society](https://americandialect.org/2023-word-of-the-year-is-enshittification/)
- Imperva (Thales) Bad Bot Report 2025: w 2024 r. ruch automatyczny = 51% ruchu w sieci, po raz pierwszy od dekady więcej niż ludzki (złośliwe boty 37%, „dobre” 14%). **[pewne co do raportu, ale jedno źródło komercyjne; 51% obejmuje każdą automatyzację]** — [Malwarebytes](https://www.malwarebytes.com/it/blog/news/2025/04/hi-robot-half-of-all-internet-traffic-now-automated); [Intelligent CIO](https://www.intelligentcio.com/me/2025/04/20/ai-fuels-hard-to-detect-bots-that-generate-half-of-internet-traffic-says-imperva/)
- „Dead internet theory” jako taka to teoria spiskowa z forów (ok. 2021) — dane Impervy potwierdzają tylko węższą tezę o udziale botów w ruchu, nie „zastąpienie ludzi”. **[do sprawdzenia — nie szukałem źródła pierwotnego teorii]**

**E. Trend „Ghibli” i Miyazaki**
- Koniec marca 2025: generator obrazów GPT-4o w ChatGPT wywołał falę obrazów „w stylu Ghibli”; Altman zmienił awatar na taki portret i napisał, że „our GPUs are melting”; OpenAI wprowadziło tymczasowe limity (Fortune, 28.03.2025). **[pewne]** — [Fortune](https://fortune.com/2025/03/28/sam-altman-chatgpt-gpus-melting-ai-images); [Decrypt](https://decrypt.co/312482/people-melting-openai-gpus-studio-ghibli-memes?amp=1). Uwaga: „topienie” jest metaforą, nie dosłownym faktem (CNET).
- Miyazaki, 2016, dokument NHK „Hayao Miyazaki: The One Who Never Ends”: demonstracja Dwango (Nobuo Kawakami) — model 3D postaci uczący się ruchu, która porusza się głową jak nogą, „groteskowo”, proponowana do gier o zombie. Miyazaki przywołał niepełnosprawnego przyjaciela, powiedział, że twórca „nie ma pojęcia, czym jest ból”, i że to „obraza samego życia” („an insult to life itself”). Klip krążył ponownie w marcu 2025 przy trendzie Ghibli. **[pewne]** — [Otaku USA](https://otakuusamagazine.com/miyazaki-calls-ai-demo-an-insult-to-life-itself/); [TweakTown](https://www.tweaktown.com/news/104353/miyazaki-calls-ai-animation-an-insult-to-life-itself-in-resurfaced-studio-ghibli-clip/index.html)
- Ważne doprecyzowanie: demo z 2016 to nie generatywna AI w dzisiejszym sensie (uczenie ruchu przez wzmacnianie, nie generowanie obrazów) — wypowiedź jest często wyrywana z kontekstu. **[wnioskowanie z opisu demo w źródłach powyżej]**

**F. Artyści kontra AI: procesy i „zatruwanie”**
- Andersen v. Stability AI (pozew zbiorowy artystów, 2023): 12.08.2024 sędzia William Orrick odrzucił wnioski o oddalenie roszczeń o naruszenie praw autorskich (bezpośrednie i nakłanianie), część innych roszczeń oddalona; sprawa przeszła do discovery. **[pewne]** — [Copyright Alliance](https://copyrightalliance.org/andersen-v-stability-ai-copyright-case/). Proces planowano na 8.09.2026, ale w lutym 2026 terminy przesunięto (rozprawa ws. summary judgment z 4.11.2026 na 17.02.2027) — **aktualna data procesu nieustalona** — [ChatGPTisEatingTheWorld](https://chatgptiseatingtheworld.com/2026/02/03/sarah-andersens-copyright-lawsuit-the-1st-filed-v-ai-companies-gets-pushed-back-again-at-her-request/)
- Disney (z Marvel, Lucasfilm, 20th Century) i Universal (z DreamWorks Animation) pozwali Midjourney 11.06.2025 (C.D. Cal.); pozew nazywa Midjourney „bezdenną otchłanią plagiatu” („bottomless pit of plagiarism”); przykłady: Darth Vader, Elsa, Minionki. Pierwszy pozew dużego studia hollywoodzkiego przeciw firmie generatywnej AI. **[pewne; nie sprawdzałem dalszego przebiegu sprawy]** — [The Fashion Law](https://www.thefashionlaw.com/disney-and-universal-sue-midjourney-over-ai-copyright-free-riding-scheme/); [Gigazine](https://wbgsv0a.gigazine.net/gsc_news/en/20250612-disney-universal-sue-midjourney-ai-bootlegging)
- Glaze (początek 2023) i Nightshade (październik 2023), zespół Bena Zhao (University of Chicago): Glaze zmienia piksele tak, by utrudnić naśladowanie stylu; Nightshade „zatruwa” — obraz, który człowiek widzi jako psa, uczy model, że to kot; potrzeba setek–tysięcy zatrutych obrazów; nie działa wstecz na już wytrenowane modele. **[pewne co do opisu; skuteczności w praktyce nie weryfikowałem]** — [NPR](https://www.npr.org/2023/11/03/1210208164/new-tools-help-artists-fight-ai-by-directly-disrupting-the-systems); [MIT Technology Review](https://www.technologyreview.com/2024/09/10/1102936/innovator-year-shawn-shan-2024/amp/)

**G. Ukryta praca ludzka**
- Mary L. Gray, Siddharth Suri, *Ghost Work: How to Stop Silicon Valley from Building a New Global Underclass* (premiera 7.05.2019): „zautomatyzowane” usługi opierają się na niewidzialnej pracy ludzi (moderacja, oznaczanie). **[pewne]** — [Kirkus](https://www.kirkusreviews.com/book-reviews/mary-l-gray/ghost-work/?page=2)
- TIME, styczeń 2023 (B. Perrigo): OpenAI przez firmę Sama korzystało z pracowników w Kenii za mniej niż 2 USD/h przy oznaczaniu skrajnie drastycznych tekstów (przemoc seksualna wobec dzieci, tortury, samobójstwa), by zbudować filtr toksyczności ChatGPT; czterech rozmówców opisało traumę; Sama zakończyła współpracę w lutym 2022. **[pewne]** — [Business & Human Rights Resource Centre](https://www.business-humanrights.org/en/latest-news/openai-and-sama-hired-underpaid-workers-in-kenia-to-filter-toxic-content-for-chatgpt); oryginał: time.com/6247678/openai-chatgpt-kenya-workers/ (nie otwierałem bezpośrednio)

**H. AI w branży animacji**
- Netflix Japan, „The Dog & The Boy” (Dog and Boy), styczeń/luty 2023, ok. 3 min, WIT Studio + Rinna: wszystkie tła generowane przez AI, uzasadnienie „brakiem rąk do pracy” w anime; w napisach w miejscu projektanta teł: „AI (+Human)”; ostra krytyka (zarzut: problemem są płace, nie brak ludzi). **[pewne]** — [Cartoon Brew](https://cartoonbrew.com/tech/netflix-japan-ai-dog-and-boy-225631.html); [Fortune](https://fortune.com/2023/02/02/netflix-japan-ai-anime-backlash-labor-shortage/)
- Animation Guild (+ Concept Art Association, Human Artistry Campaign, NCS Foundation), badanie CVL Economics (styczeń 2024, ankieta 300 menedżerów): 75% twierdzi, że GenAI przyczyniła się do likwidacji/redukcji/konsolidacji stanowisk; prognoza: ok. 21,4% miejsc pracy (ok. 118 500) w filmie/TV/animacji w USA dotkniętych do 2026. **[pewne co do raportu; to prognozy deklaratywne]** — [AWN](https://awn.com/news/animation-guild-shares-generative-ai-economic-impact-study-results); [Animation Guild](https://animationguild.org/ai-and-animation/)
- Toei Animation, maj 2025: po inwestycji w Preferred Networks prezentacja finansowa (16.05.2025) zapowiadała AI w storyboardach, layoutach, tłach, kolorowaniu i fazach pośrednich (przykład z postacią Precure); po fali krytyki Toei usunęło obrazy i oświadczyło, że obecnie nie używa AI w tych procesach. **[pewne]** — [Anime Corner](https://animecorner.me/toei-animation-ai-backlash-denies/); [OECD AI Incidents](https://oecd.ai/en/incidents/2025-05-16-ffba)
- „Critterz” — pełnometrażowa animacja tworzona w dużej mierze z narzędziami OpenAI (Vertigo Films + Native Foreign; budżet < 30 mln USD; ok. 9 mies. produkcji), wyrosła z krótkiego metrażu Chada Nelsona (2023, DALL-E); celem była premiera w Cannes w maju 2026. **[pewne co do planów z wrz. 2025]** — [PetaPixel](https://petapixel.com/2025/09/10/openai-plans-to-make-a-full-hollywood-movie-animated-critterz-using-ai); [Entrepreneur](https://www.entrepreneur.com/business-news/an-openai-backed-ai-made-animated-movie-is-coming-out-next/496853). **Czy premiera się odbyła i jak przyjęto film — niepotwierdzone**; jedno źródło hiszpańskojęzyczne mówi o obecności na Cannes Film Market (AGC Studios), nie w festiwalu — [Primicias](https://www.primicias.ec/entretenimiento/cine/pelicula-inteligencia-artificial-critterz-festival-cannes-openai-104749/)
- Coca-Cola, reklamy świąteczne AI: 2024 (remake „Holidays Are Coming” z 1995) — zarzuty „creepy”, „soulless”, nienaturalni ludzie; 2025 — zwierzęta zmieniające styl między ujęciami, koła ciężarówki zmieniające kąt i długość podczas jazdy; szef GenAI Coca-Coli: „w zeszłym roku krytykowano rzemiosło, w tym roku jest dziesięć razy lepsze”. Dane System1 sugerowały, że widzowie w badaniach byli łagodniejsi niż internet. **[pewne co do faktów; dane System1 — do sprawdzenia]** — [NBC News](https://www.nbcnews.com/news/amp/rcna180665); [Design Compass](https://designcompass.org/en/2025/11/10/coca-colas-ai-ad-faces-backlash-again-this-year/)

**I. Nieprzejrzystość (czarna skrzynka dosłownie)**
- Dario Amodei (CEO Anthropic), esej „The Urgency of Interpretability” (2025, prawdopodobnie kwiecień): nieprzejrzystość modeli jako ryzyko; modele są raczej „hodowane” niż budowane; interpretowalność mechanistyczna jako odpowiedź; postęp od kilku mln do ~30 mln cech wykrytych w Claude 3 Sonnet. **[pewne co do tezy; dokładnych cytatów nie zweryfikowałem — strona była niedostępna z mojego środowiska]** — [darioamodei.com](https://www.darioamodei.com/post/the-urgency-of-interpretability); [omówienie e-discoveryteam](https://e-discoveryteam.com/2025/05/19/dario-amodei-warns-of-the-danger-of-black-box-ai-that-no-one-understands/)

**J. Fizyczny ślad: energia i woda**
- IEA, „Energy and AI” (10.04.2025): centra danych zużyły ok. 415 TWh w 2024 (ok. 1,5% światowej energii elektrycznej); prognoza ok. 945 TWh w 2030 — nieco więcej niż całe obecne zużycie Japonii; zapotrzebowanie centrów zoptymalizowanych pod AI ma wzrosnąć ponad czterokrotnie. **[pewne]** — [IEA](https://www.iea.org/news/ai-is-set-to-drive-surging-electricity-demand-from-data-centres-while-offering-the-potential-to-transform-how-the-energy-sector-works)
- Li, Yang, Islam, Ren, „Making AI Less 'Thirsty'” (arXiv 2304.03271): trening GPT-3 mógł bezpośrednio odparować ok. 700 000 l słodkiej wody; popularna liczba „butelka 500 ml na 10–50 odpowiedzi” pochodzi z tej pracy, ale jest krytykowana metodologicznie i bywa różnie podawana. **[do sprawdzenia — liczby sporne]** — [arXiv](https://arxiv.org/html/2304.03271v5); krytyka: [Andy Masley](https://blog.andymasley.com/p/i-might-have-found-the-specific-way)

### Inferences
- Zjawiska o najsilniejszej *wizualnej dynamice* to te, które dają się pokazać jako przemiana obrazu w czasie: model collapse (kopia kopii), pętla Hintze (wszystko zbiega do latarni morskiej w burzy), Nightshade (pies = kot), Coca-Cola 2025 (koła zmieniające długość — błąd ciągłości jako groteska).
- Zjawiska o najsilniejszej *dramaturgii* (konflikt, stawka, postać): ukryta praca (kto siedzi w kostce?), Miyazaki vs demo (twórca konfrontowany z czymś, co nie zna bólu), trend Ghibli (styl jednego człowieka rozmnożony w milion), Dog & Boy (napis „AI (+Human)” — człowiek zredukowany do nawiasu w napisach końcowych).
- Dla filmu, w którym kostka atakuje *medium filmowe*, szczególnie użyteczne są zjawiska dotyczące samego obrazu i napisów: napisy końcowe, klatki pośrednie (Toei), tła (Dog & Boy), styl (Ghibli).

### Gaps
- Losy „Critterz” po maju 2026 (premiera, recepcja) — nie znalazłem źródeł.
- Pierwotne źródło terminu „Habsburg AI” — niepotwierdzone.
- Dosłowne cytaty z eseju Amodeia — niezweryfikowane (brak dostępu do strony).
- Dalszy przebieg Disney/Universal v. Midjourney (oraz późniejszy pozew Warner Bros.) — nie sprawdzałem.

---

## Pytanie 2: Które zjawiska są już kliszami dyskursu o AI?

### Takeaway
Najbardziej wyeksploatowane: „AI zabiera pracę”, cytat Miyazakiego, robot/oko/mózg z obwodów, „czarna skrzynka” jako słowo (paradoksalnie — sam motyw kostki), „slop”, halucynacje-jako-gag (klej na pizzę). Mniej zużyte i bardziej świeże: zapadanie się modelu i zbieżność do „windowej muzyki”, zatruwanie danych, materialność (woda, prąd), napis „AI (+Human)”.

### Cited Findings
- Klip Miyazakiego „wraca okresowo” przy każdej fali dyskusji o AI — media same opisują jego cykliczne odgrzewanie. — [TweakTown](https://www.tweaktown.com/news/104353/miyazaki-calls-ai-animation-an-insult-to-life-itself-in-resurfaced-studio-ghibli-clip/index.html)
- „Slop” (2025) i „enshittification” (2023) zostały słowami roku — czyli weszły do języka masowego. — [ABC7/AP](https://abc7news.com/post/merriam-websters-2025-word-year-is-slop/18288780/); [ADS](https://americandialect.org/2023-word-of-the-year-is-enshittification/)
- Reklamy Coca-Coli spotkały się z tym samym typem krytyki dwa lata z rzędu („soulless”, „creepy”) — sama krytyka AI stała się rytuałem. — [Design Compass](https://designcompass.org/en/2025/11/10/coca-colas-ai-ad-faces-backlash-again-this-year/)
- Zrzuty z „klejem na pizzy” były częściowo fałszowane — sam gag o halucynacjach stał się memem, częściowo oderwanym od faktów. — [The Register](https://www.theregister.com/2024/05/31/google_ai_search_update/)

### Inferences
- Cytat Miyazakiego i hasło „AI zabija sztukę” to klisze — użyte wprost, zrobią z filmu kazanie. Mogą działać tylko jako odwrócony żart lub niedopowiedzenie (np. w świecie filmu „ból” jako coś, czego kostka nie umie zasymulować).
- Czarna kostka sama w sobie jest bliska kliszy „black box” — ratuje ją groteska i to, że atakuje *medium* (taśma, klatka, napisy), a nie ludzkość.
- Świeższe tropy to te mało znane szerokiej publiczności, ale bardzo obrazowe: pętla zbieżności do 12 motywów, „ogony rozkładu” znikające jako pierwsze, zatruty obraz.

### Gaps
- Nie ma twardych danych, co jest „kliszą” — to ocena oparta na częstotliwości w mediach, a nie badanie.

---

## Pytanie 3: Które zjawiska łączą się bezpośrednio z estetyką błędu (błąd ręki vs błąd AI)?

### Takeaway
Bezpośrednio: model collapse (błąd, który się kumuluje i *wygładza*, zamiast się wyróżniać), zbieżność do generyku (błąd jako nadmiar średniej, nie jako odchylenie), halucynacje (błąd pewny siebie, bez śladu wahania), błędy ciągłości w animacji AI (Coca-Cola 2025), Nightshade (celowy, niewidzialny dla oka błąd ludzki wymierzony w maszynę), demo Dwango (ruch „nieludzki”, bo bez bólu).

### Cited Findings
- W model collapse najpierw giną rzadkie, nietypowe treści („ogony rozkładu”) — czyli dokładnie to, co w sztuce uchodzi za indywidualne, „błędne”, charakterystyczne. — [OATML](https://oatml.cs.ox.ac.uk/publications/202407_Shumailov_ModelCollapse.html)
- Pętla obraz↔opis zbiega do 12 „bezpiecznych komercyjnie” motywów — błąd AI ma kierunek ku średniej. — [Patterns/PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12827715/)
- Doshi & Hauser: AI podnosi poziom jednostek, ale zmniejsza różnorodność zbiorową. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532)
- Coca-Cola 2025: niespójny styl postaci między ujęciami, koła zmieniające kąt/długość — typowy „błąd AI” w animacji (brak pamięci obiektu między klatkami). — [Design Compass](https://designcompass.org/en/2025/11/10/coca-colas-ai-ad-faces-backlash-again-this-year/)
- Demo Dwango: ruch traktujący głowę jak nogę, opisany jako groteskowy; Miyazaki: twórca „nie wie, czym jest ból”. — [Otaku USA](https://otakuusamagazine.com/miyazaki-calls-ai-demo-an-insult-to-life-itself/)
- Nightshade: perturbacja niewidoczna dla człowieka, destrukcyjna dla modelu (pies → kot). — [NPR](https://www.npr.org/2023/11/03/1210208164/new-tools-help-artists-fight-ai-by-directly-disrupting-the-systems)

### Inferences
- Dla pracy pisemnej: kontrast „błąd ręki = odchylenie, ślad ciała, wyjątek” vs „błąd AI = regresja do średniej, utrata wyjątków, pewność bez wahania” ma tu oparcie w konkretnych badaniach (Shumailov, Hintze, Doshi & Hauser). To mocny most między filmem a pracą.
- Paradoks do wykorzystania: model collapse to *błąd polegający na usuwaniu błędów* (rzadkości). Kostka może „naprawiać” film — wygładzać kreskę, prostować drżenie linii, ujednolicać postacie — i właśnie tym go zabijać. To groteska bez kazania.
- Nightshade odwraca relację: ludzki, celowy, niewidzialny błąd jako broń. W filmie: animator wprowadza „błąd ręki”, którego kostka nie umie strawić.

### Gaps
- Brak badań porównujących percepcję widzów: błąd ręczny vs błąd AI w animacji (nie szukałem specjalnie — do osobnego researchu w części pracy pisemnej).

---

## Ranking: 7 zjawisk wg potencjału fabularnego dla filmu o czarnej kostce

1. **Model collapse / „Habsburg AI”** — metafora: *kopia kopii*. Kostka pożera klatki i wypluwa je z powrotem; film ogląda sam siebie i z każdym obiegiem traci najpierw to, co dziwne i krzywe, aż zostaje gładka szara papka. Groteska: dynastia klatek coraz bardziej „wsobnych” (habsburska szczęka u postaci?). Bezpośredni most do estetyki błędu. Świeże, mało eksploatowane wizualnie.
2. **Zbieżność do „windowej muzyki wizualnej” (12 motywów)** — metafora: *wszystkie drogi prowadzą do latarni morskiej w burzy*. Każda scena filmu, czegokolwiek by nie dotyczyła, po dotknięciu kostki zamienia się w ten sam pocztówkowy kicz. Świetny running gag, zero moralizowania.
3. **Ukryta praca ludzka (Sama/Kenia, „Ghost Work”)** — metafora: *co jest w środku kostki*. Zwrot akcji: wnętrze czarnej skrzynki to nie magia, tylko ludzie (np. zmęczeni animatorzy/oznaczacze) — albo sam bohater-animator, wciągnięty do środka, rysujący dla kostki. Silna dramaturgia; uwaga, łatwo o ton publicystyczny — groteska musi to prowadzić.
4. **Nightshade / Glaze (zatruwanie)** — metafora: *obraz, który kłamie maszynie*. Pies, który dla kostki jest kotem; animator karmi kostkę „zatrutymi” klatkami pełnymi ludzkich błędów, aż ta się dławi. Daje bohaterowi aktywną strategię (a nie tylko ofiarę) i jest wizualnie zabawne.
5. **Trend Ghibli + Miyazaki (2016/2025)** — metafora: *styl jednego człowieka rozmnożony w milion*, „topiące się GPU”. Kostka połyka czyjąś kreskę i zalewa nią wszystko; sama się przegrzewa. Uwaga: cytat Miyazakiego to klisza — lepiej przywołać pośrednio (np. ruch „bez bólu”, postać chodząca na głowie jak w demie Dwango — to też gotowy obraz groteski).
6. **Napis „AI (+Human)” (Netflix, Dog & Boy) / Toei / Animation Guild** — metafora: *człowiek w nawiasie*. Kostka atakuje napisy końcowe — nazwiska ekipy kurczą się do nawiasu, potem do przecinka. Bardzo „medialne” (dotyczy samego filmu jako dzieła z autorami), krótkie, celne, idealne np. na zakończenie.
7. **Ślad energetyczny i wodny (IEA, „Making AI Less Thirsty”)** — metafora: *kostka, która rośnie i pije*. Fizyczna czarna skrzynka, która puchnie, grzeje projektor, wypija wodę z kubka animatora; im więcej generuje, tym większa. Prosty, cielesny obraz; liczby (np. 500 ml) są sporne — nie budować na nich dosłownie.

Poza rankingiem (raczej jako tło/gagi niż oś fabuły): **halucynacje** (klej na pizzy — zużyty mem, ale „pewny siebie błąd” może charakteryzować kostkę), **slop / dead internet / enshittification** (dobry klimat świata: widownia złożona z botów klaszczących w slop — ale ryzyko kazania), **nieprzejrzystość** (Amodei: modele „hodowane, nie budowane” — wspiera samą ideę czarnej kostki, której nikt, łącznie z twórcami, nie umie otworzyć), **reklamy Coca-Coli** (gotowy katalog błędów ciągłości do referencji wizualnych).
