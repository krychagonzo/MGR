const pptxgen = require("pptxgenjs");
const { applyTheme } = require("/root/.claude/skills/synced/2f3161be-f4d3-4935-bb96-fd5d56839d33_6e4d24ac-80f0-45ab-a122-23a3f486f191/pptx/scripts/apply_theme.js");

const OUT = process.argv[2];
const THEME = {
  name: "Estetyka bledu",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "111111", lt1: "FFFFFF", dk2: "2B2B2B", lt2: "F0F0F0",
    accent1: "E63946", accent2: "2EC4B6", accent3: "8A8A8A",
    accent4: "111111", accent5: "C9C9C9", accent6: "5A5A5A",
    hlink: "E63946", folHlink: "8A8A8A",
  },
};
const HEX = { black: "111111", white: "FFFFFF", red: "E63946", cyan: "2EC4B6", grey: "8A8A8A", light: "F0F0F0", mid: "C9C9C9" };

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9"; // 10 x 5.625
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Estetyka błędu w animacji. Ślad ręki a ślad maszyny";
const C = pres.SchemeColor;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 5.6, h: 1.8, fontSize: 32, bold: true, color: C.background1, valign: "top" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.6, w: 5.6, h: 1.0, fontSize: 14, color: C.accent5, valign: "top" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "SECTION_DARK",
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 7.3, h: 1.7, fontSize: 34, bold: true, color: C.background1, valign: "bottom" }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.4, w: 7.3, h: 0.7, fontSize: 16, color: C.accent5 }, text: "" } },
  ],
  slideNumber: { x: 9.2, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent3 },
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.35, w: 8.8, h: 0.75, fontSize: 28, bold: true, color: C.text1, valign: "middle" }, text: "" } },
  ],
  slideNumber: { x: 9.2, y: 5.2, w: 0.5, h: 0.3, fontSize: 10, color: C.accent3 },
});

// ---------- helpers ----------
let n = 0;
function oid(s) { n += 1; return `${s}_${n}`; }
function glitchSquare(slide, x, y, s, dark) {
  // motif: black square (white frame on dark slides) with a few shifted "glitch" slices
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w: s, h: s, fill: { color: C.text1 }, line: dark ? { color: C.background1, width: 2 } : { type: "none" }, objectName: oid("square") });
  slide.addShape(pres.shapes.RECTANGLE, { x: x + s * 0.12, y: y + s * 0.30, w: s * 1.0, h: s * 0.05, fill: { color: C.accent1 }, line: { type: "none" }, objectName: oid("slice") });
  slide.addShape(pres.shapes.RECTANGLE, { x: x - s * 0.10, y: y + s * 0.62, w: s * 0.85, h: s * 0.035, fill: { color: C.accent2 }, line: { type: "none" }, objectName: oid("slice") });
  slide.addShape(pres.shapes.RECTANGLE, { x: x + s * 0.25, y: y + s * 0.78, w: s * 0.9, h: s * 0.02, fill: { color: dark ? C.accent5 : C.background1 }, line: { type: "none" }, objectName: oid("slice") });
}
function marker(slide, x, y) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.16, h: 0.16, fill: { color: C.text1 }, line: { type: "none" }, objectName: oid("marker") });
}
function txt(slide, text, opt) {
  slide.addText(text, Object.assign({ isTextBox: true, fontSize: 14, color: C.text1, valign: "top", margin: 0 }, opt, { objectName: oid("text") }));
}
function card(slide, x, y, w, h, head, body, accent) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.background2 }, line: { type: "none" }, objectName: oid("card") });
  slide.addShape(pres.shapes.RECTANGLE, { x: x + 0.2, y: y + 0.22, w: 0.16, h: 0.16, fill: { color: accent || C.text1 }, line: { type: "none" }, objectName: oid("cardmark") });
  txt(slide, head, { x: x + 0.5, y: y + 0.15, w: w - 0.7, h: 0.6, fontSize: 15, bold: true });
  txt(slide, body, { x: x + 0.2, y: y + 0.85, w: w - 0.4, h: h - 1.0, fontSize: 14, color: C.text2 });
}
function refs(slide, text) {
  txt(slide, text, { x: 0.6, y: 5.05, w: 8.2, h: 0.3, fontSize: 10, italic: true, color: C.accent3 });
}
function content(section, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  return s;
}
function divider(section, title, sub) {
  const s = pres.addSlide({ masterName: "SECTION_DARK", sectionTitle: section });
  s.addText(title, { placeholder: "title" });
  if (sub) s.addText(sub, { placeholder: "body" });
  glitchSquare(s, 8.1, 0.7, 1.0, true);
  return s;
}

