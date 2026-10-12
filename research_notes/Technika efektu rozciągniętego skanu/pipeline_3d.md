# Techniczne pipeline'y 3D dla efektu „rozciągniętego skanu" (3D pixel stretch / smear)

> Notatki badawcze. Język: polski, terminy narzędziowe po angielsku.
> Zasada: fakty z cytowanym źródłem są w sekcjach „Cited Findings”. Receptury node'ów / VEX / kroki są w sekcjach „Inferences”, bo to **moja synteza techniczna (niesprawdzona w praktyce w tej sesji)**. Nie znalazłem żadnego tutorialu, który odtwarza dokładnie ten efekt na skanie 3D (patrz Gaps). Nazwy node'ów pochodzą z manuali Blendera / dokumentacji Houdini, ale konkretne ustawienia trzeba przetestować.

**Analiza referencji (`ref01_glowa_rozciagniety_skan.png`, obejrzana):**
- Fotorealistyczny skan popiersia starszego mężczyzny, łysa głowa, skóra z teksturą typową dla fotogrametrii (pory, przebarwienia).
- Część powierzchni zostaje nietknięta (czoło, oko, nos, usta, podbródek), a pozostałe fragmenty zastąpione są **pionowymi pasami/kolumnami** biegnącymi w dół. Każda kolumna ma kolor „zamrożonego” piksela z krawędzi, w której zaczyna się rozciąganie (różowa skóra, szare włosy, brązowawe cienie) — klasyczny pixel stretch, ale w 3D: pasy mają głębokość, cieniowanie i oświetlenie.
- Kolumny mają różne wysokości startu (granica cięcia jest nieregularna, „schodkowa”), więc maska jest prawdopodobnie **kwantyzowana na siatce kolumn** + szum / losowość per kolumna.
- Na czubku głowy (prawa strona) i na ramionach widać drobne **schodki/voxele** → sugeruje to kwantyzację geometrii na siatce (voxelizację) albo gęstą siatkę kolumn.
- Oświetlenie: miękkie, studyjne (duże źródło światła z lewej-góry), beżowe tło typu cyclorama z gradientem, brak twardych cieni.

---

## 1. Pozyskanie źródła: skan 3D (fotogrametria, LiDAR, Gaussian splatting, gotowe skany)

### Takeaway
Najbezpieczniejsza droga dla studenta to **mesh z fotogrametrii z teksturą UV** (RealityScan 2.0 jest darmowy dla studentów) albo gotowy skan rzeźby z otwartego repozytorium (Three D Scans, Scan the World). Gaussian splatting daje piękny wygląd, ale **nie daje mesha** — do tego efektu (który operuje na geometrii i UV) trzeba albo konwertować splat na mesh, albo pracować na chmurze punktów.

