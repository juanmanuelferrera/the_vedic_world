#!/usr/bin/env python3
"""The Vedic World — encyclopedia PDF (XeLaTeX) + EPUB builder.

Needs: pandoc, xelatex (TeX Live), rsvg-convert, pdftoppm, pdfinfo; Python: pyyaml, pillow.
Fonts come from assets/fonts/ (EB Garamond, Noto Serif Devanagari), so the book is the same on a Mac and in CI.
Exits 1 if the PDF or EPUB fails, or if a file is too big for Cloudflare Pages (25 MiB).
Usage: python3 scripts/build_book.py [--no-pdf] [--no-epub] [--install]
Output goes to build/book/; --install copies the PDF and EPUB into public/downloads/
and writes public/downloads/book.json (pages, sizes, entries) for the download page.
"""

import re, subprocess, sys, shutil, yaml
from pathlib import Path
from PIL import Image

REPO    = Path(__file__).resolve().parent.parent
CONTENT = REPO / "src/content"
PUBLIC  = REPO / "public"
OUT     = REPO / "build" / "book"
IMG     = OUT / "img900"
FIG     = OUT / "fig"
for d in (OUT, IMG, FIG):
    d.mkdir(parents=True, exist_ok=True)

TW = 140.0          # text width, mm
PAPER_W, PAPER_H = 170.0, 240.0

SECTIONS = [
    dict(dir="disciplines", num="I",   title="Disciplines of Knowledge", label="Discipline",
         image="astronomy.jpg",
         intro="The sciences, arts and philosophies developed within the Vedic tradition — "
               "from grammar and geometry to medicine, music and the analysis of consciousness."),
    dict(dir="places",      num="II",  title="Sacred Geography",         label="Place",
         image="varanasi.jpg",
         intro="Cities, temples and landscapes that have served as centres of Vedic learning "
               "and memory for millennia, read through their texts and their archaeology."),
    dict(dir="people",      num="III", title="Scholars and Teachers",    label="Person",
         image="nalanda.jpg",
         intro="The mathematicians, grammarians, physicians, poets and philosophers who shaped "
               "the tradition — and those who carried it across the world."),
    dict(dir="dialogues",   num="IV",  title="Dialogues with the West",  label="Dialogue",
         image="oxford-muller.jpg",
         intro="Points of convergence and divergence between Vedic thought and the philosophers, "
               "scientists and writers of the Western tradition."),
]

# ── helpers ────────────────────────────────────────────────────────────────

def parse_md(path):
    text = path.read_text(encoding="utf-8")
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", text, re.S)
    if not m:
        return {}, text
    return yaml.safe_load(m.group(1)) or {}, m.group(2).strip()


def tex(s):
    if s is None:
        return ""
    s = str(s)
    out = []
    for ch in s:
        out.append({
            "\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$", "#": r"\#",
            "_": r"\_", "{": r"\{", "}": r"\}", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
        }.get(ch, ch))
    return "".join(out)


def md_inline_to_tex(s):
    """Convert a short inline markdown string (with *italics*) to LaTeX."""
    if not s:
        return ""
    r = subprocess.run(["pandoc", "-f", "markdown-fancy_lists", "-t", "latex", "--wrap=none"],
                       input=str(s), capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else tex(s)


def pandoc_latex(md):
    r = subprocess.run(
        ["pandoc", "-f", "markdown-auto_identifiers+autolink_bare_uris", "-t", "latex", "--wrap=none"],
        input=md, capture_output=True, text=True)
    if r.returncode != 0:
        sys.stderr.write(r.stderr)
    return r.stdout


def replace_cmd(latex, cmd, new):
    """Replace \\cmd{...} (balanced braces) with \\new{...}."""
    needle = "\\" + cmd + "{"
    out, i = [], 0
    while True:
        j = latex.find(needle, i)
        if j < 0:
            out.append(latex[i:])
            return "".join(out)
        out.append(latex[i:j])
        k, depth = j + len(needle), 1
        while depth and k < len(latex):
            if latex[k] == "{":
                depth += 1
            elif latex[k] == "}":
                depth -= 1
            k += 1
        out.append("\\" + new + "{" + latex[j + len(needle):k - 1] + "}")
        i = k


IMG_CACHE = {}

def prep_image(rel):
    """Resize a site image into the build dir; return (path, w, h)."""
    if not rel:
        return None
    src = PUBLIC / rel.lstrip("/")
    if not src.exists():
        return None
    if src in IMG_CACHE:
        return IMG_CACHE[src]
    dst = IMG / src.name.replace(".png", ".jpg")
    if not dst.exists():
        im = Image.open(src).convert("RGB")
        im.thumbnail((900, 900), Image.LANCZOS)
        im.save(dst, "JPEG", quality=72, optimize=True, progressive=True)
    w, h = Image.open(dst).size
    IMG_CACHE[src] = (dst, w, h)
    return IMG_CACHE[src]


def vpos(position):
    """CSS object-position vertical component → 0..1."""
    if not position:
        return 0.5
    parts = str(position).split()
    v = parts[1] if len(parts) > 1 else parts[0]
    if v == "top":
        return 0.0
    if v == "bottom":
        return 1.0
    if v.endswith("%"):
        return float(v[:-1]) / 100
    return 0.5


def clip_image_tex(path, w, h, width_mm, max_h_mm, pos):
    nat = width_mm * h / w
    H = min(nat, max_h_mm)
    off = pos * (nat - H)
    return (
        "\\begin{tikzpicture}\n"
        f"\\clip (0,0) rectangle ({width_mm:.2f}mm,{H:.2f}mm);\n"
        f"\\node[anchor=north west,inner sep=0] at (0,{H + off:.2f}mm)"
        f" {{\\includegraphics[width={width_mm:.2f}mm]{{{path}}}}};\n"
        "\\end{tikzpicture}"
    ), H


# ── body preparation ───────────────────────────────────────────────────────

SVG_BLOCK = re.compile(
    r"(?:<(figure|div)\b[^>]*>\s*)?(<svg\b.*?</svg>)\s*(?:<figcaption[^>]*>(.*?)</figcaption>\s*)?(?:</\1>)?",
    re.S | re.I)
AUDIO_BLOCK = re.compile(r"<figure class=\"audio-figure\">.*?</figure>", re.S | re.I)
DETAILS = re.compile(r"<details\b[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>", re.S | re.I)


def prepare_body(body, slug):
    """Return (subtitle, body_md, figures, details)."""
    subtitle = None
    m = re.match(r"^#\s+(.+?)\s*$", body, re.M)
    if m and body[:m.start()].strip() == "":
        h1 = m.group(1).strip()
        body = body[m.end():].lstrip()
        if " — " in h1:
            subtitle = h1.split(" — ", 1)[1].strip()
        else:
            subtitle = None

    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"\]\(/", "](https://vedicworld.vedabase.cc/", body)

    def audio(mm):
        cap = re.search(r"<figcaption>(.*?)</figcaption>", mm.group(0), re.S)
        c = cap.group(1).strip() if cap else "Audio recording"
        return f"\n*Audio: {c}. The recording can be heard at vedicworld.vedabase.cc.*\n"
    body = AUDIO_BLOCK.sub(audio, body)

    figures = []
    def svg(mm):
        svgsrc = mm.group(2)
        cap = (mm.group(3) or "").strip()
        if not cap:
            outer = mm.group(0)
            a = re.search(r'aria-label="([^"]+)"', outer)
            cap = a.group(1) if a else ""
        n = len(figures)
        svgpath = FIG / f"{slug}-{n}.svg"
        if "xmlns=" not in svgsrc[:300]:
            svgsrc = svgsrc.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"', 1)
        svgpath.write_text(svgsrc, encoding="utf-8")
        pdfpath = svgpath.with_suffix(".pdf")
        pngpath = svgpath.with_suffix(".png")
        subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(pdfpath), str(svgpath)], check=False)
        subprocess.run(["rsvg-convert", "-f", "png", "-w", "1200", "-o", str(pngpath), str(svgpath)], check=False)
        figures.append(dict(pdf=pdfpath, png=pngpath, caption=cap))
        return f"\n\nFIGUREMARK{n}END\n\n"
    body = SVG_BLOCK.sub(svg, body)
    body = re.sub(r"</?(figure|div)\b[^>]*>", "", body, flags=re.I)

    # teaser lines that point to the (web) disclosure block
    body = re.sub(r"\b(is|are) here\.[ \t]*$", r"\1 quoted below.", body, flags=re.M)

    details = []
    def det(mm):
        details.append((mm.group(1).strip(), mm.group(2).strip()))
        return f"\n\nDETAILSMARK{len(details)-1}END\n\n"
    body = DETAILS.sub(det, body)
    return subtitle, body, figures, details