// ================= SLIDES =================
// 1 Title
pres.addSection({ title: "Wprowadzenie" });
let s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Wprowadzenie" });
s.addText("Estetyka błędu w animacji. Ślad ręki a ślad maszyny", { placeholder: "title" });
s.addText("Praca magisterska — część teoretyczna i praktyczna · Animacja", { placeholder: "body" });
glitchSquare(s, 6.9, 1.4, 2.4, true);
s.addNotes(`Dzień dobry. Chciałbym przedstawić temat mojej pracy magisterskiej, czyli estetykę błędu w animacji. W największym skrócie interesuje mnie to, czym różni się błąd pozostawiony przez rękę człowieka od błędu wytworzonego przez maszynę, a szczególnie przez sztuczną inteligencję. Prezentacja składa się z pięciu części: najpierw opowiem, skąd wziął się pomysł, potem pokażę, jak błąd zmieniał się wraz z kolejnymi narzędziami, następnie przejdę do części teoretycznej, inspiracji, a na końcu do filmu, który jest praktyczną częścią dyplomu.`);

// 2 Impuls
s = content("Wprowadzenie", "Impuls: od ciekawości do narzędzia");
const steps = [
  ["Ciekawość", "Jak działa sztuczna inteligencja, co potrafi, jakie daje możliwości"],
  ["Obawa", "Czy umiejętności zdobywane latami nie stracą wartości?"],
  ["Narzędzie", "Dziś traktuję AI jako narzędzie, które w części zadań wyręcza, ale nie zastępuje"],
];
steps.forEach((st, i) => {
  const x = 0.6 + i * 3.05;
  txt(s, String(i + 1), { x, y: 1.45, w: 1.0, h: 0.9, fontSize: 54, bold: true, color: i === 1 ? C.accent1 : C.text1 });
  txt(s, st[0], { x, y: 2.45, w: 2.7, h: 0.45, fontSize: 18, bold: true });
  txt(s, st[1], { x, y: 2.95, w: 2.7, h: 1.4, fontSize: 14, color: C.text2 });
});
s.addNotes(`Impulsem do tej pracy było moje wejście w temat sztucznej inteligencji. Najpierw była to zwykła ciekawość: jak to działa, co potrafi i jakie daje możliwości. Szybko pojawiła się jednak obawa. Ulegając dość mocno narracji, która wtedy dominowała, zacząłem myśleć, że to coś, co może wyprzeć umiejętności, których uczyłem się przez długi czas, i że moja wiedza przestanie mieć wartość. Rzeczywiście powstało wiele narzędzi, które w niektórych zadaniach mogą mnie wyręczyć. Z czasem jednak przywykłem do nich i dziś traktuję je po prostu jako narzędzia.`);

// 3 Łatka
s = content("Wprowadzenie", "AI w produkcji: łatka, nie całe ubranie");
txt(s, "„Sztuczna inteligencja jest już używana w produkcjach, ale to wciąż bardziej łatka, którą trzeba przyszyć, niż całe ubranie.”", { x: 0.6, y: 1.4, w: 5.4, h: 1.8, fontSize: 20, italic: true });
card(s, 6.3, 1.3, 3.1, 1.6, "Co nadal potrzebne", "Wiedza o jakościowym generowaniu i compositing — praca „zgodnie ze sztuką”", C.accent1);
card(s, 6.3, 3.05, 3.1, 1.95, "Przykłady", "Czołówka serialu Tajna inwazja (2023), reklamy Coca-Coli (2024, 2025) — powstały w studiach, z pracą ludzi", C.text1);
txt(s, "Taniej i szybciej niż dokrętki czy pełne VFX 3D — ale nie bez umiejętności.", { x: 0.6, y: 3.5, w: 5.4, h: 0.8, fontSize: 15, color: C.text2 });
s.addNotes(`Sztuczna inteligencja jest już używana w produkcjach, ale moim zdaniem nadal jest to bardziej łatka, którą i tak trzeba przyszyć, niż całe ubranie. Żeby efekt był zgodny z zamierzeniem, trzeba to zrobić zgodnie ze sztuką. Potrzebna jest wiedza o tym, jak jakościowo generować obraz, a potem jak go wkomponować w resztę materiału, czyli compositing. Oczywiście jest to prostsze i tańsze niż dokrętki na planie czy pełne efekty w 3D, ale nie dzieje się bez umiejętności. Dobrym przykładem jest czołówka serialu Tajna inwazja z 2023 roku czy reklamy Coca-Coli: powstały w studiach, przy udziale ludzi, którzy ten materiał wybierali i poprawiali.`);

