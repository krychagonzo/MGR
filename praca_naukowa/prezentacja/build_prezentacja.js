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


// ================= SLIDES (struktura autora, v2) =================
let s;

// 1 Tytuł
pres.addSection({ title: "Skąd pomysł" });
s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Skąd pomysł" });
s.addText("Estetyka błędu w animacji. Ślad ręki a ślad maszyny", { placeholder: "title" });
s.addText("Praca magisterska — część teoretyczna i praktyczna · Animacja", { placeholder: "body" });
glitchSquare(s, 6.9, 1.4, 2.4, true);
s.addNotes(`Dzień dobry. Chciałbym przedstawić temat mojej pracy magisterskiej: estetykę błędu w animacji. Opowiem najpierw, skąd wziął się pomysł i co było impulsem, potem o czym chcę pisać w części teoretycznej, następnie przedstawię zarys filmu, który jest częścią praktyczną, a na końcu technologię, z której będę korzystał.`);

// 2 Skąd pomysł: zainteresowanie AI
s = content("Skąd pomysł", "Skąd pomysł: sztuczna inteligencja");
[["Ciekawość", "jak działa, co potrafi, jakie daje możliwości"], ["Obawa", "czy wiedza zdobywana latami nie straci wartości?"], ["Narzędzie", "dziś traktuję AI jako narzędzie, które w części zadań wyręcza, ale nie zastępuje"]].forEach((st, i) => {
  const x = 0.6 + i * 3.05;
  txt(s, String(i + 1), { x, y: 1.3, w: 1.0, h: 0.85, fontSize: 48, bold: true, color: i === 1 ? C.accent1 : C.text1 });
  txt(s, st[0], { x, y: 2.2, w: 2.7, h: 0.45, fontSize: 18, bold: true });
  txt(s, st[1], { x, y: 2.7, w: 2.7, h: 1.0, fontSize: 14, color: C.text2 });
});
txt(s, "AI w produkcji to wciąż bardziej łatka, którą trzeba przyszyć, niż całe ubranie — efekt wymaga wiedzy o generowaniu i compositingu.", { x: 0.6, y: 4.0, w: 8.8, h: 0.8, fontSize: 15, bold: true });
s.addNotes(`Pomysł wziął się z mojego zainteresowania sztuczną inteligencją. Na początku była to ciekawość: jak to działa, co potrafi i jakie daje możliwości. Szybko pojawiła się też obawa. Ulegając dość mocno narracji, która wtedy dominowała, zacząłem myśleć, że AI może wyprzeć umiejętności, których uczyłem się przez długi czas. Rzeczywiście powstało wiele narzędzi, które w niektórych zadaniach mogą mnie wyręczyć, ale przywykłem do nich i dziś traktuję je po prostu jako narzędzia. Sztuczna inteligencja jest już używana w produkcjach, ale moim zdaniem nadal jest to bardziej łatka, którą trzeba przyszyć, niż całe ubranie. Żeby efekt był zgodny z zamierzeniem, potrzebna jest wiedza, na przykład o jakościowym generowaniu obrazu i o compositingu.`);

// 3 AI znamy od strony błędu
s = content("Skąd pomysł", "AI znamy od strony błędu");
[["Sześć palców", "dłonie, z którymi modele długo sobie nie radziły"], ["Morfing", "postacie i przedmioty płynnie zmieniające kształt"], ["Pozorne przedmioty", "rzeczy, które tylko udają istniejące"], ["Specyficzny ruch", "płynny, „plastikowy”, nie do końca ludzki"]].forEach((e, i) => {
  const x = 0.6 + (i % 2) * 4.45, y = 1.3 + Math.floor(i / 2) * 1.6;
  card(s, x, y, 4.2, 1.4, e[0], e[1], i % 2 ? C.accent2 : C.accent1);
});
txt(s, "Błędów jest dziś mniej, ale obraz z AI nadal ma swój charakter — wizualny i ruchowy.", { x: 0.6, y: 4.55, w: 8.8, h: 0.4, fontSize: 14, italic: true, color: C.text2 });
s.addNotes(`Sztuczną inteligencję wszyscy znamy przede wszystkim od strony błędu. W internecie krążyła masa obrazów i filmów z charakterystycznymi pomyłkami: ludzie z sześcioma palcami, morfujące postacie, przedmioty, które tylko złudnie przypominały coś, co mogłoby istnieć. Głośny był filmik z Willem Smithem jedzącym spaghetti z 2023 roku, który stał się nieoficjalnym testem kolejnych modeli. Dziś tych błędów jest mniej, ale obraz z AI nadal ma swój charakter, zarówno wizualny, jak i ruchowy. Mam wrażenie, że niektóre modele mają wręcz własną stylistykę i czasem da się rozpoznać, z jakiego narzędzia pochodzi dane ujęcie. To mnie zaciekawiło: co właściwie mówi nam taki błąd?`);