def postprocess(latex):
    latex = replace_cmd(latex, "section", "entrysection")
    latex = replace_cmd(latex, "subsection", "entrysection")
    latex = replace_cmd(latex, "subsubsection", "entrysubsection")
    latex = replace_cmd(latex, "paragraph", "entrysubsection")

    # tables: longtable → tabular scaled to the column
    def table(mm):
        t = mm.group(0)
        t = t.replace("\\begin{longtable}[]", "\\begin{tabular}")
        t = re.sub(r"\\endfirsthead.*?\\endhead", "", t, flags=re.S)
        t = t.replace("\\endhead", "")
        t = re.sub(r"\\bottomrule\\noalign\{\}\s*\\endlastfoot", "", t)
        t = t.replace("\\endlastfoot", "")
        t = t.replace("\\end{longtable}", "\\bottomrule\n\\end{tabular}")
        return ("\\par\\smallskip{\\centering\\footnotesize\\addfontfeatures{Numbers=Lining}"
                "\\adjustbox{max width=\\linewidth}{" + t + "}\\par}\\smallskip\n")
    latex = re.sub(r"\\begin\{longtable\}.*?\\end\{longtable\}", table, latex, flags=re.S)

    # quote attributions
    latex = re.sub(r"^—\s*(.+?)\s*$", r"\\attrib{\1}", latex, flags=re.M)
    latex = re.sub(r"^-{3}\s*(.+?)\s*$", r"\\attrib{\1}", latex, flags=re.M)

    # Devanagari runs
    latex = re.sub(r"([\u0900-\u097F](?:[\u0900-\u097F\s]*[\u0900-\u097F])?)",
                   r"{\\devafont \1}", latex)
    return latex


def add_lettrine(latex):
    lines = latex.split("\n")
    for i, ln in enumerate(lines):
        if len(ln) < 120 or ln.startswith("\\") or ln.startswith("{"):
            continue
        m = re.match(r"^([A-Z])([^\W\d_]*)(.*)$", ln)
        if not m:
            return latex
        first, rest, tail = m.groups()
        lines[i] = f"\\lettrine{{{first}}}{{{rest}}}{tail}"
        return "\n".join(lines)
    return latex


def details_latex(summary, inner):
    title = None
    m = re.match(r"^###\s+(.+?)\s*$", inner, re.M)
    if m and inner[:m.start()].strip() == "":
        title = m.group(1).strip()
        inner = inner[m.end():].strip()
    if not title:
        title = "In the Texts" if summary.lower().startswith("go deeper") else summary
    body = postprocess(pandoc_latex(inner))
    return (f"\n\\end{{multicols}}\n\\textspanel{{{md_inline_to_tex(title)}}}\n"
            f"\\begin{{multicols}}{{2}}\\small\n{body.strip()}\n\\end{{multicols}}\n\\textspanelend\n\\begin{{multicols}}{{2}}\n")


def figure_latex(fig):
    cap = f"\\figcaption{{{tex(fig['caption'])}}}" if fig["caption"] else ""
    return (f"\n\\par\\medskip{{\\centering\\includegraphics[width=\\linewidth]{{{fig['pdf']}}}\\par}}"
            f"{cap}\\medskip\n")


# ── entry rendering ────────────────────────────────────────────────────────

def label_for(sec, fm):
    parts = [sec["label"]]
    t = fm.get("type") or fm.get("tradition")
    if t:
        parts.append(str(t).replace("-", " "))
    return " · ".join(parts)


def meta_for(fm):
    bits = []
    name, tr = fm.get("name", ""), fm.get("transliteration")
    if tr and tr != name:
        bits.append(f"\\textit{{{tex(tr)}}}")
    d = fm.get("dates") or fm.get("era")
    if d:
        bits.append(tex(d))
    aka = fm.get("also_known_as")
    if aka:
        bits.append("also " + ", ".join(f"\\textit{{{tex(a)}}}" for a in aka))
    return " \\textperiodcentered\\ ".join(bits)