// 4 AI od strony błędu
s = content("Wprowadzenie", "AI znamy od strony błędu");
const errs = [["Sześć palców", "dłonie, z którymi modele długo sobie nie radziły"], ["Morfing", "postacie i przedmioty płynnie zmieniające kształt"], ["Pozorne przedmioty", "rzeczy, które tylko udają istniejące"], ["Specyficzny ruch", "płynny, „plastikowy”, nie do końca ludzki"]];
errs.forEach((e, i) => {
  const x = 0.6 + (i % 2) * 4.45, y = 1.35 + Math.floor(i / 2) * 1.55;
  card(s, x, y, 4.2, 1.35, e[0], e[1], i % 2 ? C.accent2 : C.accent1);
});
refs(s, "Każde medium ma swoje „odciski palców niedoskonałości” — por. R. Menkman, The Glitch Moment(um), s. 11");
s.addNotes(`Sztuczną inteligencję wszyscy dobrze znamy od strony błędu. W internecie krążyła masa obrazów i filmików z charakterystycznymi pomyłkami: ludzie z sześcioma palcami, morfujące postacie, przedmioty, które tylko złudnie przypominały coś, co mogłoby istnieć. Głośny był filmik z Willem Smithem jedzącym spaghetti z 2023 roku, który stał się nieoficjalnym testem kolejnych modeli. Dziś tych błędów jest mniej, ale obraz z AI nadal ma swój specyficzny charakter, zarówno wizualny, jak i ruchowy. Mam wrażenie, że niektóre modele mają wręcz własną stylistykę i czasem da się rozpoznać, z jakiego narzędzia pochodzi dane ujęcie, choć to raczej moja obserwacja niż twardy fakt.`);

// 5 Divider
pres.addSection({ title: "Od błędu AI do historii błędu" });
s = divider("Od błędu AI do historii błędu", "Od błędu AI do historii błędu", "Każde narzędzie zostawia swój ślad");
s.addNotes(`Od tego błędu sztucznej inteligencji chciałbym przejść do pytania szerszego: czy to w ogóle coś nowego? Okazuje się, że każde narzędzie do tworzenia ruchomego obrazu miało swój charakterystyczny błąd.`);

// 6 Teledysk
s = content("Od błędu AI do historii błędu", "Teledysk jako laboratorium błędu");
card(s, 0.6, 1.35, 4.2, 2.6, "2009 · datamosh", "Kanye West, Welcome to Heartbreak\nChairlift, Evident Utensil\n\nbłąd kompresji wywołany celowo przez człowieka", C.accent1);
card(s, 5.2, 1.35, 4.2, 2.6, "2024 · model generatywny", "Washed Out, The Hardest Part\nreż. Paul Trillo, zrobiony w Sorze\n\nbłąd wytworzony przez model AI", C.accent2);
refs(s, "Ten sam gatunek, dwa rodzaje błędu · datamosh w głównym nurcie: R. Menkman, The Glitch Moment(um), s. 55");
s.addNotes(`Dobrze widać to na przykładzie teledysków, bo to gatunek, w którym nowe narzędzia i ich błędy pojawiają się najwcześniej. W 2009 roku powstały teledyski Kanye Westa Welcome to Heartbreak i zespołu Chairlift Evident Utensil, oparte na datamoshingu, czyli celowym psuciu kompresji wideo tak, że jedno ujęcie płynnie przenika w drugie. Piętnaście lat później Paul Trillo zrobił teledysk dla Washed Out w całości w modelu Sora i świadomie wykorzystał jego błędy jako obraz zawodnej pamięci. Ten sam gatunek, ale dwa zupełnie różne rodzaje błędu: jeden wywołany ręką człowieka, drugi wytworzony przez model.`);