// 4 Impuls: czarna skrzynka
pres.addSection({ title: "Impuls" });
s = content("Impuls", "Impuls: czarna skrzynka");
txt(s, "wejście", { x: 0.6, y: 1.9, w: 2.0, h: 0.5, fontSize: 20, bold: true, align: "center" });
txt(s, "prompt, dane", { x: 0.6, y: 2.45, w: 2.0, h: 0.4, fontSize: 13, color: C.text2, align: "center" });
s.addShape(pres.shapes.LINE, { x: 2.75, y: 2.15, w: 0.9, h: 0, line: { color: C.accent3, width: 2, endArrowType: "triangle" }, objectName: oid("arrow") });
glitchSquare(s, 3.95, 1.35, 1.6);
txt(s, "?", { x: 3.95, y: 1.35, w: 1.6, h: 1.6, fontSize: 40, bold: true, color: C.background1, align: "center", valign: "middle" });
s.addShape(pres.shapes.LINE, { x: 5.85, y: 2.15, w: 0.9, h: 0, line: { color: C.accent3, width: 2, endArrowType: "triangle" }, objectName: oid("arrow") });
txt(s, "wyjście", { x: 7.0, y: 1.9, w: 2.4, h: 0.5, fontSize: 20, bold: true, align: "center" });
txt(s, "obraz, ruch", { x: 7.0, y: 2.45, w: 2.4, h: 0.4, fontSize: 13, color: C.text2, align: "center" });
txt(s, "Znamy to, co wkładamy, i to, co dostajemy. Nie wiemy, co dzieje się pomiędzy.\nW filmie czarną skrzynkę zastępuje czarna kostka.", { x: 0.6, y: 3.6, w: 8.8, h: 1.0, fontSize: 16, bold: true });
s.addNotes(`Właściwym impulsem tej pracy była koncepcja czarnej skrzynki. To system, o którym wiemy, co do niego wchodzi i co z niego wychodzi, ale nie wiemy, co dzieje się w środku. Sztuczna inteligencja świetnie pasuje do tej koncepcji: wpisuję polecenie, dostaję obraz albo ruch, a proces pomiędzy pozostaje dla mnie nieczytelny. Pewnie z programistycznego punktu widzenia da się to w jakimś stopniu wyjaśnić, ale jako użytkownik nie jestem w stanie zajrzeć do środka. Ta koncepcja ma też bezpośrednią analogię w mojej części praktycznej: w filmie czarną skrzynkę reprezentuje czarna kostka.`);

// 5 Impuls: błąd uzewnętrznia zawartość
s = content("Impuls", "Błąd uzewnętrznia zawartość skrzynki");
glitchSquare(s, 0.9, 1.4, 2.6);
txt(s, "Gdy wszystko działa, proces jest niewidoczny.\n\nGdy pojawia się błąd — sześć palców, morfing, migotanie — na chwilę widać, jak obraz powstał.\n\nBłąd to moment, w którym czarna skrzynka na chwilę się uchyla.", { x: 4.2, y: 1.35, w: 5.2, h: 3.4, fontSize: 16 });
s.addNotes(`Drugim elementem impulsu było to, że zawartość tej skrzynki w jakimś stopniu wychodzi na zewnątrz przez błąd. Kiedy wszystko działa poprawnie, nie zastanawiamy się, jak obraz powstał. Kiedy jednak pojawia się dłoń z sześcioma palcami albo postać, która nagle zmienia kształt, przez moment widać mechanizm, który stoi za obrazem. Dlatego traktuję błąd jako moment, w którym czarna skrzynka na chwilę się uchyla. Nie otwiera się całkowicie, ale daje nam wgląd w to, co zwykle pozostaje ukryte.`);