def entry_latex(sec, fm, body, slug):
    name = fm.get("name", slug)
    subtitle, body_md, figures, details = prepare_body(body, slug)

    latex = pandoc_latex(body_md)
    latex = postprocess(latex)
    latex = add_lettrine(latex)
    for i, (summ, inner) in enumerate(details):
        latex = latex.replace(f"DETAILSMARK{i}END", details_latex(summ, inner))
    for i, fig in enumerate(figures):
        latex = latex.replace(f"FIGUREMARK{i}END", figure_latex(fig))

    head = []
    label = f"\\entrylabel{{{tex(label_for(sec, fm))}}}"
    title = f"\\entrytitle{{{tex(name)}}}"
    sub = f"\\entrysubtitle{{{md_inline_to_tex(subtitle)}}}" if subtitle else ""
    meta = meta_for(fm)
    meta = f"\\entrymeta{{{meta}}}" if meta else ""
    tagline = fm.get("tagline")
    tag = f"\\entrytagline{{{md_inline_to_tex(tagline)}}}" if tagline else "\\entryrule"
    question = fm.get("central_question")
    q = (f"\\entryquestion{{{md_inline_to_tex(question)}}}{{{md_inline_to_tex(fm.get('vedic_concept',''))}}}"
         if question else "")
    caption = fm.get("image_caption")
    cap = f"\\entrycaption{{{md_inline_to_tex(caption)}}}" if caption else ""

    img = prep_image(fm.get("image"))
    head.append("\\entrysep")
    if img and img[1] / img[2] >= 1.2:
        nat = TW * img[2] / img[1]
        head.append(f"\\fitbanner{{{nat:.2f}}}{{{0.40 * TW:.2f}}}")
        head.append(f"\\entrystart{{{tex(name)}}}")
        head += [label, title, sub, meta]
        head.append(f"\\banner{{{img[0]}}}{{{nat:.2f}}}{{{vpos(fm.get('image_position')):.2f}}}{{{cap}}}")
    else:
        head.append("\\needspace{48mm}")
        head.append(f"\\entrystart{{{tex(name)}}}")
        head += [label, title, sub, meta]
    if img and img[1] / img[2] >= 1.2:
        pass
    elif img:
        CW = (TW - 6) / 2
        pic, H = clip_image_tex(img[0], img[1], img[2], CW, 1.15 * CW, vpos(fm.get("image_position")))
        latex = f"\\entryportrait{{{pic}}}{{{cap}}}\n" + latex
    head += [tag, q]

    head = "\n".join(x for x in head if x)
    out = f"{head}\n\\begin{{multicols}}{{2}}\n{latex.strip()}\n\\end{{multicols}}\n\\entryend\n"
    out = re.sub(r"\\begin\{multicols\}\{2\}\s*\\end\{multicols\}\n?", "", out)
    return re.sub(r"\\textspanelend\s*(\\textspanel\{)", r"\\vspace{6pt}\1", out)


def part_latex(sec):
    img = prep_image("/images/topics/" + sec["image"])
    path, w, h = img
    box_h = 128.0
    if w / h > PAPER_W / box_h:
        g = f"height={box_h}mm"
    else:
        g = f"width={PAPER_W}mm"
    return f"""
\\partpage{{{sec['num']}}}{{{tex(sec['title'])}}}{{{tex(sec['intro'])}}}{{{path}}}{{{g}}}{{{box_h}mm}}
"""


# ── document ───────────────────────────────────────────────────────────────

def collect():
    out = []
    for sec in SECTIONS:
        entries = []
        for f in sorted((CONTENT / sec["dir"]).glob("*.md")):
            fm, body = parse_md(f)
            if fm.get("draft"):
                continue
            entries.append((fm, body, f.stem))
        entries.sort(key=lambda e: str(e[0].get("name", e[2])).lower()
                     .translate(str.maketrans("āīūṛṝḷśṣṭḍṇṅñṃḥĀĪŪṚŚṢṬḌṆ", "aiurrlsstdnnnmhAIURSSTDN")))
        out.append((sec, entries))
    return out


def build_tex(data):
    parts = [PREAMBLE]
    for sec, entries in data:
        parts.append(part_latex(sec))
        for fm, body, slug in entries:
            parts.append(entry_latex(sec, fm, body, slug))
    parts.append(ABOUT_AUTHOR)
    parts.append(BACKCOVER)
    parts.append("\\end{document}\n")
    return "\n".join(parts)


