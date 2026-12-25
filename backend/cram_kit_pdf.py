"""Stdlib-only PDF writer + renderer for the CISSP Exam Cram Kit.

No reportlab (the deploy has no pip step, so no new dependencies): this
module hand-writes a small, valid PDF 1.4 file using the built-in
Helvetica / Helvetica-Bold / Helvetica-Oblique core fonts with
WinAnsiEncoding. That covers Latin-1 plus the WinAnsi extras (€, Œ/œ,
smart quotes, dashes, bullets), so EN/FR/ES accents render correctly.
Characters outside WinAnsi (arrows, checkmarks, emoji, ...) are
normalized to readable equivalents in _normalize() — never dropped
silently into "?" soup where a word exists.

Layout: US Letter, flowed text with real Helvetica glyph widths (the
Adobe AFM metrics, embedded below) so wrapping is exact, tables with
wrapped cells and repeating headers, checklist boxes drawn as rects
(WinAnsi has no ☐), flashcard boxes, cover page, contents list with
page numbers (two-pass render), header/footer and "Page X of Y".

Content shape (authored in cram_kit_content.py, one entry per lang):

    {"title": str, "subtitle": str,
     "sections": [{"id": str, "title": str, "intro": str | None,
                   "blocks": [block, ...]}]}

Blocks: paragraph {text} | bullets {items} |
table {headers, rows, col_widths} | checklist {items[{label, detail}]} |
flashcards {cards[{front, back}]}. Unknown block types are skipped
with a log line, never a crash — a content typo must not break a
paying customer's download. Inline **bold** is honoured in text.
"""
from __future__ import annotations

import logging
import re
import unicodedata
import zlib

log = logging.getLogger("cram_kit_pdf")

# US Letter, points.
PAGE_W, PAGE_H = 612.0, 792.0
MARGIN = 54.0
CONTENT_W = PAGE_W - 2 * MARGIN
TOP = PAGE_H - 72.0          # first baseline area below the header
BOTTOM = 64.0                # lowest y content may reach (above footer)

NAVY = (0.10, 0.22, 0.36)
ACCENT = (0.05, 0.45, 0.45)
GRAY = (0.42, 0.45, 0.48)
LIGHT_BG = (0.95, 0.96, 0.97)
RULE = (0.78, 0.81, 0.84)

# Helvetica / Helvetica-Bold glyph widths (units per 1000 em) indexed by
# WinAnsi codepoint, from the Adobe core-font AFM files. Exact widths are
# what make wrapping trustworthy; an average-char-width guess overflows
# on m/W-heavy lines and underfills on i/l-heavy ones.
_HELVETICA = [556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584, 556, 556, 556, 222, 556, 333, 1000, 556, 556, 333, 1000, 667, 333, 1000, 556, 611, 556, 556, 222, 222, 333, 333, 350, 556, 1000, 333, 1000, 500, 333, 944, 556, 500, 667, 278, 333, 556, 556, 556, 556, 260, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 556, 537, 278, 333, 333, 365, 556, 834, 834, 834, 611, 667, 667, 667, 667, 667, 667, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556]
_HELVETICA_BOLD = [556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584, 556, 556, 556, 278, 556, 500, 1000, 556, 556, 333, 1000, 667, 333, 1000, 556, 611, 556, 556, 278, 278, 500, 500, 350, 556, 1000, 333, 1000, 500, 333, 944, 556, 500, 667, 278, 333, 556, 556, 556, 556, 280, 556, 333, 737, 370, 556, 584, 333, 737, 333, 400, 584, 333, 333, 333, 611, 556, 278, 333, 333, 365, 556, 834, 834, 834, 611, 722, 722, 722, 722, 722, 722, 1000, 722, 667, 667, 667, 667, 278, 278, 278, 278, 722, 722, 778, 778, 778, 778, 778, 584, 778, 722, 722, 722, 722, 667, 667, 611, 556, 556, 556, 556, 556, 556, 889, 500, 556, 556, 556, 556, 278, 278, 278, 278, 611, 611, 611, 611, 611, 611, 611, 584, 611, 611, 611, 611, 611, 556, 611, 556]

FONTS = {"regular": ("F1", _HELVETICA), "bold": ("F2", _HELVETICA_BOLD),
         "oblique": ("F3", _HELVETICA)}  # oblique metrics == regular in Helvetica