### Cited Findings
- RealityScan 2.0 to przemianowany RealityCapture (Epic Games); premiera w czerwcu 2025 — [RealityScan news: „RealityScan 2.0 new release…”](https://www.realityscan.com/news/realityscan-20-new-release-brings-powerful-new-features-to-a-rebranded-realitycapture); [CG Channel](https://www.cgchannel.com/?p=167577)
- RealityScan jest darmowy dla studentów, edukatorów oraz osób/firm z rocznym przychodem brutto poniżej 1 mln USD; powyżej obowiązuje subskrypcja (podawana kwota ok. 1250 USD/seat/rok) — [RealityScan download/licensing](https://www.realityscan.com/download); [radiancefields.com (strona trzecia)](https://radiancefields.com/platforms/realityscan). Uwaga: sformułowania progu różnią się między źródłami — sprawdzić aktualny EULA.
- Aktualizacja do RealityScan 2.0+ wymaga akceptacji nowego EULA i pobrania przez Epic Games Launcher / Dev Portal — [RealityScan news](https://www.realityscan.com/news/realityscan-20-new-release-brings-powerful-new-features-to-a-rebranded-realitycapture)
- Postshot (Jawset) eksportuje splaty do `.ply`; import do innych programów wymaga pluginu (jest plugin do Blendera), a w Blenderze **nie powstaje mesh** — wynik jest też niższej rozdzielczości i „bardziej abstrakcyjny” — [HKU 3D-scan wiki: Gaussian splatting online and local](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local)
- Ten sam wiki: splat krzesła ma ok. 130 MB vs 20 MB jako `.obj`; splatów nie da się łatwo zredukować — [HKU wiki](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local)
- Ten sam wiki twierdzi, że od marca 2026 darmowa wersja Postshot **nie pozwala już eksportować `.ply`** — [HKU wiki](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local) — **NIEZWERYFIKOWANE** na stronie Jawset.
- KIRI Engine (wersja płatna) ma opcję zamiany splatów na mesh do użycia np. w Blenderze; wiki wymienia też open-source'owe LichtFeld Studio (nietestowane przez autora wiki) — [HKU wiki](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local)
- Three D Scans (prowadzone przez artystę Olivera Larica) udostępnia darmowe skany rzeźb muzealnych; operator deklaruje, że muzea zgodziły się na swobodny obieg danych bez opłat i bez roszczeń autorskich do skanów — [Fabbaloo 2013](https://www.fabbaloo.com/2013/06/free-3d-scans-of-famous-sculptures-html); [BlenderNation 2016](https://www.blendernation.com/2016/05/09/free-high-resolution-3d-scans-download/). Konkretnej licencji (np. CC) w wynikach nie znalazłem.
- Skany Cosmo Wenmana (Skulpturhalle Basel) zostały oddane do domeny publicznej; kontrprzykład: RMN (Francja) pobiera opłaty za skany — [Fabbaloo / Wenman Substack](https://cosmowenman.substack.com/p/reunion-des-musees-nationaux-lies)
- Smithsonian udostępnił ok. 2000 darmowych modeli 3D ze swojej kolekcji — [CG Channel (tag museum)](https://www.cgchannel.com/tag/museum)

### Inferences
- **Do efektu potrzebny jest mesh z UV + teksturą (albo vertex color)**, bo cała technika polega na „próbkowaniu koloru na krawędzi cięcia i powielaniu go w dół”. Fotogrametria (RealityScan, Meshroom, Metashape) daje dokładnie to. Skany z RealityScan mają zwykle miliony trójkątów — przed geometry nodes warto zrobić decimate/remesh do ~200–500 tys. i zostawić teksturę 8K (detal skóry niesie tekstura, nie geometria).
- **Skan statycznej rzeźby vs. żywej osoby:** referencja wygląda jak skan nieruchomego popiersia. Skanowanie żywej głowy fotogrametrią jednym aparatem jest trudne (ruch, mrugnięcia, włosy) — praktycznie: 60–150 zdjęć w równym, rozproszonym świetle (pochmurny dzień / softboxy), osoba siedzi nieruchomo, fotograf obchodzi ją w 2–3 pierścieniach wysokości. Aplikacje telefonowe (Polycam, Scaniverse, KIRI Engine, RealityScan Mobile; iPhone LiDAR / TrueDepth) dają szybszy, ale mniej szczegółowy wynik — wystarczający do efektu, bo duża część twarzy i tak zostaje „rozciągnięta”.
- **Artefakty splatów jako zaleta artystyczna:** chmura gaussianów (punkty z kolorem) sama w sobie nadaje się do wariantu „point/column stretch” (każdy splat → kolumna), ale wymaga renderera splatów (np. add-on do Blendera) — to osobna, bardziej eksperymentalna ścieżka.
- **Zgoda (skan siebie/rodziny):** skan twarzy to dane biometryczne / wizerunek. Przy filmie dyplomowym zalecam pisemną zgodę na wykorzystanie wizerunku i skanu (z zakresem: film, festiwale, publikacja online, praca pisemna). Najprostsze: skan autora (autoportret) lub skan rzeźby z domeny publicznej — co dodatkowo pasuje do wątku AI/„cyfrowego sobowtóra”.

### Gaps
- Nie zweryfikowałem bieżących cen/limitów Polycam, Scaniverse, KIRI Engine, Luma, Metashape (Standard/Edu), Meshroom ani warunków licencyjnych Sketchfab dla skanów (CC-BY vs. NoDerivatives) — trzeba sprawdzić per model.
- Brak źródła prawnego (RODO/prawo autorskie — wizerunek) w tej sesji; punkt o zgodzie to rekomendacja, nie opinia prawna.
- Nie zweryfikowano, czy Scan the World (MyMiniFactory) pozwala na komercyjne/festiwalowe użycie — licencja zależy od pliku.

---

## 2. Tworzenie efektu „stretch” w różnych narzędziach

### Takeaway
Nie istnieje gotowy tutorial „3D pixel stretch na skanie” (nie znalazłem). Efekt składa się jednak z dobrze udokumentowanych klocków: **(1) kwantyzacja na siatce kolumn, (2) maska/wysokość cięcia per kolumna (szum, linia, seed), (3) przesunięcie wierzchołków poniżej cięcia na kontur w wysokości cięcia, (4) przepisanie UV/koloru z punktu na granicy**. W Blenderze kluczowe są node'y *Sample Nearest Surface* / *Raycast* / *Store Named Attribute*; w Houdini — `xyzdist()` + `primuv()` w Wrangle; w TouchDesigner / 2.5D — pixel stretch na mapie głębi i koloru.

### Cited Findings
- **Blender – Sample Nearest Surface:** pobiera wartość dowolnego atrybutu w najbliższym punkcie powierzchni źródłowego mesha (pokrewny Geometry Proximity, ale zwraca dowolny atrybut, nie tylko pozycję); ignoruje luźne punkty/krawędzie; wyjście *Is Valid* — [Blender Manual: Sample Nearest Surface Node](https://docs.blender.org/manual/en/dev/modeling/geometry_nodes/mesh/sample/sample_nearest_surface.html)
- **Blender – Raycast:** rzuca promienie z jednej geometrii na drugą; zwraca hit position, normal, distance i interpolowany dowolny atrybut w punkcie trafienia; wejścia: Target Geometry, Attribute, Source Position, Ray Direction, Ray Length — [Blender Manual 4.3: Raycast Node](https://docs.blender.org/manual/pt/4.3/modeling/geometry_nodes/geometry/sample/raycast.html); [Manual 4.0 – Sample nodes index](https://docs.blender.org/manual/en/4.0/modeling/geometry_nodes/geometry/sample/index.html)
- **Blender – Points to Volume:** tworzy fog volume (sfery wokół punktów, grid „density”), zwykle łączony z *Volume to Mesh*; rozdzielczość voxeli przez Amount lub Size (Size bywa kosztowny obliczeniowo) — [Blender Manual 5.1: Points to Volume](https://docs.blender.org/manual/en/5.1/modeling/geometry_nodes/point/points_to_volume.html) → przydatne do voxelizacji/„schodków” jak na czubku głowy w referencji.
- **Blender – najbliższe istniejące tutoriale (nie ten sam efekt):**
  - „Pixels dissolve effect with Geometry Nodes in Blender” — efekt rozpadu na piksele dla dowolnego mesha, pliki projektu w opisie wideo — [BlenderNation 2022](https://www.blendernation.com/2022/08/01/pixels-dissolve-effect-with-geometry-nodes-in-blender/); [Blender Artists](https://blenderartists.org/t/pixels-dissolve-effect-with-geometry-nodes-in-blender-tutorial/1394239)
  - „Pixel Sorting Glitch Effect with Shader Nodes” (Joey Carlino, 2021) — pixel sorting w shaderach dla obrazów/wideo/tekstur — [BlenderNation](https://www.blendernation.com/2021/06/07/pixel-sorting-glitch-effect-with-shader-nodes/)
  - „Pixel Sort” — płatny add-on zbudowany w geometry nodes, parametry animowalne — [Superhive](https://superhivemarket.com/products/pixel-sort)
  - „DS Scanning Fx” (Diogo Lança, płatny, Blender 4.2+) — efekt skanowania à la Death Stranding w GN — [Gumroad](https://diogolanca.gumroad.com/l/scanningfx)
  - „3D Pixel Art in Blender” (YouTube) — obraz → siatka pikseli w GN — [YouTube](https://www.youtube.com/watch?v=8MGwLN5k9aI) (tytuł z wyników wyszukiwania; treści nie oglądałem)
- **Houdini – Ray SOP:** tryb *Minimum Distance* stawia punkty w najbliższym punkcie geometrii kolizyjnej, tryb *Project Rays* przesuwa punkty wzdłuż normalnych do przecięcia; na forum SideFX zalecono ustawienie entity na points i podanie kierunku jako wektor/atrybut — [Ray SOP example (SideFX docs)](https://www.sidefx.com/docs/houdini/examples/nodes/sop/ray/RayWrap.html); [SideFX forum](https://www.sidefx.com/forum/topic/45385/); [helloluxx: Houdini curve projection](https://helloluxx.com/tutorial/houdini-curve-projection/)
- **Houdini – wątek odforce „Falling Pixel Sort Effect”**: opisuje „drippy pixel effect” przez scatter + attribfrommap + attribnoise — [od|forum](https://forums.odforce.net/topic/42766-falling-pixel-sort-effect/) (streszczenie z wyników wyszukiwania; strony nie udało się pobrać — **niezweryfikowane szczegóły**).
- **Houdini – smear jako deformacja:** HDA Omara Fayeda (Bournemouth MSc 2025) do stylizowanego motion blur/smear na bazie pracy SIGGRAPH 2024 „SMEAR” — [NCCA Bournemouth](https://nccastaff.bournemouth.ac.uk/jmacey/MastersProject/MSc25/03/); starszy tutorial Marka Fanchera (H16.5) z deformacją sterowaną dot product — [Lester Banks](https://lesterbanks.com/?p=51149). To smear ruchowy, nie pixel stretch, ale logika „deformacja wzdłuż kierunku z maską” jest ta sama.
- Artykuł artivoxa.com o pixel sorting w Houdini — [artivoxa](https://www.artivoxa.com/how-to-create-a-pixel-sorting-glitch-effect-in-houdini/) — **źródło wątpliwe** (wygląda na generowane, podaje niezweryfikowane informacje o COP).
- **Cinema 4D:** Cloner + Volume Effector do animowanych „spikselowanych” napisów — [Lester Banks: C4D Volume Effector Pixelized Titles](https://lesterbanks.com/2018/09/c4d-volume-effector-pixelized-titles/); dzielenie obrazu na kwadraty i nakładanie na klony przez Shader Effector + Xpresso — [Lester Banks](https://lesterbanks.com/?p=30701) (opis z wyników wyszukiwania); wątek Cineversity o efekcie smear w stylu dawnego CA Motion Stretch Deformer — [Cineversity forum](https://cineversity.forums.maxon.net/post/7732)
- **Unreal Engine – World Position Offset:** wejście materiału dodające offset do pozycji wierzchołka w vertex shaderze — [UE API: UMaterial::WorldPositionOffset](https://docs.unrealengine.com/4.27/en-US/API/Runtime/Engine/Materials/UMaterial/WorldPositionOffset/index.html); [UE3 legacy: WorldPositionOffset](https://docs.unrealengine.com/udk/Three/WorldPositionOffset.html)
- **2D pixel stretch (do wariantu 2.5D/comp):** Pixel Stretch (plugin AE, aescripts) — [aescripts](https://aescripts.com/pixel-stretch/); Cavalry Scrape Filter „rozciąga piksele z linii” — [Cavalry docs](https://docs.cavalry.scenegroup.co/nodes/effects/scrape-filter); w Photoshopie efekt przez rozciągnięcie jednopikselowego paska — [Fstoppers](https://fstoppers.com/education/photoshop-tool-never-use-creates-stunning-effects-903566)

### Inferences

**Uwaga o osiach:** Blender ma oś pionową **Z**, Houdini / C4D / TouchDesigner / Unreal (Z-up w UE!) — Houdini i C4D są **Y-up**, Unreal i Blender **Z-up**. W pseudokodzie niżej „UP” = oś pionowa danego programu.

#### A. Blender Geometry Nodes — Metoda 1: „mesh clamp + resample UV” (zachowuje pełną teksturę skanu, najbliższa referencji)
Idea: każdy wierzchołek należy do kolumny (komórka siatki w płaszczyźnie poziomej). Kolumna ma wysokość cięcia `h`. Wierzchołki **poniżej** `h` są przenoszone poziomo na kontur skanu na wysokości `h` i dostają UV z tego konturu → powstaje pionowa „kurtyna” z kolorem krawędzi.

Szkic node tree (Blender 4.x, modyfikator Geometry Nodes na skanie):
1. `Group Input (Geometry)` → **kopię oryginału** trzymaj osobnym kablem jako „Source”.
2. `Subdivide Mesh` lub wcześniej `Remesh` (voxel) — gęstość potrzebna, żeby pionowe pasy były ostre.
3. **Column ID:** `Position` → `Separate XYZ` → X i Y → `Vector Math: Snap` (Increment = szerokość kolumny, np. 0.004–0.01 m) → `Combine XYZ(Xs, Ys, 0)` = `colKey`.
4. **Wysokość cięcia:** `Noise Texture` (4D, Vector = colKey, W = `Scene Time` × speed) → `Map Range` (0.35–0.65 → Zmin–Zmax głowy) = `h`. Dodatkowo `White Noise Texture(colKey)` → losowy offset per kolumna (schodkowa krawędź jak w referencji).
5. **Maska:** `Compare (Less Than)`: Position.Z < h  (opcjonalnie AND z maską przestrzenną — np. `Texture`/vertex group „chroń twarz”, żeby oczy/usta zostawały).
6. **Punkt na granicy:** `Combine XYZ(P.x, P.y, h)` → **Sample Nearest Surface** (Mesh = Source, Value = Position) → `S.pos`; drugi Sample Nearest Surface z Value = atrybut UV (`Named Attribute "UVMap"`, typ Vector) → `S.uv`.
   (Alternatywa dokładniejsza dla widoku z przodu: **Raycast** z punktu `(P.x, Ymin-przed-twarzą, h)` w kierunku +Y na Source → trafienie = przednia powierzchnia na wysokości h, plus Attribute = UV.)
7. `Set Position`: Selection = maska, Position = `Combine XYZ(S.pos.x, S.pos.y, P.z)` — X/Y z granicy, Z własne → pionowa ściana. Dla prostokątnych „słupków” użyj X/Y zsnapowanych (`colKey`) zamiast S.pos.
8. `Store Named Attribute` (Face Corner, Vector, nazwa „UVMap” albo „uv_stretch”): Selection = maska, Value = S.uv.
9. W shaderze: `Image Texture` skanu z wektorem z `Attribute "uv_stretch"` (lub nadpisanego UVMap).
- Ryzyka: trójkąty rozpięte między kolumnami/maską dają ukośne „zęby” → większa gęstość, albo `Split Edges` na granicach kolumn; UV interpolowane po ścianie przecinającej seam tekstury dadzą błędne kolory → zmniejszyć liczbę UV-island (np. przebake'ować teksturę na nowy UV z Smart UV Project) lub zamiast UV przechowywać **kolor** (patrz Metoda 2).

#### B. Blender Geometry Nodes — Metoda 2: „voxel/column instances” (bardziej graficzna, „pikselowa”)
1. Bake koloru do punktów: `Mesh to Volume` → `Distribute Points in Volume` (Mode: Grid, spacing = rozmiar voxela) **albo** `Mesh to Points` po gęstym `Remesh`.
2. Kolor: `Sample Nearest Surface` (Value = UV) → `Image Texture` (node GN, ta sama tekstura) → `Store Named Attribute "col"` (Color, Point).
3. `Set Position` z `Snap` → punkty na regularnej siatce (schodki jak na czubku głowy).
4. `h` per kolumna jak w Metodzie 1.
5. `Delete Geometry`: punkty z Z < h.
6. Punkty „graniczne” (h ≤ Z < h + voxel) → `Instance on Points` (Cube, origin u góry: `Transform Geometry` cube o +0.5 w Z), Scale Z = długość smugi (np. Z − Zpodłogi, albo losowa). Pozostałe punkty → małe sześciany.
7. `Realize Instances` (opcjonalnie) → materiał czyta `Attribute "col"`.
- Plus: proste, czytelne, świetnie się animuje. Minus: rozdzielczość tekstury ograniczona rozmiarem voxela (twarz traci detal porów) → dlatego w referencji zachowane fragmenty wyglądają na oryginalny mesh — można **łączyć**: oryginalny mesh z `Delete Geometry` (Z<h) + słupki z Metody 2.

#### C. Houdini (Y-up) — Point Wrangle (input 0 = gęsty mesh, input 1 = oryginał z `uv` wypromowanym do punktów lub `Cd` z Attribute from Map)
```c
// Point Wrangle — 3D pixel stretch w dół (szkic, niesprawdzony)
float cell  = chf("cell");          // szerokość kolumny
float t     = @Time * chf("speed");
vector key  = set(floor(@P.x/cell)*cell, 0, floor(@P.z/cell)*cell);
float n     = noise(key * chf("freq") + set(0, t, 0));
float h     = fit(n, 0.3, 0.7, chf("ymin"), chf("ymax"));
h          += (rand(key) - 0.5) * chf("jitter");   // schodkowa granica

if (@P.y < h) {
    vector q = set(@P.x, h, @P.z);
    int prim; vector uvw;
    xyzdist(1, q, prim, uvw);             // najbliższy punkt na oryginale
    vector s = primuv(1, "P", prim, uvw);
    v@Cd     = primuv(1, "Cd", prim, uvw); // albo "uv" → tekstura w materiale
    @P.x = s.x;  @P.z = s.z;              // pionowa ściana z konturu na wys. h
    // wariant "słupki": @P.x = key.x; @P.z = key.z;
}
```
- Kolor: `Attribute from Map` SOP (bake tekstury do `Cd`) przed wrangle albo przenoszenie `uv` (uwaga: w Houdini `uv` zwykle jest atrybutem **vertex**, więc albo `Attribute Promote` do point, albo Vertex Wrangle).
- Wariant voxelowy: `VDB from Polygons` → `Scatter` (lub `Points from Volume`) → snap → wrangle z `if (@P.y < h) removepoint(0, @ptnum);` + `Copy to Points` z boxem o pivocie u góry, `@scale` = długość smugi.
- Wariant Ray SOP: grid punktów przed twarzą, Ray SOP (Project Rays, kierunek −Z do kamery) → heightfield głębi z przodu, potem stretch w 2D tej głębi (patrz TouchDesigner/2.5D).
- Render: Karma/Redshift/Octane.

#### D. Cinema 4D
- Najprostsze bez kodu: `Volume Builder` (voxel) + `Volume Mesher` dla wersji voxelowej; **Cloner** w trybie *Object* (rozkład po wierzchołkach gęstego mesha lub Grid z volume fill) z kostką o osi u góry, **Plain Effector** sterowany **Linear Field / Random Field / Shader Field** → Scale Y (długość smugi) i Visibility (ukrywanie klonów poniżej cięcia). Kolor klonów: **Shader Effector** z teksturą skanu (rzutowanie UVW — do sprawdzenia, czy pobiera z UV obiektu źródłowego).
- Dokładna wersja „mesh clamp” wymaga kodu (Python Effector / Scene Nodes / Neutron) — logika jak w VEX wyżej.
- Render: Redshift (w pakiecie Maxon One).

#### E. TouchDesigner (realtime, dobra do prób i VJ-owych wariantów)
1. Wczytaj skan (FBX/OBJ) → `Render TOP` z kamery: kolor + **depth** (Depth TOP).
2. W `GLSL TOP` zrób pixel stretch **na obu mapach jednocześnie**: dla kolumny x, jeśli y < h(x,t), sample(x, h(x,t)).
3. `Geometry COMP` z instancingiem: siatka boxów (Grid SOP), translate Z z mapy głębi, kolor z mapy koloru (Instance → TOP). Każdy piksel = słupek → 2.5D „rzeźba z pikseli”.
- Plus: realtime podgląd i animacja; minus: tylko widok z jednej strony (to relief, nie pełna bryła).

#### F. Unreal Engine (WPO) / Notch
- WPO przesuwa wierzchołki tylko na podstawie danych dostępnych w shaderze — **nie może „zapytać” o kontur w innym miejscu mesha**, więc pełny efekt jest trudny. Realne opcje: (a) policzyć efekt w Blenderze/Houdini i wyeksportować jako Alembic/Geometry Cache; (b) w UE zrobić wariant „słupki z depth/color texture” przez instancing (Niagara / PCG) jak w TouchDesigner; (c) WPO tylko do prostej wersji: `offsetZ = (h - z) * mask` spłaszcza dół do płaszczyzny cięcia, a kolor rozciąga się przez UV w materiale (tylko dla prostych, prawie płaskich fragmentów).
- Notch: podobna logika jak TD (render depth/color → instancing/clone) — nie weryfikowałem dokumentacji.

#### G. Wariant 2.5D (depth map + displacement)
1. W Blenderze wyrenderuj z kamery: kolor (Emission/oświetlony lub unlit) + Z/Mist pass (znormalizowana głębia, 16/32-bit EXR).
2. Na **obu** obrazach zastosuj ten sam pixel stretch (AE Pixel Stretch / CC Scale Wipe, Cavalry Scrape, Blender Compositor, Nuke, lub skrypt Python/numpy na sekwencji EXR).
3. Gęsty `Plane` (Subdivision/Adaptive Subdivision w Cycles) + `Displace` mapą głębi, materiał z rozciągniętym kolorem → oświetl miękko i wyrenderuj z kamery lekko obróconej (parallax).
- Plus: tanio, przewidywalnie, łatwo animować w comp. Minus: działa tylko dla ujęć z kamerą blisko oryginalnej; przy obrotach widać, że to relief.

### Gaps
- **Nie znalazłem żadnego tutorialu (YouTube/Vimeo/80.lv/Behance/Entagma/Polyfjord/Erindale/CG Cookie/School of Motion), który opisuje dokładnie „3D pixel stretch” na skanie.** Wyszukiwania „pixel stretch Blender geometry nodes”, „Houdini pixel stretch 3D scan”, „C4D pixel stretch 3D”, „slit scan / smear Blender” zwróciły tylko efekty pokrewne. Nie mogę więc podać zweryfikowanych tytułów tutoriali Entagma/Polyfjord/Erindale do tego efektu — nie wymyślam ich.
- Nie zidentyfikowałem autora referencji ani jego pipeline'u (wyszukiwanie odwrotne obrazu nie było dostępne).
- Receptury A–G nie zostały przetestowane w tej sesji; szczególnie niepewne: zachowanie UV na seamach w Metodzie 1, kolorowanie klonów z UV w C4D Shader Effector, Notch.
- Wątek odforce nie załadował się (DNS) — szczegóły techniki niezweryfikowane.

---

## 3. Animowanie efektu i render (miękkie światło jak w referencji)

### Takeaway
Animuje się **wysokość cięcia `h`** (i ewentualnie maskę ochronną), nie geometrię: przesuwający się „scan line”, szum płynący w czasie, wzrost od punktu-ziarna albo losowe opóźnienie per kolumna. Wszystkie warianty to kilka node'ów matematycznych na `h`; render w Cycles/Redshift/Octane z jednym dużym źródłem światła + cyclorama.

### Cited Findings
- Parametry efektów GN (np. add-on Pixel Sort) można animować i eksportować jako sekwencję — [Superhive: Pixel Sort](https://superhivemarket.com/products/pixel-sort)
- Points to Volume z małym `Size` voxela może drastycznie zwiększać czas przeliczeń — istotne przy animowanym voxelowaniu klatka po klatce — [Blender Manual: Points to Volume](https://docs.blender.org/manual/en/5.1/modeling/geometry_nodes/point/points_to_volume.html)

### Inferences
Wzory na `h(kolumna, t)` (działają identycznie w GN, VEX, GLSL):
- **Scan line:** `h = lerp(Zmax, Zmin, ease(t)) + jitter * rand(colKey)` — linia zjeżdża z czubka głowy w dół, za nią powierzchnia „wraca” (albo odwrotnie: znika w smugach).
- **Płynący szum:** `h = map(noise4D(colKey*freq, t*speed))` — „oddychająca”, ciągle zmieniająca się granica (dobre do pętli: użyj szumu po okręgu w W lub `noise(cos, sin)`).
- **Wzrost od ziarna (seed):** `d = distance(colKey, seedPos)`; `progress = clamp((R(t) - d)/falloff)`; `h = lerp(Zmin, Zmax, progress)` — infekcja rozlewająca się od np. oka lub ust.
- **Losowy timing per kolumna:** `delay = rand(colKey)*spread`; `p = smoothstep(0,1,(t - t0 - delay)/dur)`; `h = lerp(Zmax, Zmin, p)` — kolumny „opadają” jedna po drugiej jak sortowane piksele.
- **Odwracalność/montaż:** to samo `h` z odwróconym czasem daje „składanie się” twarzy z pasów — dramaturgicznie przydatne (np. moment „rozpoznania” postaci).
- **Kwantyzacja czasu:** zaokrąglenie `t` do co 2–3 klatek (`snap(t, 2/fps)`) daje bardziej „cyfrowy”, skokowy ruch, zgodny z estetyką glitchu.
- **Ruch kamery:** wolny dolly/orbita ±15° pokazuje, że pasy mają objętość (odróżnia od płaskiego 2D glitcha) — przy wariancie 2.5D trzymać orbitę w małym zakresie.

Render / światło (żeby wyglądało jak referencja):
- Cyclorama (płaszczyzna z wygiętym zaokrągleniem) w kolorze ciepłej szarości/beżu, lekki gradient przez falloff światła.
- Jedno duże **Area Light** (rozmiar ~1–2 m, 45° z boku-góry) + słabe wypełnienie lub HDRI studyjne o niskiej intensywności; brak twardych cieni.
- Materiał skóry: Principled BSDF z teksturą skanu, **lekki Subsurface** (ale dla pasów — SSS może rozmywać ostrość krawędzi; warto ograniczyć), roughness ~0.5–0.6.
- Cycles: 128–512 sampli + denoiser (OpenImageDenoise), Motion Blur wyłączony lub minimalny (ostre pasy). EEVEE (Next) jako szybki podgląd/animatik.
- Kolor: AgX / Filmic, niski kontrast — referencja ma płaską, pastelową tonację.

### Gaps
- Brak zweryfikowanych tutoriali z timingiem/renderem tego konkretnego efektu; zalecenia oświetleniowe to praktyka ogólna (bez cytowanego źródła).

---

## 4. Wydajność i koszt czasowy dla studenckiego filmu

### Takeaway
Szacunki (moje, bez źródła): **prototyp stillu 2–5 dni**, **animowany shot 1–2 tygodnie na pierwsze ujęcie**, kolejne ujęcia szybciej (ten sam node tree). Największe ryzyka czasowe: czyszczenie skanu i bake tekstury, gęstość geometrii a czas przeliczania GN na klatkę, render Cycles.

### Cited Findings
- Splaty są ciężkie (np. 130 MB vs 20 MB `.obj` dla tego samego obiektu) i trudne do redukcji — [HKU wiki](https://bookstack.hku.nl/books/3d-scan/page/gaussian-splatting-online-and-local)
- Małe voxele w Points to Volume = duży wzrost czasu przetwarzania — [Blender Manual](https://docs.blender.org/manual/en/5.1/modeling/geometry_nodes/point/points_to_volume.html)

### Inferences (szacunki orientacyjne, do weryfikacji na własnym sprzęcie)
| Etap | Czas (student, pierwszy raz) | Uwagi |
|---|---|---|
| Skan: zdjęcia + RealityScan + czyszczenie + decimate/retopo + bake tekstury | 1–3 dni | gotowy skan rzeźby: 2–4 h |
| Node tree (Metoda 1 lub 2) do zadowalającego stillu | 1–3 dni | dużo eksperymentów z maską |
| Lookdev + światło stillu | 0.5–1 dzień | |
| Animacja `h` + kamera, 1 ujęcie 5–10 s | 1–3 dni | |
| Render 10 s @ 24 fps (240 klatek), Cycles, 1080p, GPU klasy RTX 3060–4070 | rząd wielkości 1–4 min/klatkę → ~4–16 h | EEVEE: minuty; mesh ~0.5–2 mln trójkątów po GN |
| Cache GN | — | przy ciężkiej voxelizacji: `Bake` węzła GN / Alembic, żeby nie liczyć przy każdym renderze |

- Optymalizacje: decimate skanu do 200–500 k tri (detal w teksturze 4–8K); szerokość kolumny jako parametr (podgląd gruby, render cienki); `Bake` w GN (Blender 4.1+) lub Alembic; render fragmentów w niższych samplach + denoiser; dla wielu ujęć — wariant 2.5D jako tańsza alternatywa w planach dalekich.
- Na kilkuminutowy film dyplomowy efekt najlepiej traktować jako **motyw w kilku kluczowych ujęciach**, nie technikę całego filmu — wtedy budżet czasowy jest realistyczny (2–4 tygodnie łącznie na skan + R&D + 3–6 ujęć).

### Gaps
- Brak benchmarków czasów renderu/GN dla takiej sceny w źródłach — liczby są szacunkami.

---

## 5. Rekomendowany pipeline dla studenta (Blender-first, darmowy) + wariant Houdini/C4D

### Takeaway
**Blender (GN + Cycles) + RealityScan (lub gotowy skan rzeźby)** pokrywa cały proces bezpłatnie. Zacząć od Metody 2 (voxel/słupki — szybki sukces), potem przejść do Metody 1 (mesh clamp + resample UV), która daje wygląd najbliższy referencji. Houdini (VEX) to wersja „pro”, najbardziej kontrolowalna; C4D — gdy uczelnia ma licencję i autor zna MoGraph.

### Cited Findings
- RealityScan darmowy dla studentów — [RealityScan](https://www.realityscan.com/download)
- Kluczowe node'y Blendera: Sample Nearest Surface, Raycast, Points to Volume — [Manual: Sample Nearest Surface](https://docs.blender.org/manual/en/dev/modeling/geometry_nodes/mesh/sample/sample_nearest_surface.html); [Manual: Raycast](https://docs.blender.org/manual/pt/4.3/modeling/geometry_nodes/geometry/sample/raycast.html); [Manual: Points to Volume](https://docs.blender.org/manual/en/5.1/modeling/geometry_nodes/point/points_to_volume.html)
- Nauka pokrewnych technik: [Pixels dissolve (GN)](https://www.blendernation.com/2022/08/01/pixels-dissolve-effect-with-geometry-nodes-in-blender/), [Pixel sorting (shader nodes)](https://www.blendernation.com/2021/06/07/pixel-sorting-glitch-effect-with-shader-nodes/)

### Inferences — pipeline krok po kroku (Blender)
1. **Źródło:** (a) pobierz skan rzeźby/popiersia z Three D Scans / Scan the World / Smithsonian (sprawdź licencję) **albo** (b) zrób 80–150 zdjęć modela w rozproszonym świetle → RealityScan → eksport OBJ/FBX + tekstura 8K.
2. **Przygotowanie:** import do Blendera, skala w metrach, oś pionowa Z, wycentrowanie; Decimate do ~300 k tri; jeśli UV z fotogrametrii jest pocięte na setki wysp → nowy UV (Smart UV Project) + **Bake** (Diffuse/Emit, Selected to Active) tekstury na nowy UV.
3. **Still prototyp (Metoda 2, słupki):** GN: Mesh to Volume → Distribute Points in Volume (Grid) → kolor przez Sample Nearest Surface (UV) + Image Texture → Store Named Attribute → `h` z Noise → Delete poniżej `h` → Instance on Points (kostka z pivotem u góry) na granicy.
4. **Wersja docelowa (Metoda 1, mesh clamp):** Subdivide → colKey (Snap) → `h` → maska Z<h (+ maska ochronna twarzy z vertex group) → Sample Nearest Surface/Raycast w (x,y,h) → Set Position (X/Y z granicy) → Store Named Attribute UV → materiał. Połącz z Metodą 2 dla schodkowych voxeli na czubku głowy.
5. **Lookdev:** cyclorama, Area Light duże i miękkie, AgX, Principled BSDF z lekkim SSS.
6. **Animacja:** podłącz `Scene Time` do `h` (scan line / noise / seed / per-column delay); wystaw parametry na Group Input i keyframe'uj je; ewentualnie kwantyzacja czasu.
7. **Cache + render:** Bake GN → Cycles (GPU, OIDN) do EXR multilayer (beauty, AO, Cryptomatte dla maski pasów) → grading w DaVinci Resolve (darmowy) lub Blender Compositor.
8. **Fallback 2.5D** na ujęcia „frontalne”: render koloru + Mist → stretch w comp → Displace plane.

### Inferences — wariant Houdini / C4D
- **Houdini (Indie/Education):** File SOP (skan) → `Attribute from Map` (tekstura → `Cd`) → `Remesh`/`Subdivide` → Point Wrangle ze szkicem VEX (sekcja 2C) z parametrami na `ch()` → opcjonalnie gałąź voxelowa `VDB from Polygons` → `Points from Volume` → `Copy to Points` → `Merge` → Karma/Redshift. Animacja: `@Time` w wrangle lub keyframe parametrów; cache `File Cache` SOP. Zaleta: proceduralność, łatwe warianty, solidne do wielu ujęć.
- **C4D:** skan → `Volume Builder` (voxel) / gęsty mesh → `Cloner` (Object mode, kostki z pivotem u góry) → `Plain Effector` + `Linear/Random Field` (animowane) na Scale Y i Visibility → `Shader Effector` z teksturą skanu na kolor klonów → Redshift. Pełna wersja „mesh clamp” wymaga Python Effector / Scene Nodes (logika jak VEX).

### Gaps
- Pipeline nieprzetestowany na konkretnym pliku w tej sesji — zalecany test na prostym obiekcie (Suzanne + tekstura) przed skanem.
- Nie zweryfikowano licencji Houdini Education/Indie ani dostępności C4D/Redshift na uczelni autora.
