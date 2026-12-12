#!/usr/bin/env python3
"""
Build The Vedic World Encyclopedia PDF
2-column, encyclopedia style, images inserted, XeLaTeX
"""

import re
import os
import unicodedata
import subprocess
import sys

MD_PATH  = "/Volumes/VedabaseWork/git_projects/the_vedic_world/public/downloads/vedic-world.md"
IMG_DIR  = "/Volumes/VedabaseWork/git_projects/the_vedic_world/public/images/topics"
SCRATCH  = "/private/tmp/claude-501/s/551316026178/scratchpad"
TEX_PATH = os.path.join(SCRATCH, "vedic-encyclopedia.tex")
OUT_PDF  = os.path.expanduser("~/Desktop/vedic-encyclopedia.pdf")

# ── Helpers ───────────────────────────────────────────────────────────────────

def slugify(text):
    """Normalize to ASCII slug for image lookup."""
    nfkd = unicodedata.normalize("NFKD", text)
    ascii_text = "".join(c for c in nfkd if not unicodedata.combining(c))
    lower = ascii_text.lower()
    slug = re.sub(r"[^a-z0-9]+", "-", lower).strip("-")
    return slug

IMG_FILES = {}
if os.path.isdir(IMG_DIR):
    for f in os.listdir(IMG_DIR):
        name, ext = os.path.splitext(f)
        if ext.lower() in (".jpg", ".jpeg", ".png", ".webp"):
            IMG_FILES[name.lower()] = os.path.join(IMG_DIR, f)

def find_image(title):
    """Return absolute image path for a title, or None."""
    slug = slugify(title)
    if slug in IMG_FILES:
        return IMG_FILES[slug]
    # Try prefix match
    for name, path in IMG_FILES.items():
        if name.startswith(slug[:min(8, len(slug))]) and abs(len(name) - len(slug)) <= 4:
            return path
    # Short title direct match
    if len(slug) <= 10:
        for name, path in IMG_FILES.items():
            if slug in name or name in slug:
                return path
    return None

def escape(text):
    """Escape LaTeX special chars but preserve backslash commands already added."""
    # Order matters: backslash must come first
    text = text.replace("\\", "\x00BSLASH\x00")
    text = text.replace("{",  "\x00LBRACE\x00")
    text = text.replace("}",  "\x00RBRACE\x00")
    text = text.replace("&",  r"\&")
    text = text.replace("%",  r"\%")
    text = text.replace("$",  r"\$")
    text = text.replace("#",  r"\#")
    text = text.replace("^",  r"\^{}")
    text = text.replace("~",  r"\textasciitilde{}")
    text = text.replace("_",  r"\_")
    text = text.replace("\x00BSLASH\x00", r"\textbackslash{}")
    text = text.replace("\x00LBRACE\x00", r"\{")
    text = text.replace("\x00RBRACE\x00", r"\}")
    return text

def inline_md(text):
    """Convert markdown inline to LaTeX (applied AFTER escape)."""
    # ***bold italic***
    text = re.sub(r'\*\*\*(.+?)\*\*\*', r'\\textbf{\\textit{\1}}', text, flags=re.DOTALL)
    # **bold**
    text = re.sub(r'\*\*(.+?)\*\*',     r'\\textbf{\1}',           text, flags=re.DOTALL)
    # *italic*
    text = re.sub(r'\*(.+?)\*',         r'\\textit{\1}',            text, flags=re.DOTALL)
    # `code`
    text = re.sub(r'`(.+?)`',           r'\\texttt{\1}',            text, flags=re.DOTALL)
    # [text](url) → text (drop URLs)
    text = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', text)
    # Em dash
    text = text.replace("---", "---")   # kept as-is; XeLaTeX renders Unicode fine
    return text

def process_text(raw):
    """Full pipeline: escape → inline_md."""
    return inline_md(escape(raw))

# ── Parser ────────────────────────────────────────────────────────────────────