// 7 Moda
s = content("Od błędu AI do historii błędu", "Błąd szybko staje się modą");
txt(s, "ok. 30%", { x: 0.6, y: 1.4, w: 4.0, h: 1.3, fontSize: 66, bold: true, color: C.accent1 });
txt(s, "zgłoszeń na festiwal GLI.TC/H w 2010 roku wykorzystywało datamoshing — rok po teledyskach w MTV", { x: 0.6, y: 2.75, w: 4.0, h: 1.2, fontSize: 15, color: C.text2 });
txt(s, "Po teledyskach przyszły samouczki i gotowe wtyczki. Efekt, który zaskakiwał, stał się stylem do wyboru.\n\nPodobną drogę przechodzi dziś estetyka AI w reklamach: od zaskoczenia do rozpoznawalnego stylu.", { x: 5.2, y: 1.45, w: 4.2, h: 2.8, fontSize: 15 });
refs(s, "R. Menkman, The Glitch Moment(um), s. 55");
s.addNotes(`Co ciekawe, taki błąd bardzo szybko staje się modą. Po teledyskach z 2009 roku pojawiły się samouczki i wtyczki do programów montażowych, a na festiwalu sztuki glitchu GLI.TC/H rok później około trzydziestu procent zgłoszeń wykorzystywało datamoshing. Efekt, który jeszcze chwilę wcześniej zaskakiwał, stał się po prostu stylem do wyboru. Wydaje mi się, że podobną drogę przechodzi dziś estetyka sztucznej inteligencji, na przykład w reklamach: najpierw zaskakiwała, a teraz staje się rozpoznawalnym stylem.`);

// 8 Oś czasu
s = content("Od błędu AI do historii błędu", "Każde nowe medium ma swój błąd");
const tl = [["ręka", "drgająca linia"], ["taśma", "rysa, kurz"], ["kserografia", "1961, toner"], ["kineskop", "zakłócenie"], ["kompresja", "datamosh"], ["AI", "morfing"]];
s.addShape(pres.shapes.LINE, { x: 0.8, y: 2.6, w: 8.4, h: 0, line: { color: C.accent5, width: 2 }, objectName: oid("axis") });
tl.forEach((t, i) => {
  const x = 0.8 + i * 1.68;
  const last = i === tl.length - 1;
  s.addShape(pres.shapes.RECTANGLE, { x: x - 0.15, y: 2.45, w: 0.3, h: 0.3, fill: { color: last ? C.accent1 : C.text1 }, line: { type: "none" }, objectName: oid("node") });
  txt(s, t[0], { x: x - 0.75, y: 1.75, w: 1.5, h: 0.5, fontSize: 15, bold: true, align: "center" });
  txt(s, t[1], { x: x - 0.75, y: 2.95, w: 1.5, h: 0.6, fontSize: 12, color: C.text2, align: "center" });
});
txt(s, "To, co uznajemy za błąd, jest umowne: zależy od tego, czy potrafimy go ukryć i czy chcemy go pokazać.", { x: 0.6, y: 3.9, w: 8.8, h: 0.8, fontSize: 16, bold: true });
refs(s, "Przykłady: Len Lye, N. J. Paik, datamosh — R. Menkman, s. 33, 55; kserografia — H. Frank, Frame by Frame, rozdz. 4");
s.addNotes(`Jeśli spojrzymy szerzej, każde nowe medium miało swój błąd. W animacji rysunkowej była to drgająca linia, bo nie da się dwa razy narysować identycznej kreski. Taśma filmowa miała rysy i kurz, kserografia, użyta w Stu jeden dalmatyńczykach w 1961 roku, jednolitą czarną kreskę i ślady tonera, telewizja zakłócenia obrazu, kompresja cyfrowa bloki i datamosh, a dziś modele generatywne mają morfing i migotanie. Ciekawe jest to, że w animacji rysunkowej ślad ręki był trudny do ukrycia, a z czasem studia starały się go coraz bardziej usuwać, choć dziś niektóre znowu celowo go udają, jak w Spider-Man Uniwersum. Dlatego uważam, że to, co uznajemy za błąd, jest w dużej mierze umowne.`);

// 9 Pytanie (dark)
pres.addSection({ title: "Teoria" });
s = divider("Teoria", "Czym różni się błąd ręki od błędu maszyny?", "Pytanie badawcze pracy");
s.addNotes(`Stąd pytanie, które stoi w centrum mojej pracy: czym różni się błąd pozostawiony przez rękę człowieka od błędu wytworzonego przez maszynę, i co każdy z nich mówi o procesie, w którym powstał obraz? Na razie buduję tę część na własnych obserwacjach z pracy animatora, a w pracy pisemnej oprę ją na literaturze, którą pokażę na końcu.`);