// 6 Teoria: Menkman
pres.addSection({ title: "Część teoretyczna" });
s = content("Część teoretyczna", "Punkt wyjścia: glitch odsłania medium");
txt(s, "„to, co czyni każde medium specyficznym, to sposób, w jaki nie udaje mu się zniknąć”", { x: 0.6, y: 1.3, w: 8.8, h: 0.9, fontSize: 20, italic: true });
txt(s, "Rosa Menkman, The Glitch Moment(um), 2011, s. 14", { x: 0.6, y: 2.2, w: 8.8, h: 0.35, fontSize: 12, color: C.accent3 });
txt(s, "„glitch chwyta maszynę w chwili, gdy sama się odsłania”", { x: 0.6, y: 2.85, w: 8.8, h: 0.6, fontSize: 20, italic: true });
txt(s, "tamże, s. 29–30 · tłum. własne", { x: 0.6, y: 3.45, w: 8.8, h: 0.35, fontSize: 12, color: C.accent3 });
txt(s, "Menkman zaznacza, że to odsłonięcie jest chwilowe — gdy błąd zostanie nazwany, staje się zwykłym efektem.", { x: 0.6, y: 4.1, w: 8.8, h: 0.7, fontSize: 15, bold: true });
s.addNotes(`W części teoretycznej punktem wyjścia jest dla mnie książka Rosy Menkman The Glitch Moment(um), artystki i badaczki, która zajmuje się estetyką błędu w mediach cyfrowych. Jej myśl bardzo dobrze łączy się z tym, co powiedziałem wcześniej. Menkman pisze, że każde medium najlepiej widać wtedy, gdy nie udaje mu się zniknąć, czyli gdy zawodzi. A glitch, jak pisze, chwyta maszynę w chwili, gdy sama się odsłania. To jest dokładnie ta moja czarna skrzynka, która uchyla się przez błąd. Menkman zaznacza też ważną rzecz: to odsłonięcie trwa krótko. Gdy błąd zostanie nazwany i zrozumiany, przestaje zaskakiwać i staje się po prostu kolejnym efektem.`);

// 7 Teoria: o czym piszę — narzędzia
s = content("Część teoretyczna", "O czym piszę: narzędzia i ich błędy");
const ch = [["1", "Błąd", "czym jest błąd; przypadkowy czy zaprojektowany"], ["2", "Ręka, ołówek", "drgająca linia, niski klatkaż, niedopowiedzenie"], ["3", "Dawne technologie", "taśma, kserografia, skaner, kompresja i datamosh"], ["4", "Sztuczna inteligencja", "uśrednianie, pomyłki, morfing, błąd jako zasób"], ["5", "Mój film", "błąd jako narracja"]];
ch.forEach((c, i) => {
  const x = 0.6 + i * 1.78;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.3, w: 1.6, h: 0.75, fill: { color: i === 3 ? C.accent1 : C.text1 }, line: { type: "none" }, objectName: oid("chapter") });
  txt(s, "rozdz. " + c[0], { x: x + 0.12, y: 1.42, w: 1.4, h: 0.5, fontSize: 14, bold: true, color: C.background1, valign: "middle" });
  txt(s, c[1], { x, y: 2.2, w: 1.6, h: 0.6, fontSize: 14, bold: true });
  txt(s, c[2], { x, y: 2.85, w: 1.6, h: 1.4, fontSize: 12, color: C.text2 });
});
txt(s, "Pytanie: czym różni się błąd ręki od błędu maszyny jako ślad procesu?", { x: 0.6, y: 4.35, w: 8.8, h: 0.5, fontSize: 15, bold: true });
s.addNotes(`W pracy chcę przejść przez kolejne narzędzia, którymi tworzy się ruchomy obraz, i przyjrzeć się błędom, które każde z nich zostawia. W pierwszym rozdziale opiszę samo pojęcie błędu, także to, czy jest przypadkowy, czy zaprojektowany. W drugim zajmę się animacją rysunkową, czyli ręką i ołówkiem: drgającą linią, niskim klatkażem i niedopowiedzeniem, które widz sam uzupełnia. Trzeci rozdział to dawne technologie: taśma filmowa, kserografia użyta w Stu jeden dalmatyńczykach, skaner i kompresja, w tym datamoshing, który w 2009 roku stał się modą w teledyskach. W czwartym rozdziale przejdę do sztucznej inteligencji: obrazu jako uśrednienia, pomyłek maszyny, specyficznego morfingu i błędu jako zasobu twórczego. Piąty rozdział dotyczy mojego filmu. Pytanie, które łączy wszystkie rozdziały, brzmi: czym różni się błąd ręki od błędu maszyny jako ślad procesu?`);

