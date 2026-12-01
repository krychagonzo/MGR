"""Eksport szkicu Markdown do .docx z prawdziwymi przypisami (do importu w Google Docs).
Użycie: python praca_naukowa/docx/zrob_docx.py praca_naukowa/szkice/rozdzial1_1_glitch.md
Bierze tekst między pierwszą linią '---' a sekcją '## Kontrola powielania' (bez notatek roboczych)."""
import sys, subprocess, pathlib, tempfile
from docx import Document
from docx.shared import Cm, Pt

src = pathlib.Path(sys.argv[1])
here = pathlib.Path(__file__).parent
lines = src.read_text(encoding="utf-8").splitlines()
title = lines[0].lstrip("# ").split(" — ")[0]
start = lines.index("---") + 1
end = next((i for i, l in enumerate(lines) if l.startswith("## Kontrola")), len(lines))
body = [l for l in lines[start:end] if l.strip() != "---"]
md = "# " + title + "\n\n" + "\n".join(body)

ref = here / "reference.docx"
if not ref.exists():
    subprocess.run(["pandoc", "-o", str(ref), "--print-default-data-file", "reference.docx"], check=True)
    d = Document(str(ref))
    for s in d.sections:
        s.top_margin = s.bottom_margin = s.right_margin = Cm(2.5)
        s.left_margin = Cm(3.0)  # 2,5 cm + 0,5 cm na oprawę
    for name in ("Normal", "Body Text", "First Paragraph"):
        try:
            st = d.styles[name]
            st.font.name = "Times New Roman"; st.font.size = Pt(12)
            st.paragraph_format.first_line_indent = Cm(1.25)
            st.paragraph_format.line_spacing = 1.5
        except KeyError:
            pass
    d.save(str(ref))

# Przypisy dolne: mniejsze niż tekst główny (10 pt, pojedyncza interlinia, bez wcięcia akapitowego)
d = Document(str(ref))
fn = d.styles["Footnote Text"]
fn.font.name = "Times New Roman"; fn.font.size = Pt(10)
fn.paragraph_format.line_spacing = 1.0
fn.paragraph_format.first_line_indent = Cm(0)
fn.paragraph_format.space_before = Pt(0)
fn.paragraph_format.space_after = Pt(2)
d.save(str(ref))

out = here / (src.stem + ".docx")
with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8") as t:
    t.write(md)
subprocess.run(["pandoc", t.name, "-f", "markdown", "-o", str(out), f"--reference-doc={ref}"], check=True)
print(out)