// 10 Czym jest błąd
s = content("Teoria", "Czym jest błąd");
card(s, 0.6, 1.35, 2.8, 2.6, "Odsłania medium", "Medium ma być niewidoczne. Widzimy je dopiero wtedy, gdy zawodzi", C.text1);
card(s, 3.6, 1.35, 2.8, 2.6, "Zależy od odbiorcy", "Ten sam błąd bywa usterką do naprawienia albo środkiem wyrazu", C.accent1);
card(s, 6.6, 1.35, 2.8, 2.6, "Prawdziwy albo zaprojektowany", "Błąd może być przypadkiem albo świadomie wywołanym efektem", C.accent2);
refs(s, "Punkty odniesienia: R. Menkman, I. Moradi, P. Virilio");
s.addNotes(`Pierwsza rzecz to samo pojęcie błędu. Wydaje mi się, że błąd ma trzy ważne cechy. Po pierwsze odsłania medium: na co dzień obraz ma być przezroczysty, nie zauważamy, że jest skompresowany albo narysowany, i dopiero błąd nam o tym przypomina. Po drugie zależy od odbiorcy: dla technika będzie usterką do naprawienia, a dla widza może być czymś, co trzeba odczytać. Po trzecie błąd może być prawdziwy, czyli przypadkowy, albo zaprojektowany, czyli świadomie wywołany. Ta ostatnia kwestia jest dla animacji bardzo ważna, bo w animacji prawie wszystko jest decyzją twórcy.`);

// 11 Ślad ręki
s = content("Teoria", "Ślad ręki");
const hand = [["Drgająca linia", "nie da się narysować dwa razy tej samej kreski — widz odbiera to jako „życie” rysunku"], ["Ręka zbiorowa", "w animacji studyjnej każda klatka to praca wielu osób"], ["Płynna przemiana formy", "rysowana forma nie jest raz na zawsze związana z jednym kształtem"], ["Niedopowiedzenie", "animacja na dwójkach — widz sam dopowiada ruch między klatkami"]];
hand.forEach((h, i) => {
  const y = 1.3 + i * 0.88;
  marker(s, 0.6, y + 0.08);
  txt(s, h[0], { x: 0.95, y, w: 3.0, h: 0.4, fontSize: 16, bold: true });
  txt(s, h[1], { x: 4.0, y, w: 5.4, h: 0.75, fontSize: 14, color: C.text2 });
});
refs(s, "Punkty odniesienia: D. Torre, H. Frank, S. Eisenstein");
s.addNotes(`Drugi obszar to ślad ręki w animacji klasycznej. Najbardziej oczywistym przykładem jest drgająca linia: animator nigdy nie narysuje dwa razy identycznej kreski, więc linia lekko pulsuje, a widz odbiera to jako życie rysunku. Do tego dochodzi to, że w animacji studyjnej ręka jest zbiorowa, bo jedną klatkę tworzy wiele osób. Animacja rysunkowa ma też swobodę przemiany formy, a animacja na dwójkach, czyli z mniejszą liczbą rysunków na sekundę, zostawia widzowi przestrzeń, w której sam dopowiada ruch. Wszystko to są cechy, które można nazwać błędem, a które stanowią o charakterze tej techniki.`);

// 12 Ślad technologii
s = content("Teoria", "Ślad dawnej technologii");
card(s, 0.6, 1.35, 4.2, 2.9, "Kserografia, 1961", "Sto jeden dalmatyńczyków: maszyna przenosi kreskę animatora wprost na folię. Usuwa rękę osoby tuszującej, wzmacnia rękę animatora i dodaje własny „podpis”: toner, jednolitą linię", C.text1);
card(s, 5.2, 1.35, 4.2, 2.9, "Taśma, skaner, kompresja", "Błąd jako ślad nośnika, a nie czyjejś intencji. Z czasem staje się stylem — od artefaktu do filtra", C.accent2);
refs(s, "Punkty odniesienia: H. Frank, Frame by Frame; R. Menkman, The Glitch Moment(um)");
s.addNotes(`Trzeci obszar to dawne technologie. Najciekawszym przykładem jest dla mnie kserografia w filmie Sto jeden dalmatyńczyków z 1961 roku. Kreska animatora była kopiowana wprost na folię, bez ręcznego przerysowywania. Maszyna usunęła więc jedną rękę, tej osoby, która tuszowała rysunki, a wzmocniła drugą, czyli rękę animatora, i dodała własny podpis, na przykład ślady tonera. Podobnie taśma, skaner czy kompresja zostawiają błąd, który jest śladem nośnika, a nie czyjegoś zamiaru, i który z czasem zamienia się w styl.`);