// 8 Teza
s = content("Część teoretyczna", "Robocza teza");
[["Błąd ręki", "ślad obecności", "ktoś chciał i chybił", C.text1], ["Błąd technologii", "wypadek nośnika", "konkretna przyczyna w materiale", C.accent3], ["Błąd AI", "ślad nieobecności", "nikt nie chciał — wynik statystyki", C.accent1]].forEach((t, i) => {
  const x = 0.6 + i * 3.0;
  s.addShape(pres.shapes.RECTANGLE, { x, y: 1.35, w: 2.8, h: 0.5, fill: { color: t[3] }, line: { type: "none" }, objectName: oid("thesishead") });
  txt(s, t[0], { x: x + 0.15, y: 1.4, w: 2.5, h: 0.4, fontSize: 15, bold: true, color: C.background1, valign: "middle" });
  txt(s, t[1], { x: x + 0.15, y: 2.05, w: 2.5, h: 0.5, fontSize: 18, bold: true });
  txt(s, t[2], { x: x + 0.15, y: 2.6, w: 2.5, h: 0.8, fontSize: 14, color: C.text2 });
});
txt(s, "Inne lektury, na których się oprę: H. Frank · V. Flusser · H. Steyerl · M. Mihailova · P. Virilio", { x: 0.6, y: 4.2, w: 8.8, h: 0.5, fontSize: 12, italic: true, color: C.accent3 });
s.addNotes(`Na tym etapie mam roboczą tezę. Błąd ręki jest śladem obecności, bo ktoś coś zamierzył i nie trafił idealnie. Błąd technologii to wypadek nośnika, czyli coś, co przytrafiło się materiałowi. Błąd sztucznej inteligencji jest natomiast śladem nieobecności: nikt niczego nie chciał, a wynik jest efektem statystyki. Mówiąc prościej, błąd ręki ma autora, błąd technologii ma przyczynę, a błąd AI nie ma ani autora, ani jednej przyczyny. Poza Menkman zamierzam oprzeć się na lekturach, które widać na dole slajdu.`);

// 9 Film: zarys
pres.addSection({ title: "Część praktyczna" });
s = divider("Część praktyczna", "Część praktyczna: film animowany", "Nowe dzieło — czarna kostka, która uczy się od ludzi");
s.addNotes(`Przechodzę do części praktycznej, czyli filmu animowanego, który nosi tytuł Nowe dzieło.`);