PREAMBLE = r"""
\documentclass[fontsize=10.5pt,twoside,openany,headings=normal]{scrbook}

\usepackage[paperwidth=170mm,paperheight=240mm,
  textwidth=140mm,inner=16mm,top=21mm,bottom=24mm,
  headheight=14pt,headsep=5mm,footskip=11mm]{geometry}

%% Fonts ---------------------------------------------------------------------
\usepackage{fontspec}
\setmainfont{EBGaramond}[
  Path=FONTDIR/, Extension=.otf, UprightFont=*-Regular, ItalicFont=*-Italic,
  BoldFont=*-SemiBold, BoldItalicFont=*-SemiBoldItalic,
  Numbers=OldStyle]
\newfontfamily\displayfont{EBGaramond}[
  Path=FONTDIR/, Extension=.otf, UprightFont=*-Medium, ItalicFont=*-MediumItalic,
  BoldFont=*-SemiBold, Numbers=Lining]
\newfontfamily\devafont{NotoSerifDevanagari}[Path=FONTDIR/, Extension=.ttf, UprightFont=*-Regular, BoldFont=*-Bold, Script=Devanagari, Scale=0.9]
\newcommand{\tracked}[1]{{\addfontfeatures{LetterSpace=12}#1}}
\usepackage{newunicodechar}
\newunicodechar{ℵ}{\ensuremath{\aleph}}
\newunicodechar{─}{—}
\linespread{1.06}
\usepackage[protrusion=true]{microtype}

%% Colour --------------------------------------------------------------------
\usepackage{xcolor}
\definecolor{vedic}{HTML}{6E2C10}
\definecolor{gold}{HTML}{A8823A}
\definecolor{goldlight}{HTML}{D9C08A}
\definecolor{paper}{HTML}{F6EFE2}
\definecolor{muted}{HTML}{5E5650}
\definecolor{coverbg}{HTML}{22140E}
\definecolor{coverbg2}{HTML}{3D2418}
\definecolor{cream}{HTML}{EFE4CF}

%% Graphics, boxes, tables --------------------------------------------------
\usepackage{graphicx,tikz,adjustbox}
\usetikzlibrary{calc}
\usepackage{calc,array,booktabs,longtable}
\usepackage[most]{tcolorbox}
\newtcolorbox{textsbox}[1]{
  enhanced, breakable, colback=paper, frame hidden, sharp corners,
  borderline west={1.6pt}{0pt}{gold},
  left=7pt, right=6pt, top=5pt, bottom=5pt, before skip=8pt, after skip=8pt,
  fontupper=\small,
  title={\scshape\addfontfeatures{LetterSpace=6}\MakeLowercase{#1}},
  coltitle=vedic, colbacktitle=paper, attach title to upper={\par\smallskip},
}
\usepackage{multicol}
\setlength{\columnsep}{6mm}
\setlength{\columnseprule}{0.3pt}
\renewcommand{\columnseprulecolor}{\color{goldlight}}
\setlength{\multicolsep}{4pt plus 2pt}
\usepackage{needspace}
\usepackage{lettrine}
\renewcommand{\LettrineFontHook}{\displayfont\color{vedic}}
\renewcommand{\LettrineTextFont}{\scshape}
\setcounter{DefaultLines}{3}
\setlength{\DefaultFindent}{2pt}
\setlength{\DefaultNindent}{0pt}

%% Lists, quotes -------------------------------------------------------------
\usepackage{enumitem}
\setlist{nosep,topsep=3pt}
\setlist[itemize]{label={\color{gold}\small\textbullet},leftmargin=1.1em}
\setlist[enumerate]{leftmargin=1.4em}
\providecommand{\tightlist}{\setlength{\itemsep}{0pt}\setlength{\parskip}{0pt}}
\renewenvironment{quote}
  {\list{}{\leftmargin=0.9em\rightmargin=0.3em\topsep=4pt}\item\relax\itshape}
  {\endlist}
\newcommand{\attrib}[1]{\par{\raggedleft\footnotesize\color{muted}\upshape — #1\par}\smallskip}

%% Entry layout --------------------------------------------------------------
\newcommand{\entrystart}[1]{\par\phantomsection\addcontentsline{toc}{section}{#1}\markboth{#1}{#1}}
\newcommand{\entrylabel}[1]{\par\noindent{\footnotesize\color{gold}\scshape\tracked{\MakeLowercase{#1}}}\par\vspace{1pt}}
\newcommand{\entrytitle}[1]{\noindent{\displayfont\fontsize{24}{27}\selectfont\color{vedic}#1}\par}
\newcommand{\entrysubtitle}[1]{\vspace{1pt}\noindent{\large\itshape #1}\par}
\newcommand{\entrymeta}[1]{\vspace{2pt}{\raggedright\noindent\small\color{muted}#1\par}}
\newcommand{\entrycaption}[1]{\par\vspace{2pt}{\raggedleft\scriptsize\itshape\color{muted}#1\par}}
\newcommand{\entryrule}{\par\vspace{4pt}\noindent{\color{gold}\rule{\linewidth}{0.6pt}}\par\vspace{6pt}}
\newcommand{\entrytagline}[1]{\par\vspace{5pt}\noindent{\color{gold}\rule{\linewidth}{0.6pt}}\par\vspace{3pt}
  \noindent{\itshape\color{vedic!85!black}#1}\par\vspace{3pt}
  \noindent{\color{gold}\rule{\linewidth}{0.3pt}}\par\vspace{6pt}}
\newcommand{\entryquestion}[2]{\noindent{\small{\scshape\color{gold}question}\enspace\itshape #1}\par
  \ifx\relax#2\relax\else\noindent{\small{\scshape\color{gold}vedic parallel}\enspace\itshape #2}\par\fi\vspace{6pt}}
\newcommand{\entrysection}[1]{\par\addvspace{7pt}%
  {\raggedright\hyphenpenalty=10000\noindent\color{vedic}\scshape\addfontfeatures{LetterSpace=5}\MakeLowercase{#1}\par}\nobreak\vspace{2pt}\nobreak}
\newcommand{\entrysubsection}[1]{\par\addvspace{4pt}\noindent{\bfseries\itshape #1}\par\nobreak}
\newcommand{\figcaption}[1]{\par\vspace{2pt}{\centering\scriptsize\itshape\color{muted}#1\par}}
\newcommand{\textspanel}[1]{\par\needspace{30mm}\vspace{4pt}\noindent{\color{gold}\rule{\linewidth}{0.6pt}}\par\vspace{3pt}%
  {\centering\footnotesize\color{vedic}\scshape\tracked{\MakeLowercase{#1}}\par}\vspace{1pt}}
\newcommand{\textspanelend}{\par\nopagebreak[4]\vspace{1pt}\nopagebreak[4]\noindent{\color{gold}\rule{\linewidth}{0.3pt}}\par}
\newcommand{\entryend}{\par\vspace{6pt}}
\newcommand{\entrysep}{\par\ifdim\pagetotal>20pt\vspace{2pt}{\centering\color{gold}%
  \rule[0.55ex]{2.2em}{0.4pt}\enspace\raisebox{0.1ex}{\scriptsize$\blacklozenge$}\enspace\rule[0.55ex]{2.2em}{0.4pt}\par}\vspace{12pt}\fi}
\usepackage{amssymb}
\setlength{\parindent}{1em}
\setlength{\parskip}{0pt}
\raggedbottom
\clubpenalty=10000
\widowpenalty=10000
\brokenpenalty=5000
\renewcommand{\topfraction}{0.9}
\renewcommand{\textfraction}{0.07}
\setlength{\textfloatsep}{8pt plus 2pt minus 2pt}
\setlength{\intextsep}{6pt plus 2pt minus 2pt}
\usepackage{flafter}
\newlength{\bannerH}\newlength{\bannerY}\newif\ifbannerinline
\newcommand{\fitbanner}[2]{\par\needspace{48mm}%
  \bannerH=\pagegoal \advance\bannerH by -\pagetotal \advance\bannerH by -62mm
  \ifdim\bannerH>#2mm \bannerH=#2mm\fi
  \ifdim\bannerH>#1mm \bannerH=#1mm\fi
  \ifdim\bannerH<32mm \bannerinlinefalse \bannerH=#2mm \ifdim\bannerH>#1mm \bannerH=#1mm\fi
  \else \bannerinlinetrue\fi}
\newcommand{\bannerpic}[3]{%
  \bannerY=#2mm \advance\bannerY by -\bannerH \bannerY=#3\bannerY \advance\bannerY by \bannerH
  \noindent\begin{tikzpicture}
    \clip (0,0) rectangle (\linewidth,\bannerH);
    \node[anchor=north west,inner sep=0] at (0,\bannerY) {\includegraphics[width=\linewidth]{#1}};
  \end{tikzpicture}}
\newcommand{\banner}[4]{%
  \ifbannerinline \par\vspace{3mm}\bannerpic{#1}{#2}{#3}\par #4%
  \else \begin{figure}[t]\bannerpic{#1}{#2}{#3}\par #4\end{figure}\fi}
\newcommand{\entryportrait}[2]{\par\noindent #1\par #2\par\vspace{6pt}}

%% Part pages ----------------------------------------------------------------
\newcommand{\partpage}[6]{%
  \cleardoubleemptypage\thispagestyle{empty}\markboth{}{}%
  \phantomsection\addcontentsline{toc}{part}{\texorpdfstring{\protect\makebox[2.2em][l]{#1}}{#1 · }#2}%
  \begin{tikzpicture}[remember picture,overlay]
    \begin{scope}
      \clip (current page.north west) rectangle ([yshift=-#6]current page.north east);
      \node[inner sep=0] at ([yshift=-0.5*#6]current page.north) {\includegraphics[#5]{#4}};
    \end{scope}
    \fill[gold] ([yshift=-#6]current page.north west) rectangle ([yshift=-#6-1.2mm]current page.north east);
  \end{tikzpicture}%
  \vspace*{112mm}%
  \begin{center}
    {\small\color{gold}\scshape\tracked{part #1}}\par\vspace{5mm}
    {\displayfont\fontsize{30}{34}\selectfont\color{vedic}#2}\par\vspace{5mm}
    {\color{gold}\rule[0.55ex]{3em}{0.4pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{3em}{0.4pt}}\par\vspace{5mm}
    \begin{minipage}{100mm}\centering\itshape\color{muted}#3\end{minipage}
  \end{center}
  \clearpage}

%% Running heads -------------------------------------------------------------
\usepackage[headsepline=0.4pt]{scrlayer-scrpage}
\manualmark
\clearpairofpagestyles
\setkomafont{pageheadfoot}{\normalfont\footnotesize}
\setkomafont{pagenumber}{\normalfont\footnotesize}
\setkomafont{headsepline}{\color{goldlight}}
\lehead{\scshape\color{vedic}\tracked{\MakeLowercase{\rightmark}}}
\rohead{\scshape\color{vedic}\tracked{\MakeLowercase{\leftmark}}}
\rehead{\itshape\color{muted}The Vedic World}
\lohead{\itshape\color{muted}The Vedic World}
\cfoot*{\color{muted}\thepage}
\pagestyle{scrheadings}

%% TOC ----------------------------------------------------------------------
\RedeclareSectionCommand[tocindent=0pt,tocnumwidth=0pt,tocentryformat=\small,
  tocpagenumberformat=\small\color{muted}]{section}
\RedeclareSectionCommand[tocentryformat=\displayfont\color{vedic},tocbeforeskip=10pt]{part}
\usepackage{xurl}
\usepackage[unicode,hidelinks,bookmarksopen,bookmarksopenlevel=0,
  pdftitle={The Vedic World — An Encyclopaedia of Vedic Civilisation},
  pdfauthor={Jagannatha Mishra Dasa},
  pdfsubject={Vedic civilisation as a system of knowledge}]{hyperref}

\begin{document}

%% ── Cover ─────────────────────────────────────────────────────────────────
\thispagestyle{empty}
\begin{tikzpicture}[remember picture,overlay]
  \coordinate (T) at (current page.north);
  \coordinate (C) at ([yshift=-138mm]current page.north);
  \shade[inner color=coverbg2,outer color=coverbg]
    (current page.south west) rectangle (current page.north east);
  % double frame with small lozenges at the inner corners
  \draw[gold,line width=0.9pt]
    ([shift={(8mm,8mm)}]current page.south west) rectangle ([shift={(-8mm,-8mm)}]current page.north east);
  \draw[gold,line width=0.3pt]
    ([shift={(10.5mm,10.5mm)}]current page.south west) rectangle ([shift={(-10.5mm,-10.5mm)}]current page.north east);
  \foreach \anc/\dx/\dy in {south west/10.5/10.5,south east/-10.5/10.5,north west/10.5/-10.5,north east/-10.5/-10.5}{
    \fill[gold] ([shift={(\dx mm,\dy mm)}]current page.\anc) +(0,1.6mm) -- +(1.6mm,0) -- +(0,-1.6mm) -- +(-1.6mm,0) -- cycle;
  }
  % title block, sized to stay legible as an e-book thumbnail
  \node[text=goldlight] at ([yshift=-31mm]T)
    {\displayfont\fontsize{17}{17}\selectfont\addfontfeatures{LetterSpace=40}THE};
  \node[text=goldlight] at ([yshift=-44mm]T)
    {\displayfont\fontsize{47}{49}\selectfont\addfontfeatures{LetterSpace=8}VEDIC WORLD};
  \node[text=gold] at ([yshift=-58mm]T)
    {\rule[0.55ex]{24mm}{0.5pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{24mm}{0.5pt}};
  \node[text=cream] at ([yshift=-67.5mm]T)
    {\fontsize{16}{19}\selectfont\itshape An Encyclopaedia of Vedic Civilisation};
  \node[text=goldlight] at ([yshift=-76mm]T)
    {\fontsize{8.5}{9}\selectfont\addfontfeatures{LetterSpace=22}FIVE THOUSAND YEARS TO NOW};
  % the Koṇārk wheel as photographed, cut to its own rim
  \begin{scope}
    \clip (C) circle (44mm);
    \node[inner sep=0] at (C) {\includegraphics[width=88mm]{COVERIMG}};
  \end{scope}
  % author and publisher
  \node[text=cream] at ([yshift=-203mm]T)
    {\displayfont\fontsize{14}{14}\selectfont\addfontfeatures{LetterSpace=22}JAGANNATHA MISHRA DASA};
  \node[inner sep=0] at ([yshift=-220mm]T) {\includegraphics[width=30mm]{LODLIGHT}};
\end{tikzpicture}
\clearpage

%% ── Inside cover ──────────────────────────────────────────────────────────
\thispagestyle{empty}\null\clearpage

%% ── Title page ────────────────────────────────────────────────────────────
\thispagestyle{empty}
\begin{center}
\vspace*{38mm}
{\displayfont\fontsize{12}{12}\selectfont\color{gold}\addfontfeatures{LetterSpace=40}THE}\par\vspace{4mm}
{\displayfont\fontsize{34}{38}\selectfont\color{vedic}\addfontfeatures{LetterSpace=12}VEDIC WORLD}\par\vspace{6mm}
{\color{gold}\rule[0.55ex]{3em}{0.4pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{3em}{0.4pt}}\par\vspace{6mm}
{\Large\itshape An Encyclopaedia of Vedic Civilisation}\par\vspace{3mm}
{\normalsize\scshape\tracked{five thousand years to now}}\par
\vspace{22mm}
{\large\addfontfeatures{LetterSpace=14}JAGANNATHA MISHRA DASA}\par
\vfill
{\small\color{muted}Disciplines \,·\, Sacred Geography \,·\, Scholars \,·\, Dialogues}\par\vspace{9mm}
\includegraphics[width=34mm]{LODDARK}\par\vspace{10mm}
\end{center}
\clearpage

%% ── Colophon ──────────────────────────────────────────────────────────────
\thispagestyle{empty}
\vspace*{\fill}
{\footnotesize\color{muted}\setlength{\parindent}{0pt}\setlength{\parskip}{4pt}
\textit{The Vedic World} presents the Vedic tradition as a holistic system of knowledge:
cosmology, mathematics, medicine, grammar, music, architecture, moral philosophy, the epics,
and the long transmission of these ideas to the West.

This edition collects the articles published at \textit{vedicworld.vedabase.cc} as of BUILDDATE.
Primary texts are quoted verbatim with their references.

Cover: stone wheel of the Sun Temple, Koṇārk, Odisha, 13th century CE.
Photograph by Subhrajyoti07, Wikimedia Commons, CC BY-SA 4.0.
Article images are reproduced from Wikimedia Commons and other public sources as credited on the website.

Typeset in EB Garamond with XeLaTeX.

\medskip
© BUILDYEAR Jagannatha Mishra Dasa. All rights reserved.

Published by Light of Dharma Publishing \,·\, www.lightofdharma.com\par}
\clearpage

%% ── Contents ──────────────────────────────────────────────────────────────
\thispagestyle{empty}
\begin{center}
{\small\color{gold}\scshape\tracked{the vedic world}}\par\vspace{3mm}
{\displayfont\fontsize{26}{30}\selectfont\color{vedic}Contents}\par\vspace{3mm}
{\color{gold}\rule[0.55ex]{3em}{0.4pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{3em}{0.4pt}}
\end{center}
\vspace{4mm}
\begin{multicols}{2}
\makeatletter\@starttoc{toc}\makeatother
\end{multicols}
"""