// 13 Ślad maszyny
s = content("Teoria", "Ślad maszyny: sztuczna inteligencja");
card(s, 0.6, 1.35, 2.8, 2.6, "Obraz uśredniony", "wynik jako średnia z danych, na których uczył się model", C.text1);
card(s, 3.6, 1.35, 2.8, 2.6, "Czy maszyna się myli?", "model nie ma zamiaru, więc nie myli się w ludzkim sensie", C.accent1);
card(s, 6.6, 1.35, 2.8, 2.6, "Błąd jako zasób", "artyści świadomie wykorzystują błędy AI", C.accent2);
txt(s, "Mój wkład: migotanie i morfing w wideo AI czytane przez pojęcia animacji — drgającą linię i płynną przemianę formy.", { x: 0.6, y: 4.15, w: 8.8, h: 0.7, fontSize: 15, bold: true });
refs(s, "Punkty odniesienia: H. Steyerl, M. Mihailova");
s.addNotes(`Czwarty obszar to sztuczna inteligencja. Obraz z AI można rozumieć jako uśrednienie ogromnej liczby obrazów, na których model się uczył. Ważne jest też pytanie, czy maszyna w ogóle się myli. Model niczego nie zamierza, więc jego błąd nie jest pomyłką w ludzkim sensie, tylko wynikiem statystyki. Jednocześnie artyści coraz częściej świadomie wykorzystują te błędy. Miejsce, w którym widzę swój wkład, to ruch: chciałbym spojrzeć na migotanie i morfing w wideo generowanym przez AI przez pojęcia z teorii animacji, czyli przez drgającą linię i płynną przemianę formy.`);

// 14 Teza
s = content("Teoria", "Teza");
const thesis = [["Błąd ręki", "ślad obecności", "ktoś chciał i chybił", C.text1], ["Błąd technologii", "wypadek nośnika", "konkretna przyczyna w materiale", C.accent3], ["Błąd AI", "ślad nieobecności", "nikt nie chciał — wynik statystyki", C.accent1]];
thesis.forEach((t, i) => {
  const x = 0.6 + i * 3.0;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.35, w: 2.8, h: 0.5, fill: { color: t[3] }, line: { type: "none" }, objectName: oid("thesishead") });
  txt(s, t[0], { x: x + 0.15, y: 1.4, w: 2.5, h: 0.4, fontSize: 15, bold: true, color: C.background1, valign: "middle" });
  txt(s, t[1], { x: x + 0.15, y: 2.05, w: 2.5, h: 0.5, fontSize: 18, bold: true });
  txt(s, t[2], { x: x + 0.15, y: 2.6, w: 2.5, h: 0.8, fontSize: 14, color: C.text2 });
});
txt(s, "Błąd to moment, w którym czarna skrzynka na chwilę się uchyla.", { x: 0.6, y: 3.95, w: 8.8, h: 0.6, fontSize: 20, bold: true });
s.addNotes(`Z tych obserwacji wynika moja teza. Błąd ręki jest śladem obecności, bo ktoś coś zamierzył i nie trafił idealnie. Błąd technologii to wypadek nośnika, czyli coś, co przytrafiło się materiałowi. Błąd AI jest natomiast śladem nieobecności: nikt niczego nie chciał, a wynik jest efektem statystyki. Mówiąc prościej, błąd ręki ma autora, błąd technologii ma przyczynę, a błąd AI nie ma ani autora, ani jednej przyczyny. A sam błąd traktuję jako moment, w którym czarna skrzynka, czyli proces ukryty między tym, co wprowadzamy, a tym, co dostajemy, na chwilę się uchyla.`);