s = content("Część praktyczna", "Zarys filmu");
glitchSquare(s, 0.9, 1.5, 2.3);
txt(s, "Czarna kostka to czarna skrzynka: nowa rzeźba w parku, wśród architektury i rzeźb dawnych epok.\n\nUczy się z tego, co zastaje, i rośnie w reakcji na ludzkie zachowania.\n\nWejście to wszystko, co zastane. Kostka zjada świat filmu i samo medium.", { x: 4.0, y: 1.35, w: 5.4, h: 3.4, fontSize: 16 });
s.addNotes(`Film opowiada o czarnej kostce, która jest odpowiednikiem czarnej skrzynki. Stoi w parku na Starym Mieście, gdzie przetrwała dawna architektura, wśród klasycznych rzeźb. Architektura i rzeźby to ludzka spuścizna, a kostka jest nową, współczesną rzeźbą, która stoi z nimi w kontraście. Znamy jej wejście i wyjście, ale nie wiemy, co dzieje się w środku. Wejściem jest wszystko, co zastane. Kostka uczy się z tego i rośnie w reakcji na ludzkie zachowania. Mówiąc kolokwialnie, musi zostać nakarmiona: zjada świat przedstawiony w filmie, a w końcu także samo medium, czyli mój film. Wyjściem jest obraz, który zostaje po niej. To dla mnie komentarz o reprodukcji: kostka oddaje to, czego się nauczyła, ale uśrednione, więc ludzka spuścizna zostaje zestawiona z pseudoludzką. Nie chcę jednak, żeby film był wyłącznie o sztucznej inteligencji. Kostka może być też metaforą czegokolwiek, co sami rozwijamy, a co w końcu nas przerasta.`);

// 10 Kluczowe momenty
s = content("Część praktyczna", "Kluczowe momenty");
const km = [["Park", "stare miasto, rzeźby, kostka wśród nich"], ["Ludzie i kostka", "zdjęcia, zabawa, miłość, smutek"], ["Kostka rośnie", "uczy się z zastanego"], ["Pochłanianie", "zjada świat filmu"], ["Redukcja medium", "klatkaż, kolor, dźwięk, kadr"], ["Czarny kwadrat", "człowiek wędruje po czerni"]];
s.addShape(pres.shapes.LINE, { x: 0.9, y: 2.0, w: 8.2, h: 0, line: { color: C.accent5, width: 2 }, objectName: oid("axis") });
km.forEach((k, i) => {
  const x = 0.9 + i * 1.64;
  const last = i === km.length - 1;
  s.addShape(pres.shapes.RECTANGLE, { x: x - 0.17, y: 1.83, w: 0.34, h: 0.34, fill: { color: last ? C.text1 : (i >= 3 ? C.accent1 : C.accent3) }, line: { type: "none" }, objectName: oid("node") });
  txt(s, String(i + 1), { x: x - 0.4, y: 1.25, w: 0.8, h: 0.45, fontSize: 16, bold: true, align: "center" });
  txt(s, k[0], { x: x - 0.78, y: 2.4, w: 1.56, h: 0.7, fontSize: 13, bold: true, align: "center" });
  txt(s, k[1], { x: x - 0.78, y: 3.1, w: 1.56, h: 0.9, fontSize: 12, color: C.text2, align: "center" });
});
txt(s, "Klamra: pierwsze ujęcie z góry to czarna kostka na trawniku, ostatnie to Czarny kwadrat Malewicza.", { x: 0.6, y: 4.3, w: 8.8, h: 0.6, fontSize: 14, italic: true, color: C.text2 });
s.addNotes(`Film ma kilka kluczowych momentów. Zaczyna się ujęciem z góry: czarna kostka na trawniku wygląda jak czarny kwadrat, tylko w naturalnej scenerii. Akcja początkowa dzieje się w parku na Starym Mieście, wśród dawnej architektury i rzeźb. Wokół kostki toczy się życie: dzieci robią zdjęcia i wchodzą na nią, ktoś się przy niej zwierza, są sceny miłosne, załamania, chwile smutne i wesołe. Kostka uczy się z tego wszystkiego i rośnie, aż przerasta park. Potem zaczyna pochłaniać świat filmu, a w końcu samo medium: odbiera mu klatkaż, kolor, dźwięk, jakość i proporcje kadru. Na końcu zostaje czarny kwadrat na białym tle, odniesienie do Malewicza, a człowiek wędruje po jego czarnej powierzchni. Pierwsze i ostatnie ujęcie tworzą więc klamrę: od kostki na trawie do Czarnego kwadratu.`);