def parse_md(path):
    """
    Returns list of blocks:
      {"type": "title",   "text": str}
      {"type": "meta",    "text": str}        # subtitle, URL under title
      {"type": "part",    "text": str}        # # Part I: ...
      {"type": "h1",      "main": str, "sub": str}  # article title
      {"type": "h2",      "text": str}        # section inside article
      {"type": "h3",      "text": str}        # sub-section
      {"type": "hr"}                          # ---
      {"type": "para",    "text": str}        # paragraph
      {"type": "bullet",  "items": [str]}     # bullet list
    """
    with open(path, encoding="utf-8") as f:
        raw = f.read()

    lines = raw.splitlines()
    blocks = []
    i = 0
    # Collect consecutive non-empty lines as a single paragraph
    para_buf = []

    def flush_para():
        if para_buf:
            blocks.append({"type": "para", "text": " ".join(para_buf)})
            para_buf.clear()

    # Detect title block (first non-empty H1)
    title_done = False

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Empty line → flush paragraph
        if not stripped:
            flush_para()
            i += 1
            continue

        # Horizontal rule
        if re.match(r'^-{3,}$', stripped):
            flush_para()
            blocks.append({"type": "hr"})
            i += 1
            continue

        # H1
        if stripped.startswith("# "):
            flush_para()
            text = stripped[2:].strip()
            if not title_done:
                # First H1 is the document title
                blocks.append({"type": "title", "text": text})
                title_done = True
            elif text.startswith("Part "):
                blocks.append({"type": "part", "text": text})
            else:
                # Article H1 — may have subtitle after " — "
                if " — " in text:
                    main, sub = text.split(" — ", 1)
                else:
                    main, sub = text, ""
                # Skip if this H1 is immediately preceded by an H2 with the same title
                if blocks and blocks[-1]["type"] == "h2" and \
                   slugify(blocks[-1]["text"]) == slugify(main):
                    blocks.pop()   # remove redundant TOC h2
                blocks.append({"type": "h1", "main": main.strip(), "sub": sub.strip()})
            i += 1
            continue

        # H2
        if stripped.startswith("## "):
            flush_para()
            text = stripped[3:].strip()
            blocks.append({"type": "h2", "text": text})
            i += 1
            continue

        # H3
        if stripped.startswith("### "):
            flush_para()
            text = stripped[4:].strip()
            blocks.append({"type": "h3", "text": text})
            i += 1
            continue

        # Bullet list
        if re.match(r'^[-*] ', stripped):
            flush_para()
            items = []
            while i < len(lines) and re.match(r'^[-*] ', lines[i].strip()):
                items.append(lines[i].strip()[2:].strip())
                i += 1
            blocks.append({"type": "bullet", "items": items})
            continue

        # Numbered list
        if re.match(r'^\d+\. ', stripped):
            flush_para()
            items = []
            while i < len(lines) and re.match(r'^\d+\. ', lines[i].strip()):
                items.append(re.sub(r'^\d+\. ', '', lines[i].strip()))
                i += 1
            blocks.append({"type": "bullet", "items": items, "ordered": True})
            continue

        # Bold paragraph header like **Go deeper**
        if re.match(r'^\*\*[^*]+\*\*$', stripped):
            flush_para()
            text = stripped[2:-2]
            blocks.append({"type": "h3", "text": text})
            i += 1
            continue

        # Regular text → accumulate in paragraph
        para_buf.append(stripped)
        i += 1

    flush_para()
    return blocks

# ── LaTeX builder ─────────────────────────────────────────────────────────────