# ── Author, publisher, back cover ──────────────────────────────────────────

AUTHOR_BIO = ("Jagannatha Mishra Dasa has studied the Sanskrit texts and the branches of "
              "Vedic knowledge intensively since 1981, in centres of learning around the world. "
              "His main work has been to deepen and convey the Dharma-śāstras and the many "
              "disciplines of Vedic wisdom, and to apply them for practical purposes in the "
              "modern world. The Vedic World grew out of that work.")

ABOUT_AUTHOR = r"""
%% ── About the author ──────────────────────────────────────────────────────
\clearpage\thispagestyle{empty}\markboth{}{}
\vspace*{24mm}
\begin{center}
{\small\color{gold}\scshape\tracked{the vedic world}}\par\vspace{3mm}
{\displayfont\fontsize{24}{28}\selectfont\color{vedic}About the Author}\par\vspace{3mm}
{\color{gold}\rule[0.55ex]{3em}{0.4pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{3em}{0.4pt}}\par\vspace{12mm}
\begin{tikzpicture}
  \clip (0,0) rectangle (50mm,50mm);
  \node[anchor=south west,inner sep=0] at (0,0) {\includegraphics[width=50mm]{AUTHORIMG}};
\end{tikzpicture}\par\vspace{10mm}
\begin{minipage}{112mm}\setlength{\parindent}{0pt}\fontsize{11.5}{16}\selectfont
AUTHORBIO\end{minipage}\par
\vfill
\includegraphics[width=42mm]{LODDARK}\par\vspace{3mm}
{\footnotesize\color{muted}www.lightofdharma.com}\par\vspace{8mm}
\end{center}
"""