# Characters WinAnsi cannot represent -> readable equivalents. Smart
# quotes/dashes/bullets/€/Œ are in WinAnsi and pass through untouched.
_REPLACEMENTS = {
    "→": "->", "←": "<-", "↔": "<->", "⇒": "=>", "⇐": "<=", "➜": "->",
    "≥": ">=", "≤": "<=", "≠": "!=", "≈": "~", "∞": "infinity",
    "✓": "Yes", "✔": "Yes", "☑": "[x]", "☐": "[ ]", "✗": "No", "✘": "No",
    "★": "*", "☆": "*", "⚠": "!", "🔒": "", "🔑": "", "📌": "",
    "−": "-", "‐": "-", "‑": "-", "\u00ad": "", "\u200b": "", "\ufeff": "",
    "\t": "    ", " ": " ", " ": " ", " ": " ",
}


def _normalize(text: str) -> str:
    """Make `text` representable in WinAnsi without losing meaning."""
    if not text:
        return ""
    for src, dst in _REPLACEMENTS.items():
        if src in text:
            text = text.replace(src, dst)
    out = []
    for ch in text:
        try:
            ch.encode("cp1252")
            out.append(ch)
            continue
        except UnicodeEncodeError:
            pass
        # Accented letters beyond Latin-1 (ā, ș, ...): keep the base letter.
        decomposed = unicodedata.normalize("NFKD", ch)
        base = "".join(c for c in decomposed if not unicodedata.combining(c))
        try:
            base.encode("cp1252")
            if base:
                out.append(base)
                continue
        except UnicodeEncodeError:
            pass
        # Symbols/emoji with no equivalent are dropped; anything else
        # becomes "?" so the gap is visible rather than silent.
        if unicodedata.category(ch) not in ("So", "Sk", "Cn"):
            out.append("?")
    return "".join(out)


def _encode(text: str) -> bytes:
    return _normalize(text).encode("cp1252", errors="replace")


def text_width(text: str, font: str, size: float) -> float:
    widths = FONTS[font][1]
    return sum(widths[b] for b in _encode(text)) * size / 1000.0


def _escape_pdf_string(data: bytes) -> bytes:
    out = bytearray()
    for b in data:
        if b in (0x28, 0x29, 0x5C):  # ( ) backslash
            out += b"\\" + bytes([b])
        elif 0x20 <= b <= 0x7E:
            out.append(b)
        else:
            out += ("\\%03o" % b).encode("ascii")
    return bytes(out)


# A span is (text, font). Inline **bold** is the only markup honoured.
_BOLD_RE = re.compile(r"\*\*(.+?)\*\*", re.S)


def _spans(text: str, base_font: str = "regular") -> list[tuple[str, str]]:
    parts, pos = [], 0
    for m in _BOLD_RE.finditer(text or ""):
        if m.start() > pos:
            parts.append((text[pos:m.start()], base_font))
        parts.append((m.group(1), "bold"))
        pos = m.end()
    if pos < len(text or ""):
        parts.append((text[pos:], base_font))
    return [(t, f) for t, f in parts if t]


def wrap_spans(spans: list[tuple[str, str]], size: float, width: float) -> list[list[tuple[str, str]]]:
    """Word-wrap styled spans to `width` points. Returns lines of spans.
    Explicit newlines force a break; a single word wider than the line
    is split by character so nothing ever overflows the margin."""
    lines: list[list[tuple[str, str]]] = []
    for raw_line in _split_newlines(spans):
        words: list[tuple[str, str]] = []
        for text, font in raw_line:
            for piece in re.split(r"(\s+)", text):
                if piece:
                    words.append((piece, font))
        current: list[tuple[str, str]] = []
        current_w = 0.0
        for word, font in words:
            if not current and word.isspace():
                continue
            w = text_width(word, font, size)
            if current and current_w + w > width:
                lines.append(_trim_line(current))
                current, current_w = [], 0.0
                if word.isspace():
                    continue
            if w > width:  # over-long word: split by character
                for chunk in _split_word(word, font, size, width):
                    if current:
                        lines.append(_trim_line(current))
                    current, current_w = [(chunk, font)], text_width(chunk, font, size)
                continue
            current.append((word, font))
            current_w += w
        lines.append(_trim_line(current))
    return lines or [[]]