HEADER = r"""% Auto-generated by build_encyclopedia.py
\documentclass[9pt,a4paper]{extarticle}
\usepackage[a4paper,
  top=1.9cm, bottom=2.0cm, left=1.6cm, right=1.6cm,
  headsep=0.4cm, footskip=0.9cm]{geometry}

\usepackage{fontspec}
\setmainfont{Palatino}[Ligatures=TeX, Numbers=OldStyle]
\setsansfont{Helvetica Neue}[Scale=MatchLowercase]
\setmonofont{Courier New}[Scale=0.85]

\usepackage[dvipsnames,svgnames]{xcolor}
\definecolor{accent}{HTML}{b87d2e}
\definecolor{accentlt}{HTML}{f5e9d4}
\definecolor{darkbg}{HTML}{1c1a17}
\definecolor{muted}{HTML}{666666}

\usepackage{microtype}
\usepackage{graphicx}
\usepackage{caption}
\captionsetup{font=footnotesize, labelfont=bf, textfont=it, skip=2pt}
\usepackage{wrapfig}
\usepackage{multicol}
\setlength{\columnsep}{0.55cm}
\setlength{\columnseprule}{0.25pt}
\def\columnseprulecolor{\color{accent!30}}

\usepackage{titlesec}
% Article title (h1) — accent colored with rule
\titleformat{\section}
  {\color{accent}\sffamily\bfseries\normalsize}
  {}{0pt}{}
  [\vspace{-5pt}\noindent{\color{accent}\rule{\linewidth}{0.5pt}}\vspace{2pt}]
\titlespacing{\section}{0pt}{8pt}{2pt}

% Subsection (h2)
\titleformat{\subsection}
  {\sffamily\bfseries\small}
  {}{0pt}{}
\titlespacing{\subsection}{0pt}{5pt}{1pt}

% Subsubsection (h3)
\titleformat{\subsubsection}
  {\sffamily\small\bfseries\color{muted}}
  {}{0pt}{}
\titlespacing{\subsubsection}{0pt}{4pt}{0pt}

\usepackage{parskip}
\setlength{\parskip}{2pt}
\setlength{\parindent}{0pt}

\usepackage{enumitem}
\setlist[itemize]{noitemsep, topsep=1pt, leftmargin=1.2em}
\setlist[enumerate]{noitemsep, topsep=1pt, leftmargin=1.4em}

\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0.3pt}
\fancyhead[LE,RO]{\small\sffamily\color{muted}The Vedic World}
\fancyhead[RE,LO]{\small\sffamily\color{muted}\leftmark}
\fancyfoot[C]{\small\sffamily\color{muted}\thepage}

\usepackage[hidelinks, unicode]{hyperref}

% Part divider command (used OUTSIDE multicols)
\newcommand{\partdivider}[1]{%
  \vspace{1em}%
  \noindent{\color{accent}\rule{\textwidth}{0.8pt}}\\[0.4em]%
  \noindent{\Large\sffamily\bfseries\color{darkbg} #1}\\[0.2em]%
  \noindent{\color{accent}\rule{\textwidth}{0.4pt}}%
  \vspace{0.6em}%
}

% Go Deeper box
\newcommand{\godeeperbox}[1]{%
  \vspace{4pt}%
  \noindent\colorbox{accentlt}{\parbox{\dimexpr\linewidth-2\fboxsep}%
    {\footnotesize\sffamily\bfseries\color{accent} #1}}%
  \vspace{2pt}%
}

\begin{document}
"""

FOOTER = r"\end{document}" + "\n"