def make_logo():
    shutil.copy(REPO / "assets" / "book" / "lod-logo-dark.png", OUT / "lodlogo.png")
    return "lodlogo.png"


def epub_front_md():
    import datetime
    year = datetime.date.today().year
    return (
        "\n# The Vedic World {.unnumbered .unlisted}\n\n"
        "::: {.credits}\n*An Encyclopaedia of Vedic Civilisation*\n\n"
        "**Jagannatha Mishra Dasa**\n:::\n\n"
        "![](lodlogo.png){.publogo width=45%}\n\n"
        f"::: {{.colophon}}\n© {year} Jagannatha Mishra Dasa. All rights reserved.\n\n"
        "Published by Light of Dharma Publishing · www.lightofdharma.com\n\n"
        "Cover: stone wheel of the Sun Temple, Koṇārk, Odisha, 13th century CE. "
        "Photograph by Subhrajyoti07, Wikimedia Commons, CC BY-SA 4.0.\n:::\n")


def epub_about_md():
    return ("\n# About the Author {.unnumbered}\n\n![](author.jpg){.authorpic width=55%}\n\n"
            + AUTHOR_BIO.replace("The Vedic World", "*The Vedic World*")
            + "\n\n![](lodlogo.png){.publogo width=40%}\n\n"
            "::: {.colophon}\nwww.lightofdharma.com\n:::\n")


# ── EPUB ───────────────────────────────────────────────────────────────────