// 11 Dwie części
s = content("Część praktyczna", "Dwie części: realna i redukcyjna");
["E9C46A", "C98B5A", "8A8A8A", "4A4A4A", "1E1E1E", "111111"].forEach((c, i) => {
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6 + i * 1.5, y: 1.35, w: 1.3, h: 1.3, fill: { color: c }, line: { type: "none" }, objectName: oid("strip") });
});
s.addShape(pres.shapes.RECTANGLE, { x: 8.1, y: 1.35, w: 1.3, h: 1.3, fill: { color: C.background1 }, line: { color: C.text1, width: 1 }, objectName: oid("white") });
s.addShape(pres.shapes.RECTANGLE, { x: 8.45, y: 1.7, w: 0.6, h: 0.6, fill: { color: C.text1 }, line: { type: "none" }, objectName: oid("malevich") });
txt(s, "od realnego ujęcia  →  do zero-jedynkowości", { x: 0.6, y: 2.75, w: 8.8, h: 0.4, fontSize: 13, color: C.accent3 });
txt(s, "Obie części płynnie przechodzą jedna w drugą: pełen wachlarz redukcji, od realistycznego obrazu do czerni i bieli.", { x: 0.6, y: 3.3, w: 8.8, h: 0.8, fontSize: 16, bold: true });
s.addNotes(`Formalnie film dzieli się na dwie części, które mają płynnie przejść jedna w drugą: część realną i część redukcyjną. Chcę pokazać pełen wachlarz redukcji, od realistycznego ujęcia do całkowitej zero-jedynkowości, która na końcu objawia się jako czerń i biel. Ta zero-jedynkowość jest dla mnie też odniesieniem do sztucznej inteligencji i do świata cyfrowego, a czarny kwadrat Malewicza, który sam autor nazywał zerem formy, jest punktem, do którego cały film zmierza.`);

// 12 Technologia
pres.addSection({ title: "Technologia" });
s = content("Technologia", "Technologia: otwartość na eksperyment");
card(s, 0.6, 1.3, 4.2, 2.5, "Część realna — CGI", "Obraz bliski realizmowi, ale lekko przekoloryzowany i przerysowany. Wyzwanie: postacie ludzkie i dolina niesamowitości", C.text1);
card(s, 5.2, 1.3, 4.2, 2.5, "Część redukcyjna — plac zabaw", "Deformacja skanów 3D, skaner i ksero (prawdziwy błąd maszyny), pixel stretch, rysunek — miejsce na eksperyment", C.accent1);
txt(s, "Warunek: efekty muszą służyć narracji — każdy krok redukcji wynika z działania kostki.", { x: 0.6, y: 4.1, w: 8.8, h: 0.6, fontSize: 15, bold: true });
s.addNotes(`Na koniec technologia. Cały film będzie dla mnie dużym eksperymentem i wyzwaniem. Część realną robię w CGI i staram się zbliżyć do realistycznego obrazu, choć wiem, że jest to trudne, zwłaszcza że w kadrach pojawiają się postacie ludzkie. Łatwo wtedy wpaść w dolinę niesamowitości, czyli moment, w którym prawie ludzka postać zaczyna budzić niepokój. Dlatego szukam stylistyki bliskiej realizmowi, ale lekko przekoloryzowanej i przerysowanej. Część redukcyjna jest natomiast moim placem zabaw: chcę tam sprawdzać nowe technologie, na przykład deformację skanów 3D, prawdziwe błędy wywołane skanerem czy kserokopiarką, rozciąganie pikseli i zwykły rysunek. Jestem otwarty na eksperymenty, ale bardzo mi zależy, żeby film nadal trzymał się narracyjnie i nie zamienił się w pokaz efektów specjalnych. Dlatego każdy krok redukcji ma wynikać z działania kostki.`);

// 13 Koniec
s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Technologia" });
txt(s, "Dziękuję", { x: 0.6, y: 1.5, w: 5.8, h: 1.0, fontSize: 36, bold: true, color: C.background1 });
txt(s, "Pytania?", { x: 0.6, y: 2.6, w: 5.8, h: 0.7, fontSize: 22, bold: true, color: C.accent1 });
glitchSquare(s, 6.9, 1.4, 2.4, true);
s.addNotes(`Dziękuję za uwagę. Chętnie odpowiem na pytania.`);

pres.writeFile({ fileName: OUT }).then(async () => { await applyTheme(OUT, THEME); console.log("written", OUT); });