def build_tex(blocks):
    out = [HEADER]

    # Find document title block
    title_text = "The Vedic World"
    for b in blocks:
        if b["type"] == "title":
            title_text = b["text"]
            break

    # Title page
    out.append(r"\begin{titlepage}" + "\n")
    out.append(r"\centering\vspace*{3cm}" + "\n")
    out.append(r"{\color{accent}\rule{0.8\textwidth}{1.5pt}}" + "\n")
    out.append(r"\vspace{0.8em}" + "\n")
    out.append(r"{\Huge\sffamily\bfseries " + process_text(title_text) + r"}\\" + "\n")
    out.append(r"\vspace{0.4em}" + "\n")
    out.append(r"{\large\itshape A Cultural Encyclopedia of Vedic Civilization}\\" + "\n")
    out.append(r"\vspace{0.4em}" + "\n")
    out.append(r"{\color{accent}\rule{0.8\textwidth}{1.5pt}}" + "\n")
    out.append(r"\vspace{1.5em}" + "\n")
    out.append(r"{\normalsize\sffamily vedicworld.vedabase.cc}\\" + "\n")
    out.append(r"\vfill" + "\n")
    out.append(r"{\footnotesize\sffamily\color{muted} 5{,}000 Years to Now}" + "\n")
    out.append(r"\end{titlepage}" + "\n\n")
    out.append(r"\tableofcontents" + "\n")
    out.append(r"\newpage" + "\n\n")

    in_multicols = False
    # We track the current article title for image lookup
    current_article = ""

    def start_multicols():
        nonlocal in_multicols
        if not in_multicols:
            out.append(r"\begin{multicols}{2}" + "\n")
            in_multicols = True

    def end_multicols():
        nonlocal in_multicols
        if in_multicols:
            out.append(r"\end{multicols}" + "\n\n")
            in_multicols = False

    for b in blocks:
        btype = b["type"]

        if btype == "title":
            continue   # already handled

        if btype == "meta":
            continue

        if btype == "hr":
            if in_multicols:
                out.append(r"\vspace{3pt}\noindent{\color{accent!40}\rule{\linewidth}{0.3pt}}\vspace{3pt}" + "\n")
            continue

        if btype == "part":
            end_multicols()
            # Mark the part in the TOC
            text = b["text"]
            # Remove "Part I: " prefix for \markboth
            clean = re.sub(r"^Part [IVXLC]+:\s*", "", text)
            out.append(r"\clearpage" + "\n")
            out.append(r"\partdivider{" + process_text(text) + "}\n")
            out.append(r"\markboth{" + process_text(clean) + "}{" + process_text(clean) + "}\n")
            out.append(r"\addcontentsline{toc}{section}{\textsf{" + process_text(text) + "}}\n")
            start_multicols()
            continue

        if btype == "h1":
            start_multicols()
            current_article = b["main"]
            main = b["main"]
            sub  = b["sub"]
            # Try to find image
            img = find_image(main)

            # Section entry — add to TOC
            label = process_text(main)
            if sub:
                label += r" \textnormal{\itshape — " + process_text(sub) + "}"
            out.append(r"\section*{" + label + "}\n")
            out.append(r"\addcontentsline{toc}{subsection}{" + process_text(main) + "}\n")
            out.append(r"\markboth{" + process_text(main) + "}{" + process_text(main) + "}\n")

            # Insert image if found
            if img:
                rel = os.path.relpath(img, SCRATCH)
                # Use absolute path for reliability
                out.append(r"\begin{center}" + "\n")
                out.append(r"\includegraphics[width=0.95\linewidth,height=4.5cm,keepaspectratio]{" + img + "}" + "\n")
                out.append(r"\end{center}" + "\n")
            continue

        if btype == "h2":
            start_multicols()
            text = b["text"]
            if text.lower().strip() in ("go deeper",):
                out.append(r"\vspace{3pt}\godeeperbox{Go Deeper}\vspace{2pt}" + "\n")
            else:
                out.append(r"\subsection*{" + process_text(text) + "}\n")
            continue

        if btype == "h3":
            start_multicols()
            text = b["text"]
            if text.lower().strip() in ("go deeper",):
                out.append(r"\vspace{3pt}\godeeperbox{Go Deeper}\vspace{2pt}" + "\n")
            else:
                out.append(r"\subsubsection*{" + process_text(text) + "}\n")
            continue

        if btype == "bullet":
            start_multicols()
            env = "enumerate" if b.get("ordered") else "itemize"
            out.append(r"\begin{" + env + "}\n")
            for item in b["items"]:
                out.append(r"\item " + process_text(item) + "\n")
            out.append(r"\end{" + env + "}\n")
            continue

        if btype == "para":
            start_multicols()
            text = b["text"]
            if not text.strip():
                continue
            out.append(process_text(text) + "\n\n")
            continue

    end_multicols()
    out.append(FOOTER)
    return "".join(out)


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    print("Parsing markdown…")
    blocks = parse_md(MD_PATH)
    print(f"  {len(blocks)} blocks parsed")

    print("Building LaTeX…")
    tex = build_tex(blocks)

    with open(TEX_PATH, "w", encoding="utf-8") as f:
        f.write(tex)
    print(f"  Written to {TEX_PATH}")

    print("Compiling with XeLaTeX (pass 1)…")
    env = os.environ.copy()
    env["TEXINPUTS"] = SCRATCH + ":"
    for pass_n in (1, 2):
        result = subprocess.run(
            ["xelatex", "-interaction=nonstopmode", "-output-directory", SCRATCH, TEX_PATH],
            capture_output=True, text=True, env=env
        )
        if result.returncode != 0:
            # Print last 40 lines of log
            log_path = TEX_PATH.replace(".tex", ".log")
            if os.path.exists(log_path):
                with open(log_path) as lf:
                    lines = lf.readlines()
                print("LaTeX errors (last 60 lines):")
                print("".join(lines[-60:]))
            else:
                print("STDOUT:", result.stdout[-3000:])
                print("STDERR:", result.stderr[-1000:])
            sys.exit(1)
        print(f"  Pass {pass_n} OK")

    pdf_src = TEX_PATH.replace(".tex", ".pdf")
    if os.path.exists(pdf_src):
        import shutil
        shutil.copy2(pdf_src, OUT_PDF)
        size_mb = os.path.getsize(OUT_PDF) / 1_048_576
        print(f"\n✓ Encyclopedia PDF → {OUT_PDF}  ({size_mb:.1f} MB)")
    else:
        print("PDF not found after compilation")
        sys.exit(1)

if __name__ == "__main__":
    main()