BACKCOVER = r"""
%% ── Back cover ────────────────────────────────────────────────────────────
\cleardoubleevenemptypage
\thispagestyle{empty}
\begin{tikzpicture}[remember picture,overlay]
  \coordinate (T) at (current page.north);
  \shade[inner color=coverbg2,outer color=coverbg] (current page.south west) rectangle (current page.north east);
  \draw[gold,line width=0.9pt]
    ([shift={(8mm,8mm)}]current page.south west) rectangle ([shift={(-8mm,-8mm)}]current page.north east);
  \draw[gold,line width=0.3pt]
    ([shift={(10.5mm,10.5mm)}]current page.south west) rectangle ([shift={(-10.5mm,-10.5mm)}]current page.north east);
  \node[anchor=north,inner sep=0,text=cream] at ([yshift=-20mm]T) {\parbox{132mm}{%
    \setlength{\parindent}{0pt}\setlength{\parskip}{7pt}\fontsize{13.2}{17.6}\selectfont
    For five thousand years, one civilisation declined to separate science from consciousness.
    Its grammarians produced a complete generative description of a language some
    2,500 years before modern linguistics. Its physicians treated surgery, pharmacology
    and the mind as a single field. Its astronomers, architects and musicians worked
    from the same picture of an ordered universe.

    \textit{The Vedic World} gathers NENTRIES illustrated entries --- disciplines of knowledge,
    sacred geography, scholars and teachers, and the tradition's long dialogue with the
    West --- into a single reference. Each entry rests on an archaeological finding, a
    primary text quoted with its reference, or a documented linguistic record.

    This is an encyclopaedia for readers with no prior background.}};
  \node[text=gold] at ([yshift=-129mm]T)
    {\rule[0.55ex]{24mm}{0.5pt}\enspace$\blacklozenge$\enspace\rule[0.55ex]{24mm}{0.5pt}};
  \begin{scope}
    \clip ([shift={(-66mm,-137mm)}]T) rectangle ([shift={(-30mm,-173mm)}]T);
    \node[anchor=north west,inner sep=0] at ([shift={(-66mm,-137mm)}]T)
      {\includegraphics[width=36mm]{AUTHORIMG}};
  \end{scope}
  \node[anchor=north west,inner sep=0,text=cream] at ([shift={(-25mm,-136.2mm)}]T) {\parbox{91mm}{%
    \setlength{\parindent}{0pt}\fontsize{11.4}{15.2}\selectfont
    AUTHORBIO}};
  \node[anchor=south west,inner sep=0] at ([shift={(19mm,19.5mm)}]current page.south west) {\includegraphics[width=52mm]{LODLIGHT}};
  \node[anchor=south west,inner sep=0,text=cream] at ([shift={(19mm,11mm)}]current page.south west)
    {\fontsize{11.5}{12}\selectfont www.lightofdharma.com};
  \node[anchor=south east,inner sep=0,text=cream!70!coverbg2] at ([shift={(-19mm,11mm)}]current page.south east)
    {\footnotesize\addfontfeatures{LetterSpace=10}vedicworld.vedabase.cc};
\end{tikzpicture}
"""

EPUB_CSS = """
.credits { text-align: center; font-size: 1.2em; margin: 2em 0; }
.colophon { text-align: center; font-size: 0.8em; color: #6b5f55; margin-top: 2em; }
img.publogo, img.authorpic { display: block; margin: 1.5em auto; }
figure:has(img.publogo), figure:has(img.authorpic) { text-align: center; }
body { font-family: "EB Garamond", Garamond, Georgia, serif; line-height: 1.5; color: #2a2420; }
h1 { color: #6E2C10; font-weight: 500; text-align: center; margin-top: 2em; letter-spacing: 0.04em; }
h1 .partnum { display: block; font-size: 0.55em; color: #A8823A; letter-spacing: 0.3em; text-transform: uppercase; }
h2 { color: #6E2C10; font-weight: 500; font-size: 1.8em; margin: 0.2em 0 0.1em; }
h3 { color: #6E2C10; font-variant: small-caps; letter-spacing: 0.06em; font-weight: normal; font-size: 1.1em; margin-top: 1.4em; text-transform: lowercase; }
h4 { font-style: italic; font-weight: 600; font-size: 1em; }
p.label { color: #A8823A; font-variant: small-caps; letter-spacing: 0.12em; margin: 0; text-transform: lowercase; font-size: 0.85em; }
p.subtitle { font-style: italic; font-size: 1.2em; margin: 0; }
p.meta { color: #5E5650; font-size: 0.9em; margin: 0.2em 0 0.8em; }
p.tagline { font-style: italic; color: #6E2C10; border-top: 1px solid #A8823A; border-bottom: 1px solid #D9C08A; padding: 0.4em 0; }
p.partintro { font-style: italic; text-align: center; color: #5E5650; }
figure { margin: 1em 0; text-align: center; }
figure img { max-width: 100%; }
figcaption { font-size: 0.8em; font-style: italic; color: #5E5650; }
blockquote { font-style: italic; margin: 0.8em 1em; }
div.texts { background: #F6EFE2; border-left: 3px solid #A8823A; padding: 0.4em 1em; margin: 1.2em 0; font-size: 0.95em; }
div.texts p.boxtitle { color: #6E2C10; font-variant: small-caps; letter-spacing: 0.08em; text-transform: lowercase; margin-top: 0.3em; }
table { border-collapse: collapse; font-size: 0.85em; margin: 1em auto; }
th, td { border-bottom: 1px solid #D9C08A; padding: 0.2em 0.5em; text-align: left; }
p.ornament { text-align: center; color: #A8823A; margin: 2em 0; }
"""


