#!/usr/bin/env python3
"""
Audit all published articles in src/content/{disciplines,places,people,dialogues}/*.md:
1. Verifies explicit BG/SB/CC/Isopanisad blockquotes against a local
   vedabase-original checkout (default: ~/git_projects/vedabase-original).
2. Uses a single `git grep -F -i -f` pass over HEAD of vedabase-original for
   unattributed or mismatched quotes.
3. Audits missing image_caption fields, taglines > 160 chars, Prabhupada mentions,
   and prohibited PIE/Proto-* terminology.

Usage:
  python3 scripts/check_quotes.py [--corpus PATH] [--out PATH]
"""

import argparse
import json
import re
import subprocess
import sys
import tempfile
import unicodedata
from pathlib import Path

DEFAULT_REPO = Path(__file__).resolve().parent.parent
DEFAULT_CORPUS = Path.home() / "git_projects" / "vedabase-original"

SEARCH_BOOKS = [
    "bhagavad-gita-as-it-is",
    "srimad-bhagavatam",
    "sri-caitanya-caritamrta",
    "isopanisad",
    "krsna-the-supreme-personality-of-godhead",
    "nectar-of-devotion",
    "nectar-of-instruction",
    "teachings-of-lord-caitanya",
    "science-of-self-realization",
]


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s)
    s = "".join(ch for ch in s if not unicodedata.combining(ch))
    s = s.lower()
    s = s.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    s = s.replace("—", " ").replace("–", " ").replace("-", " ")
    s = re.sub(r"[*_`>\[\]\(\)\".,;:!?/\\]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def parse_frontmatter(text: str):
    if not text.startswith("---"):
        return {}, text
    end = text.find("\n---", 3)
    if end == -1:
        return {}, text
    fm_text = text[3:end].strip()
    body = text[end + 4:].lstrip("\n")
    fm = {}
    cur_key = None
    for line in fm_text.splitlines():
        if re.match(r"^[A-Za-z0-9_]+:", line):
            k, v = line.split(":", 1)
            k, v = k.strip(), v.strip()
            cur_key = k
            if v.startswith("[") and v.endswith("]"):
                fm[k] = [x.strip().strip('"').strip("'") for x in v[1:-1].split(",") if x.strip()]
            elif v == "":
                fm[k] = []
            else:
                fm[k] = v.strip('"').strip("'")
        elif line.strip().startswith("- ") and cur_key:
            if not isinstance(fm.get(cur_key), list):
                fm[cur_key] = []
            fm[cur_key].append(line.strip()[2:].strip().strip('"').strip("'"))
    return fm, body


def extract_blockquotes(body: str):
    lines = body.splitlines()
    blocks = []
    i = 0
    while i < len(lines):
        if lines[i].lstrip().startswith(">"):
            start = i + 1
            q_lines = []
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                q_lines.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            prev_ctx = "\n".join(lines[max(0, start - 4):start - 1])
            next_ctx = "\n".join(lines[i:min(len(lines), i + 3)])
            blocks.append({
                "body_line": start,
                "text": "\n".join(q_lines).strip(),
                "prev_ctx": prev_ctx,
                "next_ctx": next_ctx,
            })
        else:
            i += 1
    return blocks


def resolve_corpus_refs(attr_text: str):
    refs = []
    t = attr_text.replace("*", "")

    for m in re.finditer(r"(?:Bhagavad[- ]g[īi]t[āa]|BG|Bg\.?)\s+(\d+)\.(\d+)(?:\s*[-–]\s*(\d+))?", t, re.I):
        ch, v1 = int(m.group(1)), int(m.group(2))
        v2 = int(m.group(3)) if m.group(3) else v1
        paths = [f"bhagavad-gita-as-it-is/chapter-{ch:02d}/bg-{ch}.{v}.md" for v in range(v1, min(v2 + 1, v1 + 15))]
        refs.append((m.group(0), paths))

    for m in re.finditer(r"(?:[ŚS]r[īi]mad[- ]Bh[āa]gavatam|Bh[āa]gavata Pur[āa][ṇn]a|SB|S\.?B\.?)\s+(\d+)\.(\d+)\.(\d+)(?:\s*[-–]\s*(\d+))?", t, re.I):
        ca, ch, v1 = int(m.group(1)), int(m.group(2)), int(m.group(3))
        v2 = int(m.group(4)) if m.group(4) else v1
        paths = [f"srimad-bhagavatam/canto-{ca:02d}/chapter-{ch:02d}/sb-{ca}.{ch}.{v}.md" for v in range(v1, min(v2 + 1, v1 + 15))]
        refs.append((m.group(0), paths))

    for m in re.finditer(r"(?:Caitanya[- ]carit[āa]m[ṛr]ta|CC|C\.?C\.?)\s+([ĀA]di|Madhya|Antya)(?:\s*[-–]?l[īi]l[āa])?\s+(\d+)\.(\d+)(?:\s*[-–]\s*(\d+))?", t, re.I):
        lila_raw = m.group(1).lower()
        lila = "adi" if lila_raw.startswith(("a", "ā")) else ("madhya" if lila_raw.startswith("m") else "antya")
        ch, v1 = int(m.group(2)), int(m.group(3))
        v2 = int(m.group(4)) if m.group(4) else v1
        paths = [f"sri-caitanya-caritamrta/{lila}-lila/chapter-{ch:02d}/cc-{lila}-{ch}.{v}.md" for v in range(v1, min(v2 + 1, v1 + 15))]
        refs.append((m.group(0), paths))

    for m in re.finditer(r"(?:[ŚS]r[īi]\s+)?[ĪIīi][śs]opani[ṣs]ad(?:\s+Mantra)?\s+(\d+)|(?:[ĪIīi][śs]opani[ṣs]ad)\s+Invocation", t, re.I):
        if "invocation" in m.group(0).lower():
            paths = ["isopanisad/om-purnam-adah-purnam-idam.md"]
        else:
            paths = [f"isopanisad/iso-{int(m.group(1))}.md"]
        refs.append((m.group(0), paths))

    return refs


def split_quote_chunks(q_text: str):
    lines = [ln for ln in q_text.splitlines() if not re.match(r"^\s*[—–-]{1,2}\s*", ln)]
    body = " ".join(lines)
    raw_chunks = re.split(r"\.\.\.|…|\s+/\s+|(?<=[.!?])\s+", body)
    chunks = [norm(ch) for ch in raw_chunks if len(norm(ch).split()) >= 4]
    if not chunks:
        n = norm(body)
        if len(n.split()) >= 3:
            chunks.append(n)
    return chunks


def raw_ascii_phrases(q_text: str):
    lines = [ln for ln in q_text.splitlines() if not re.match(r"^\s*[—–-]{1,2}\s*", ln)]
    cleaned = re.sub(r"[*_`\[\]]", "", " ".join(lines))
    phrases = []
    for seg in re.split(r"[,.;:!?\"“”‘’—–()/]+", cleaned):
        if not seg.isascii():
            continue
        words = seg.strip().split()
        if len(words) >= 5:
            phrases.append(" ".join(words[:5]))
            if len(words) >= 10:
                phrases.append(" ".join(words[-5:]))
    return list(dict.fromkeys(phrases))[:4]


def match_against_text(chunks, target_norm):
    if not chunks:
        return "NO_CHUNKS", 0, 0
    hits = 0
    for ch in chunks:
        if ch in target_norm:
            hits += 1
        else:
            words = ch.split()
            if len(words) >= 6:
                for start in range(0, len(words) - 5, 3):
                    if " ".join(words[start:start + 6]) in target_norm:
                        hits += 1
                        break
    if hits == len(chunks):
        return "OK", hits, len(chunks)
    if hits > 0:
        return "PARTIAL", hits, len(chunks)
    return "NOT_FOUND", 0, len(chunks)


def detect_external_source(attr_text: str):
    ext_patterns = [
        r"Upani[ṣs]ad", r"[ṚR]g\s*Veda|Rig\s*Veda|Rigveda", r"Atharva\s*Veda|Atharvaveda",
        r"Yajur\s*Veda", r"S[āa]ma\s*Veda", r"Ch[āa]ndogya", r"B[ṛr]had[āa]ra[ṇn]yaka",
        r"M[āa][ṇn][ḍd][ūu]kya", r"Ka[ṭt]ha", r"Mu[ṇn][ḍd]aka", r"Taittir[īi]ya",
        r"[ŚS]vet[āa][śs]vatara", r"Kena", r"Pra[śs]na", r"Aitareya",
        r"Su[śs]ruta", r"Caraka", r"Artha[śs][āa]stra", r"N[āa][ṭt]ya[śs][āa]stra",
        r"Yoga\s*S[ūu]tras?|Pata[ñn]jali", r"[ŚS]ulbas[ūu]tra", r"S[ūu]rya\s*Siddh[āa]nta",
        r"Manusm[ṛr]ti|Manu\s*Sa[ṁm]hit[āa]", r"Mah[āa]bh[āa]rata", r"R[āa]m[āa]ya[ṇn]a",
        r"Brahma\s*S[ūu]tra", r"Ved[āa]nta", r"Ny[āa]ya", r"Vai[śs]e[ṣs]ika",
        r"S[āa][ṁm]khya", r"M[īi]m[āa][ṁm]s[āa]", r"P[āa][ṇn]ini|A[ṣs][ṭt][āa]dhy[āa]y[īi]",
        r"Brahma[- ]sa[ṁm]hit[āa]", r"Bhakti[- ]ras[āa]m[ṛr]ta", r"N[āa]rada",
        r"Plato|Aristotle|Socrates|Kant|Hegel|Schopenhauer|Nietzsche|Freud|Jung|Leibniz|Spinoza|Descartes|Hume|Locke|Berkeley|Sartre|Kierkegaard|William James|Pascal|Hobbes|Machiavelli|Mill|Comte|Bacon|Darwin|Bergson|Dewey|Aquinas|Augustine|Origen|Plotinus|Duns Scotus|Marx|Huxley|Alexander",
        r"Vivekananda|Aurobindo|Tagore|Gandhi|Radhakrishnan|Sagan|Oppenheimer|Schr[öo]dinger|Tesla|Einstein|Heisenberg|Bohr|Jones|M[üu]ller|Emerson|Thoreau|Eliot|Chomsky|Bose|Ramanujan|Macdonell|Keith|Griffith|Bhattacharya|Sen|Coomaraswamy|Kramrisch|Basham|Zimmer|Al[- ]B[īi]r[ūu]n[īi]|Megasthenes|Herodotus|Hiuen|Xuanzang|Faxian|Ibn\s*S[īi]n[āa]",
        r"UNESCO|WHO|ASI|NASA|Nature|Science|Lancet|Gentleman's Magazine",
    ]
    return any(re.search(pat, attr_text, re.I) for pat in ext_patterns)


def run_audit(repo: Path, corpus_repo: Path):
    collections = ["disciplines", "places", "people", "dialogues"]
    articles = []
    quotes_report = []

    for col in collections:
        for fp in sorted((repo / "src" / "content" / col).glob("*.md")):
            raw = fp.read_text(encoding="utf-8")
            fm, body = parse_frontmatter(raw)
            if fm.get("draft") == "true":
                continue
            rel = str(fp.relative_to(repo))
            fm_line_count = raw[:len(raw) - len(body)].count("\n")

            tagline = fm.get("tagline", "")
            caption = fm.get("image_caption", "")
            image = fm.get("image", "")
            articles.append({
                "collection": col,
                "file": rel,
                "id": fm.get("id", fp.stem),
                "name": fm.get("name", ""),
                "tagline": tagline,
                "tagline_len": len(tagline),
                "image": image,
                "image_caption": caption,
                "prabhupada_hits": len(re.findall(r"Prabhup[āa]da|Bhaktivedanta", raw, re.I)),
                "pie_hits": re.findall(r"\bPIE\b|Proto-Indo-European|Proto-Germanic", raw),
            })

            for bq in extract_blockquotes(body):
                abs_line = fm_line_count + bq["body_line"]
                attr_window = f"{bq['prev_ctx']}\n{bq['text']}\n{bq['next_ctx']}"
                corpus_refs = resolve_corpus_refs(attr_window)
                chunks = split_quote_chunks(bq["text"])
                phrases = raw_ascii_phrases(bq["text"])

                if corpus_refs:
                    all_paths, labels = [], []
                    for lbl, ps in corpus_refs:
                        labels.append(lbl)
                        all_paths.extend(ps)
                    norms = []
                    for p in all_paths:
                        cp = corpus_repo / p
                        if cp.exists():
                            norms.append(norm(cp.read_text(encoding="utf-8", errors="replace")))
                    if not norms:
                        status, hits, total = "NO_FILE", 0, len(chunks)
                    else:
                        status, hits, total = match_against_text(chunks, "\n".join(norms))
                    quotes_report.append({
                        "file": rel,
                        "collection": col,
                        "line": abs_line,
                        "status": status,
                        "refs": labels,
                        "expected_paths": all_paths,
                        "hits": hits,
                        "total_chunks": total,
                        "phrases": phrases,
                        "found_elsewhere": [],
                        "quote": bq["text"],
                        "prev_ctx": bq["prev_ctx"],
                        "next_ctx": bq["next_ctx"],
                    })
                else:
                    has_dash_attr = bool(re.search(r"^\s*[—–-]{1,2}\s+\S", bq["text"], re.M))
                    is_ext = has_dash_attr or detect_external_source(attr_window)
                    quotes_report.append({
                        "file": rel,
                        "collection": col,
                        "line": abs_line,
                        "status": "EXTERNAL" if is_ext else "NO_ATTR",
                        "refs": [],
                        "expected_paths": [],
                        "hits": 0,
                        "total_chunks": len(chunks),
                        "phrases": phrases,
                        "found_elsewhere": [],
                        "quote": bq["text"],
                        "prev_ctx": bq["prev_ctx"],
                        "next_ctx": bq["next_ctx"],
                    })

    phrase_to_indices = {}
    for idx, q in enumerate(quotes_report):
        if q["status"] in ("NOT_FOUND", "PARTIAL", "NO_FILE", "NO_ATTR", "EXTERNAL"):
            for ph in q["phrases"]:
                if len(ph) >= 18:
                    phrase_to_indices.setdefault(ph, []).append(idx)

    if phrase_to_indices and (corpus_repo / ".git").exists():
        with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as tf:
            tf.write("\n".join(phrase_to_indices.keys()) + "\n")
            pat_path = Path(tf.name)
        try:
            proc = subprocess.run(
                ["git", "-C", str(corpus_repo), "grep", "-F", "-i", "-f", str(pat_path), "HEAD", "--", *SEARCH_BOOKS],
                capture_output=True, text=True,
            )
            for line in proc.stdout.splitlines():
                parts = line.split(":", 2)
                if len(parts) < 3:
                    continue
                _, cpath, cline = parts
                low_line = cline.lower()
                for ph, idxs in phrase_to_indices.items():
                    if ph.lower() in low_line:
                        for idx in idxs:
                            if cpath not in quotes_report[idx]["found_elsewhere"] and len(quotes_report[idx]["found_elsewhere"]) < 5:
                                quotes_report[idx]["found_elsewhere"].append(cpath)
        finally:
            pat_path.unlink(missing_ok=True)

    summary = {
        "articles_total": len(articles),
        "quotes_total": len(quotes_report),
        "quotes_by_status": {},
        "missing_captions_total": sum(1 for a in articles if not a["image_caption"]),
        "missing_captions_by_col": {
            col: sum(1 for a in articles if a["collection"] == col and not a["image_caption"])
            for col in collections
        },
        "existing_captions_total": sum(1 for a in articles if a["image_caption"]),
        "taglines_over_160": [
            {"file": a["file"], "len": a["tagline_len"], "tagline": a["tagline"]}
            for a in articles if a["tagline_len"] > 160
        ],
        "prabhupada_mentions": [
            {"file": a["file"], "count": a["prabhupada_hits"]}
            for a in articles if a["prabhupada_hits"] > 0
        ],
        "pie_mentions": [
            {"file": a["file"], "hits": a["pie_hits"]}
            for a in articles if a["pie_hits"]
        ],
    }
    for q in quotes_report:
        summary["quotes_by_status"][q["status"]] = summary["quotes_by_status"].get(q["status"], 0) + 1

    return {"summary": summary, "articles": articles, "quotes": quotes_report}


def main():
    ap = argparse.ArgumentParser(description="Audit article quotes, captions, and taglines against vedabase-original.")
    ap.add_argument("--repo", type=Path, default=DEFAULT_REPO)
    ap.add_argument("--corpus", type=Path, default=DEFAULT_CORPUS)
    ap.add_argument("--out", type=Path, default=None, help="Optional path to write full JSON output.")
    args = ap.parse_args()

    if not args.corpus.exists():
        print(f"Corpus not found: {args.corpus}", file=sys.stderr)
        sys.exit(1)

    res = run_audit(args.repo, args.corpus)
    if args.out:
        args.out.write_text(json.dumps(res, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps(res["summary"], indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