// 15 Inspiracje
pres.addSection({ title: "Inspiracje" });
s = content("Inspiracje", "Trzy źródła inspiracji");
const insp = [["Jak", "Scena sztuki cyfrowej", "CGI, obraz tworzony kodem, eksperyment — m.in. magazyn Rendah Mag", C.accent2], ["O czym", "Czarna skrzynka", "system, w którym znamy wejście i wyjście, ale nie proces", C.text1], ["Dokąd", "Czarny kwadrat", "Kazimierz Malewicz — obraz sprowadzony do czerni i bieli", C.accent1]];
insp.forEach((t, i) => {
  const x = 0.6 + i * 3.0;
  txt(s, t[0], { x, y: 1.3, w: 2.8, h: 0.5, fontSize: 22, bold: true, color: t[3] });
  card(s, x, 1.9, 2.8, 2.5, t[1], t[2], t[3]);
});
s.addNotes(`Jeśli chodzi o inspiracje, nie chcę wskazywać pojedynczych dzieł, tylko trzy obszary. Pierwszy odpowiada na pytanie, jak film ma wyglądać: to współczesna scena sztuki cyfrowej, którą śledzę między innymi w magazynie Rendah Mag, gdzie dużo jest obrazów tworzonych w CGI, kodem i przez eksperyment z narzędziami. Drugi obszar to idea, czyli koncepcja czarnej skrzynki. Trzeci to cel, do którego zmierza film: Czarny kwadrat Malewicza, obraz sprowadzony do czerni i bieli, który sam Malewicz nazywał zerem formy.`);

// 16 Film: idea
pres.addSection({ title: "Część praktyczna" });
s = divider("Część praktyczna", "Czarna skrzynka", "Część praktyczna: film animowany");
s.addNotes(`Przechodzę teraz do części praktycznej, czyli filmu.`);
s = content("Część praktyczna", "Idea filmu");
glitchSquare(s, 0.9, 1.6, 2.2);
txt(s, "Ludzie zwierzają się kostce — karmi się głosem, emocjami i doświadczeniem, więc rośnie.\n\nOddaje to, co dostała, ale uśrednione: spuścizna ludzka zestawiona z pseudoludzką.\n\nFilm dąży do zero-jedynkowości: czerni i bieli, czarnego kwadratu.", { x: 4.0, y: 1.4, w: 5.4, h: 3.3, fontSize: 16 });
s.addNotes(`Część praktyczna to film animowany. Jego punktem wyjścia jest właśnie czarna skrzynka, w filmie pokazana jako czarna kostka. Ludzie przychodzą do niej ze swoimi problemami i zwierzają się jej, a ona karmi się ludzkim głosem, emocjami i doświadczeniem, i rośnie. To dla mnie komentarz o reprodukcji sztuki: kostka oddaje to, co dostała, ale uśrednione, więc ludzka spuścizna zostaje zestawiona z pseudoludzką. Cały film dąży do zero-jedynkowości, która na końcu objawia się jako czerń i biel, czyli czarny kwadrat.`);

// 17 Dwie części
s = content("Część praktyczna", "Dwie części: realna i redukcyjna");
const strip = ["E9C46A", "C98B5A", "8A8A8A", "4A4A4A", "1E1E1E", "111111"];
strip.forEach((c, i) => {
  const x = 0.6 + i * 1.5;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.35, w: 1.3, h: 1.3, fill: { color: c }, line: { type: "none" }, objectName: oid("strip") });
});
s.addShape(pres.shapes.RECTANGLE, { x: 8.1, y: 1.35, w: 1.3, h: 1.3, fill: { color: C.background1 }, line: { color: C.text1, width: 1 }, objectName: oid("white") });
s.addShape(pres.shapes.RECTANGLE, { x: 8.45, y: 1.7, w: 0.6, h: 0.6, fill: { color: C.text1 }, line: { type: "none" }, objectName: oid("malevich") });
txt(s, "od realnego ujęcia  →  do 0/1", { x: 0.6, y: 2.75, w: 8.8, h: 0.4, fontSize: 13, color: C.accent3 });
txt(s, "Część realna: CGI bliskie realizmowi, ale lekko przekoloryzowane i przerysowane — postacie ludzkie łatwo wpadają w dolinę niesamowitości.", { x: 0.6, y: 3.25, w: 4.2, h: 1.6, fontSize: 14 });
txt(s, "Część redukcyjna: dźwięk, kolor, płynność ruchu, głębia i perspektywa znikają po kolei — eksperyment, który musi trzymać się narracji.", { x: 5.2, y: 3.25, w: 4.2, h: 1.6, fontSize: 14 });
s.addNotes(`Film dzieli się na dwie części, które mają płynnie przejść jedna w drugą: część realną i część redukcyjną. Chcę pokazać pełen wachlarz redukcji, od realistycznego ujęcia aż do całkowitej zero-jedynkowości. Część realna będzie dla mnie dużym wyzwaniem, bo robię ją w CGI, a w kadrach pojawiają się postacie ludzkie. Łatwo wtedy wpaść w dolinę niesamowitości, czyli moment, w którym prawie ludzka postać zaczyna budzić niepokój. Dlatego szukam stylistyki bliskiej realizmowi, ale lekko przekoloryzowanej i przerysowanej. Część redukcyjna to z kolei mój plac zabaw do sprawdzania nowych technologii, ale bardzo mi zależy, żeby nadal trzymała się narracyjnie i nie zamieniła się w pokaz efektów specjalnych. Dlatego każdy krok redukcji ma wynikać z działania kostki.`);