def epub_md(data):
    lines = []
    for sec, entries in data:
        pimg = prep_image("/images/topics/" + sec["image"])
        lines += [f'\n# <span class="partnum">Part {sec["num"]}</span> {sec["title"]} {{.part}}\n',
                  f"![]({pimg[0].relative_to(OUT)})\n",
                  f'::: {{.partintro}}\n{sec["intro"]}\n:::\n']
        for fm, body, slug in entries:
            name = fm.get("name", slug)
            subtitle, body_md, figures, details = prepare_body(body, slug)
            body_md = re.sub(r"^(#{2,5}) ", r"#\1 ", body_md, flags=re.M)
            for i, (summ, inner) in enumerate(details):
                t = None
                m = re.match(r"^###\s+(.+?)\s*$", inner, re.M)
                if m and inner[:m.start()].strip() == "":
                    t, inner = m.group(1).strip(), inner[m.end():].strip()
                t = t or ("In the Texts" if summ.lower().startswith("go deeper") else summ)
                inner = re.sub(r"^(#{2,5}) ", r"#\1 ", inner, flags=re.M)
                box = f'\n:::: {{.texts}}\n::: {{.boxtitle}}\n{t}\n:::\n\n{inner}\n::::\n'
                body_md = body_md.replace(f"DETAILSMARK{i}END", box)
            for i, fig in enumerate(figures):
                body_md = body_md.replace(
                    f"FIGUREMARK{i}END", f"![{fig['caption']}]({fig['png'].relative_to(OUT)})")
            lines.append(f"\n## {name}\n")
            lines.append(f"::: {{.label}}\n{label_for(sec, fm)}\n:::\n")
            if subtitle:
                lines.append(f"::: {{.subtitle}}\n{subtitle}\n:::\n")
            meta = [x for x in (fm.get("transliteration") if fm.get("transliteration") != name else None,
                                fm.get("dates") or fm.get("era")) if x]
            if meta:
                lines.append(f"::: {{.meta}}\n{' · '.join(str(x) for x in meta)}\n:::\n")
            img = prep_image(fm.get("image"))
            if img:
                cap = fm.get("image_caption") or ""
                lines.append(f"![{cap}]({img[0].relative_to(OUT)})\n")
            if fm.get("tagline"):
                lines.append(f"::: {{.tagline}}\n{fm['tagline']}\n:::\n")
            lines.append(body_md)
            lines.append('\n::: {.ornament}\n◆\n:::\n')
    return "\n".join(lines)


# ── main ───────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import datetime
    data = collect()
    print("entries:", sum(len(e) for _, e in data))

    cover = REPO / "assets" / "book" / "cover-wheel.jpg"
    shutil.copy(cover, OUT / "cover-wheel.jpg")  # the photograph as it is
    shutil.copy(REPO / "assets" / "book" / "author.jpg", OUT / "author.jpg")

    texsrc = build_tex(data)
    texsrc = texsrc.replace("FONTDIR", str(REPO / "assets" / "fonts"))
    texsrc = texsrc.replace("COVERIMG", str(OUT / "cover-wheel.jpg"))
    texsrc = texsrc.replace("BUILDDATE", datetime.date.today().strftime("%B %Y"))
    texsrc = texsrc.replace("BUILDYEAR", str(datetime.date.today().year))
    texsrc = texsrc.replace("NENTRIES", str(sum(len(e) for _, e in data)))
    texsrc = texsrc.replace("AUTHORIMG", str(OUT / "author.jpg"))
    texsrc = texsrc.replace("LODLIGHT", str(REPO / "assets" / "book" / "lod-logo-light.png"))
    texsrc = texsrc.replace("LODDARK", str(REPO / "assets" / "book" / "lod-logo-dark.png"))
    texsrc = texsrc.replace("AUTHORBIO", AUTHOR_BIO.replace("The Vedic World", r"\textit{The Vedic World}"))
    (OUT / "vedic-world.tex").write_text(texsrc, encoding="utf-8")
    print("tex written")

    if "--no-pdf" not in sys.argv:
        for i in range(3):
            r = subprocess.run(["xelatex", "-interaction=nonstopmode", "-halt-on-error",
                                "vedic-world.tex"], cwd=OUT, capture_output=True, text=True)
            print(f"xelatex pass {i+1}: rc={r.returncode}")
            if r.returncode != 0:
                print(r.stdout[-3000:])
                sys.exit("PDF failed: xelatex error (log above)")

    if "--no-epub" not in sys.argv:
        (OUT / "epub.css").write_text(EPUB_CSS, encoding="utf-8")
        cover_png = OUT / "cover.jpg"
        if (OUT / "vedic-world.pdf").exists():
            subprocess.run(["pdftoppm", "-r", "240", "-f", "1", "-l", "1", "-jpeg", "-jpegopt", "quality=90", "-singlefile",
                            "vedic-world.pdf", "cover"], cwd=OUT)
        make_logo()
        (OUT / "epub.md").write_text(epub_front_md() + epub_md(data) + epub_about_md(), encoding="utf-8")
        meta = OUT / "epub-meta.yaml"
        meta.write_text(
            "title:\n- type: main\n  text: The Vedic World\n- type: subtitle\n"
            "  text: An Encyclopaedia of Vedic Civilisation\n"
            "creator: Jagannatha Mishra Dasa\npublisher: Light of Dharma Publishing\n"
            f"rights: © {datetime.date.today().year} Jagannatha Mishra Dasa\nlang: en\n"
            "description: The Vedic tradition as a holistic system of knowledge — five thousand years to now.\n",
            encoding="utf-8")
        args = ["pandoc", "epub.md", "--metadata-file=epub-meta.yaml", "-f", "markdown-fancy_lists",
                "-t", "epub3", "--toc", "--toc-depth=2", "--split-level=2",
                "--css=epub.css", "-o", "vedic-world.epub"]
        if cover_png.exists():
            args.insert(-2, f"--epub-cover-image={cover_png.name}")
        r = subprocess.run(args, cwd=OUT, capture_output=True, text=True)
        print("epub rc", r.returncode, r.stderr[-1500:])
        if r.returncode != 0:
            sys.exit("EPUB failed: pandoc error (above)")

    if "--install" in sys.argv:
        import json
        limit = 24 * 1024 * 1024  # Cloudflare Pages refuses files over 25 MiB
        dl = REPO / "public" / "downloads"
        dl.mkdir(parents=True, exist_ok=True)
        meta = {"entries": sum(len(e) for _, e in data), "built": datetime.date.today().isoformat()}
        for f, key in (("vedic-world.pdf", "pdf_bytes"), ("vedic-world.epub", "epub_bytes")):
            size = (OUT / f).stat().st_size
            if size > limit:
                sys.exit(f"{f} is {size / 2**20:.1f} MiB: over the 24 MiB limit for Cloudflare Pages")
            shutil.copy(OUT / f, dl / f)
            meta[key] = size
        info = subprocess.run(["pdfinfo", str(OUT / "vedic-world.pdf")], capture_output=True, text=True).stdout
        meta["pages"] = int(re.search(r"^Pages:\s+(\d+)", info, re.M).group(1))
        (dl / "book.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
        print("installed into public/downloads/:", meta)