def _split_newlines(spans):
    lines, current = [], []
    for text, font in spans:
        chunks = text.split("\n")
        for i, chunk in enumerate(chunks):
            if i:
                lines.append(current)
                current = []
            if chunk:
                current.append((chunk, font))
    lines.append(current)
    return lines


def _trim_line(line):
    while line and line[-1][0].isspace():
        line = line[:-1]
    if line:
        text, font = line[-1]
        line = line[:-1] + [(text.rstrip(), font)]
    return [(t, f) for t, f in line if t]


def _split_word(word, font, size, width):
    chunks, current = [], ""
    for ch in word:
        if current and text_width(current + ch, font, size) > width:
            chunks.append(current)
            current = ch
        else:
            current += ch
    if current:
        chunks.append(current)
    return chunks


class _Page:
    def __init__(self):
        self.ops = bytearray()

    def text(self, x, y, spans, size, color=(0, 0, 0)):
        """Draw one line of spans with baseline at y."""
        if not spans:
            return
        self.ops += b"BT %.3f %.3f %.3f rg " % color
        cursor = x
        for text, font in spans:
            if not text:
                continue
            self.ops += b"/%s %.2f Tf 1 0 0 1 %.2f %.2f Tm (" % (
                FONTS[font][0].encode(), size, cursor, y)
            self.ops += _escape_pdf_string(_encode(text))
            self.ops += b") Tj "
            cursor += text_width(text, font, size)
        self.ops += b"ET\n"

    def rect(self, x, y, w, h, stroke=None, fill=None, line_width=0.7):
        if fill:
            self.ops += b"%.3f %.3f %.3f rg " % fill
        if stroke:
            self.ops += b"%.3f %.3f %.3f RG %.2f w " % (*stroke, line_width)
        self.ops += b"%.2f %.2f %.2f %.2f re " % (x, y, w, h)
        self.ops += b"B\n" if (fill and stroke) else (b"f\n" if fill else b"S\n")

    def line(self, x1, y1, x2, y2, color=RULE, width=0.7):
        self.ops += b"%.3f %.3f %.3f RG %.2f w %.2f %.2f m %.2f %.2f l S\n" % (
            *color, width, x1, y1, x2, y2)


def _build_pdf(pages: list[_Page], title: str) -> bytes:
    """Assemble pages into a deterministic PDF (no timestamps/IDs, so
    identical content produces identical bytes)."""
    objects: list[bytes] = []

    def add(body: bytes) -> int:
        objects.append(body)
        return len(objects)  # 1-based object number

    font_ids = {}
    for name, base in (("F1", "Helvetica"), ("F2", "Helvetica-Bold"), ("F3", "Helvetica-Oblique")):
        font_ids[name] = add(
            ("<< /Type /Font /Subtype /Type1 /BaseFont /%s /Encoding /WinAnsiEncoding >>" % base).encode())
    resources = "<< /Font << %s >> >>" % " ".join(
        "/%s %d 0 R" % (name, num) for name, num in sorted(font_ids.items()))
    page_ids = []
    # Reserve object numbers: pages tree + catalog + info come after pages.
    first_page_obj = len(objects) + 1
    pages_obj = first_page_obj + 2 * len(pages)
    for page in pages:
        stream = zlib.compress(bytes(page.ops), 9)
        content_id = add(b"<< /Length %d /Filter /FlateDecode >>\nstream\n" % len(stream)
                         + stream + b"\nendstream")
        page_id = add(("<< /Type /Page /Parent %d 0 R /MediaBox [0 0 %.0f %.0f] "
                       "/Resources %s /Contents %d 0 R >>"
                       % (pages_obj, PAGE_W, PAGE_H, resources, content_id)).encode())
        page_ids.append(page_id)
    assert add(("<< /Type /Pages /Kids [%s] /Count %d >>"
                % (" ".join("%d 0 R" % i for i in page_ids), len(page_ids))).encode()) == pages_obj
    catalog_id = add(("<< /Type /Catalog /Pages %d 0 R >>" % pages_obj).encode())
    info_id = add(b"<< /Title (" + _escape_pdf_string(_encode(title))
                  + b") /Producer (Road to CISSP) >>")

    out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = []
    for num, body in enumerate(objects, start=1):
        offsets.append(len(out))
        out += b"%d 0 obj\n" % num + body + b"\nendobj\n"
    xref_at = len(out)
    out += b"xref\n0 %d\n" % (len(objects) + 1)
    out += b"0000000000 65535 f \n"
    for off in offsets:
        out += b"%010d 00000 n \n" % off
    out += (b"trailer\n<< /Size %d /Root %d 0 R /Info %d 0 R >>\nstartxref\n%d\n%%%%EOF\n"
            % (len(objects) + 1, catalog_id, info_id, xref_at))
    return bytes(out)