// 18 Technologia
s = content("Część praktyczna", "Technologia: ręka i maszyna w warsztacie");
const tech = [["CGI", "część realna"], ["Skan 3D", "deformowany, „rozciągnięty”"], ["Skaner / ksero", "prawdziwy błąd maszyny"], ["Pixel stretch", "kompozycja 2D"], ["Rysunek", "ślad ręki"]];
tech.forEach((t, i) => {
  const x = 0.6 + i * 1.78;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.4, w: 1.6, h: 1.6, fill: { color: i === 4 ? C.accent1 : C.text1 }, line: { type: "none" }, objectName: oid("tech") });
  txt(s, t[0], { x: x + 0.1, y: 1.5, w: 1.4, h: 1.4, fontSize: 15, bold: true, color: C.background1, valign: "middle", align: "center" });
  txt(s, t[1], { x, y: 3.15, w: 1.6, h: 0.7, fontSize: 12, color: C.text2, align: "center" });
});
txt(s, "Pytanie z teorii przeniesione do warsztatu: błąd prawdziwy czy zaprojektowany?", { x: 0.6, y: 4.1, w: 8.8, h: 0.6, fontSize: 16, bold: true });
s.addNotes(`To, o czym piszę w części teoretycznej, dzieje się też w samym warsztacie. Część realną buduję w CGI, a w części redukcyjnej sprawdzam różne techniki: deformację skanów 3D, prawdziwe błędy maszyny wywołane na przykład skanerem albo kserokopiarką, kompozycję 2D z rozciąganiem pikseli i zwykły rysunek, czyli ślad ręki. Dzięki temu pytanie z teorii, czy błąd jest prawdziwy, czy zaprojektowany, przenosi się bezpośrednio do mojej pracy nad filmem.`);

// 19 Podsumowanie (dark)
pres.addSection({ title: "Podsumowanie" });
s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Podsumowanie" });
txt(s, "W teorii pytam o różnicę między błędem ręki a błędem maszyny. W filmie pozwalam maszynie zabrać obrazowi wszystko, aż zostaje zero i jeden.", { x: 0.6, y: 1.2, w: 5.8, h: 2.2, fontSize: 22, bold: true, color: C.background1 });
txt(s, "Lektury, na których się oprę: R. Menkman · H. Frank · V. Flusser · H. Steyerl · M. Mihailova · P. Virilio", { x: 0.6, y: 3.6, w: 5.8, h: 0.7, fontSize: 12, color: C.accent5 });
txt(s, "Dziękuję — pytania?", { x: 0.6, y: 4.4, w: 5.8, h: 0.5, fontSize: 18, bold: true, color: C.accent1 });
glitchSquare(s, 6.9, 1.4, 2.4, true);
s.addNotes(`Podsumowując: w części teoretycznej pytam o różnicę między błędem ręki a błędem maszyny, a w filmie pozwalam maszynie, czyli kostce, zabrać obrazowi wszystko, co ludzkie, aż zostaje zero i jeden. W pracy pisemnej zamierzam oprzeć się na literaturze o estetyce błędu i o animacji, przede wszystkim na książkach Rosy Menkman, Hannah Frank, Viléma Flussera, Hito Steyerl, Mihaeli Mihailovej i Paula Virilia. Dziękuję za uwagę i chętnie odpowiem na pytania.`);

pres.writeFile({ fileName: OUT }).then(async () => { await applyTheme(OUT, THEME); console.log("written", OUT); });