_LABELS = {
    "en": {"contents": "Contents", "page": "Page %d of %d",
           "disclaimer": "Study aid from Road to CISSP. CISSP is a registered trademark of ISC2, Inc. "
                         "This kit is not affiliated with or endorsed by ISC2."},
    "fr": {"contents": "Sommaire", "page": "Page %d sur %d",
           "disclaimer": "Aide à l'étude de Road to CISSP. CISSP est une marque déposée d'ISC2, Inc. "
                         "Ce kit n'est ni affilié à ISC2 ni approuvé par ISC2."},
    "es": {"contents": "Contenido", "page": "Página %d de %d",
           "disclaimer": "Material de estudio de Road to CISSP. CISSP es una marca registrada de ISC2, Inc. "
                         "Este kit no está afiliado a ISC2 ni cuenta con su respaldo."},
}


class _Renderer:
    def __init__(self, content: dict, lang: str, content_version: str,
                 toc_pages: dict[str, int] | None = None):
        self.content = content or {}
        self.lang = lang if lang in _LABELS else "en"
        self.labels = _LABELS[self.lang]
        self.version = content_version or ""
        self.toc_pages = toc_pages or {}
        self.pages: list[_Page] = []
        self.section_pages: dict[str, int] = {}
        self.page = None
        self.y = TOP

    # -- flow primitives -------------------------------------------------
    def new_page(self):
        self.page = _Page()
        self.pages.append(self.page)
        self.y = TOP

    def ensure(self, height: float):
        if self.y - height < BOTTOM:
            self.new_page()

    def draw_lines(self, lines, x, size, leading, color=(0, 0, 0)):
        for line in lines:
            self.ensure(leading)
            self.y -= leading
            self.page.text(x, self.y + (leading - size) * 0.35, line, size, color)

    def paragraph(self, text, size=10.5, leading=15.0, x=MARGIN, width=CONTENT_W,
                  base_font="regular", color=(0.08, 0.09, 0.11), space_after=6.0):
        if not (text or "").strip():
            return
        lines = wrap_spans(_spans(text, base_font), size, width)
        self.draw_lines(lines, x, size, leading, color)
        self.y -= space_after

    # -- blocks ----------------------------------------------------------
    def bullets(self, items):
        for item in items or []:
            lines = wrap_spans(_spans(str(item)), 10.5, CONTENT_W - 18)
            self.ensure(15.0)
            first_y = self.y - 15.0 + (15.0 - 10.5) * 0.35
            self.page.text(MARGIN + 2, first_y, [("•", "bold")], 10.5, ACCENT)
            self.draw_lines(lines, MARGIN + 18, 10.5, 15.0)
            self.y -= 3.0
        self.y -= 4.0

    def checklist(self, items):
        for item in items or []:
            label = str((item or {}).get("label") or "")
            detail = (item or {}).get("detail")
            label_lines = wrap_spans(_spans(label), 10.5, CONTENT_W - 24)
            detail_lines = (wrap_spans(_spans(str(detail)), 9.5, CONTENT_W - 24)
                            if detail else [])
            height = 15.0 * len(label_lines) + 13.0 * len(detail_lines) + 5.0
            self.ensure(min(height, TOP - BOTTOM))
            box_y = self.y - 15.0 + 2.0
            self.page.rect(MARGIN + 1, box_y, 10, 10, stroke=ACCENT, line_width=1.0)
            self.draw_lines(label_lines, MARGIN + 24, 10.5, 15.0)
            if detail_lines:
                self.draw_lines(detail_lines, MARGIN + 24, 9.5, 13.0, GRAY)
            self.y -= 5.0
        self.y -= 4.0

    def table(self, block):
        headers = [str(h) for h in (block.get("headers") or [])]
        rows = [[str(c) for c in row] for row in (block.get("rows") or [])]
        ncols = max([len(headers)] + [len(r) for r in rows] + [0])
        if not ncols:
            return
        fractions = block.get("col_widths")
        if not fractions or len(fractions) != ncols or sum(fractions) <= 0:
            fractions = [1.0] * ncols
        total = float(sum(fractions))
        widths = [CONTENT_W * f / total for f in fractions]
        pad, size, leading = 5.0, 9.5, 12.5

        def cell_lines(cells, font):
            cells = list(cells) + [""] * (ncols - len(cells))
            return [wrap_spans(_spans(c, font), size, widths[i] - 2 * pad)
                    for i, c in enumerate(cells)]

        def draw_row(cells, font, fill=None, color=(0.08, 0.09, 0.11)):
            wrapped = cell_lines(cells, font)
            remaining = max(len(c) for c in wrapped)
            offset = 0
            while offset < remaining:
                avail = int((self.y - BOTTOM - 2 * pad) // leading)
                if avail < 1:
                    self.new_page()
                    if headers and font != "bold":
                        draw_row(headers, "bold", fill=NAVY, color=(1, 1, 1))
                    continue
                take = min(avail, remaining - offset)
                height = take * leading + 2 * pad
                top = self.y
                x = MARGIN
                for i in range(ncols):
                    if fill:
                        self.page.rect(x, top - height, widths[i], height, fill=fill)
                    self.page.rect(x, top - height, widths[i], height, stroke=RULE, line_width=0.5)
                    for j in range(take):
                        idx = offset + j
                        if idx < len(wrapped[i]):
                            baseline = top - pad - (j + 1) * leading + (leading - size) * 0.35
                            self.page.text(x + pad, baseline, wrapped[i][idx], size, color)
                    x += widths[i]
                self.y -= height
                offset += take

        if headers:
            # Keep the header with at least the first row where feasible.
            self.ensure(2 * (leading + 2 * pad))
            draw_row(headers, "bold", fill=NAVY, color=(1, 1, 1))
        for i, row in enumerate(rows):
            draw_row(row, "regular", fill=LIGHT_BG if i % 2 else None)
        self.y -= 8.0

    def flashcards(self, cards):
        for card in cards or []:
            front = str((card or {}).get("front") or "")
            back = str((card or {}).get("back") or "")
            inner = CONTENT_W - 24
            front_lines = wrap_spans(_spans(front, "bold"), 10.5, inner)
            back_lines = wrap_spans(_spans(back), 10.5, inner)
            height = 15.0 * (len(front_lines) + len(back_lines)) + 26.0
            if height <= TOP - BOTTOM:
                self.ensure(height)
                top = self.y
                self.page.rect(MARGIN, top - height, CONTENT_W, height,
                               stroke=RULE, fill=LIGHT_BG, line_width=0.8)
                self.y -= 8.0
                self.draw_lines(front_lines, MARGIN + 12, 10.5, 15.0, NAVY)
                self.y -= 4.0
                self.page.line(MARGIN + 12, self.y + 2, MARGIN + CONTENT_W - 12, self.y + 2)
                self.y -= 2.0
                self.draw_lines(back_lines, MARGIN + 12, 10.5, 15.0)
                self.y = top - height - 8.0
            else:  # a card taller than a page flows without its box
                self.draw_lines(front_lines, MARGIN + 12, 10.5, 15.0, NAVY)
                self.draw_lines(back_lines, MARGIN + 12, 10.5, 15.0)
                self.y -= 8.0

    # -- document --------------------------------------------------------
    def cover(self):
        self.new_page()
        self.page.rect(0, PAGE_H - 14, PAGE_W, 14, fill=NAVY)
        self.page.text(MARGIN, PAGE_H - 120, [("ROAD TO CISSP", "bold")], 13, ACCENT)
        self.y = PAGE_H - 170
        title_lines = wrap_spans(_spans(str(self.content.get("title") or "CISSP Exam Cram Kit"), "bold"),
                                 30, CONTENT_W)
        self.draw_lines(title_lines, MARGIN, 30, 37, NAVY)
        self.y -= 10
        self.page.line(MARGIN, self.y, MARGIN + 120, self.y, color=ACCENT, width=3)
        self.y -= 16
        subtitle = self.content.get("subtitle")
        if subtitle:
            self.paragraph(str(subtitle), size=14, leading=20, color=GRAY, space_after=0)
        if self.version:
            self.page.text(MARGIN, 150, [(self.version, "regular")], 9.5, GRAY)
        disclaimer = wrap_spans(_spans(self.labels["disclaimer"]), 9, CONTENT_W)
        y = 118
        for line in disclaimer:
            self.page.text(MARGIN, y, line, 9, GRAY)
            y -= 12.5

    def contents(self, sections):
        self.new_page()
        self.page.text(MARGIN, self.y - 20, [(self.labels["contents"], "bold")], 18, NAVY)
        self.y -= 34
        self.page.line(MARGIN, self.y, MARGIN + CONTENT_W, self.y, color=ACCENT, width=1.6)
        self.y -= 12
        for i, section in enumerate(sections, start=1):
            title = str(section.get("title") or "")
            label = "%d.  %s" % (i, title)
            page_no = self.toc_pages.get(str(section.get("id") or title))
            lines = wrap_spans(_spans(label), 11, CONTENT_W - 36)
            self.ensure(17.0 * len(lines))
            self.draw_lines(lines, MARGIN, 11, 17.0)
            if page_no:
                num = str(page_no)
                self.page.text(MARGIN + CONTENT_W - text_width(num, "regular", 11),
                               self.y + 2.1, [(num, "regular")], 11, GRAY)
            self.y -= 4

    def section(self, section):
        title = str(section.get("title") or "")
        # Keep the heading with the start of its first block.
        self.ensure(64.0)
        self.section_pages[str(section.get("id") or title)] = len(self.pages)
        title_lines = wrap_spans(_spans(title, "bold"), 16, CONTENT_W)
        self.draw_lines(title_lines, MARGIN, 16, 21, NAVY)
        self.y -= 4
        self.page.line(MARGIN, self.y, MARGIN + CONTENT_W, self.y, color=ACCENT, width=1.4)
        self.y -= 10
        intro = section.get("intro")
        if intro:
            self.paragraph(str(intro), base_font="oblique", color=GRAY)
        for block in section.get("blocks") or []:
            kind = (block or {}).get("type")
            if kind == "paragraph":
                self.paragraph(str(block.get("text") or ""))
            elif kind == "bullets":
                self.bullets(block.get("items"))
            elif kind == "table":
                self.table(block)
            elif kind == "checklist":
                self.checklist(block.get("items"))
            elif kind == "flashcards":
                self.flashcards(block.get("cards"))
            else:
                log.warning("cram kit: skipping unknown block type %r", kind)
        self.y -= 10

    def header_footer(self):
        total = len(self.pages)
        header = "Road to CISSP — CISSP Exam Cram Kit"
        for idx, page in enumerate(self.pages, start=1):
            if idx == 1:
                continue  # cover carries no header/footer
            page.text(MARGIN, PAGE_H - 42, [(header, "regular")], 8.5, GRAY)
            page.line(MARGIN, PAGE_H - 50, MARGIN + CONTENT_W, PAGE_H - 50)
            page.line(MARGIN, 46, MARGIN + CONTENT_W, 46)
            page.text(MARGIN, 34, [("road2cissp.com", "regular")], 8.5, GRAY)
            label = self.labels["page"] % (idx, total)
            page.text(MARGIN + CONTENT_W - text_width(label, "regular", 8.5), 34,
                      [(label, "regular")], 8.5, GRAY)

    def render(self) -> bytes:
        sections = self.content.get("sections") or []
        self.cover()
        if sections:
            self.contents(sections)
            self.new_page()
            for section in sections:
                self.section(section)
        self.header_footer()
        title = str(self.content.get("title") or "CISSP Exam Cram Kit")
        return _build_pdf(self.pages, title)


def render_kit_pdf(content: dict, lang: str, content_version: str = "") -> bytes:
    """Render one language's kit content to PDF bytes. Deterministic:
    the same content always produces the same bytes (the download
    endpoint caches on (lang, content_version)). Two passes so the
    contents list carries real page numbers."""
    first = _Renderer(content, lang, content_version)
    first.render()
    second = _Renderer(content, lang, content_version, toc_pages=first.section_pages)
    return second.render()
