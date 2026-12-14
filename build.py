"""Builds the site pages from pages/*.html plus one shared header and footer.

Edit a page in pages/, then run:  python build.py
The finished .html files are written next to this script (that is what GitHub Pages serves).
"""
from pathlib import Path

ROOT = Path(__file__).parent

# file, nav label (None = not in nav), page title, description
PAGES = [
    ("index.html", None, "BalasCepat · Call terlepas jadi tempahan",
     "Bila anda tak sempat angkat call, BalasCepat terus WhatsApp pelanggan, tanya masalah, beri slot dan tempah kerja."),
    ("demo.html", "Demo", "Demo interaktif · BalasCepat",
     "Cuba sendiri: call terlepas, WhatsApp automatik, AI tanya soalan dan tempah slot."),
    ("cara-ia-berfungsi.html", "Cara ia berfungsi", "Cara ia berfungsi · BalasCepat",
     "Pasang app atau hala call, isi info kedai, dan terima tempahan di WhatsApp."),
    ("untuk-siapa.html", "Untuk siapa", "Untuk siapa · BalasCepat",
     "Aircond, plumber, klinik, salon, pest control: soalan dan harga ikut perniagaan anda."),
    ("harga.html", "Harga", "Harga · BalasCepat", "Pelan Asas RM149 dan Pro RM299 sebulan, dengan trial percuma 14 hari."),
    ("soalan-lazim.html", "Soalan lazim", "Soalan lazim · BalasCepat", "Jawapan kepada soalan biasa tentang BalasCepat."),
    ("mula.html", None, "Cuba percuma 14 hari · BalasCepat", "Mulakan trial percuma 14 hari BalasCepat."),
]

MARK = """<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="bcmark" viewBox="0 0 64 64">
    <path fill="#1747d6" d="M18 6h30a14 14 0 0 1 14 14v18a14 14 0 0 1-14 14H27l-13 9a1.5 1.5 0 0 1-2.3-1.5L13 51.3A14 14 0 0 1 4 38V20A14 14 0 0 1 18 6z"/>
    <path stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none" opacity=".55" d="M12 24h5M10 31h6"/>
    <path fill="#fff" transform="translate(19 13) scale(1.3)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    <circle class="dot" cx="54" cy="10" r="8" fill="#e5392e" stroke-width="3"/>
  </symbol>
</svg>"""

TEMPLATE = """<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="icon" type="image/svg+xml" href="mark.svg">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#1747d6">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#main">Langkau ke kandungan</a>
{mark}
<header class="header">
  <div class="container">
    <a class="logo" href="index.html" aria-label="BalasCepat, halaman utama"><svg aria-hidden="true"><use href="#bcmark"/></svg><span>Balas<b>Cepat</b></span></a>
    <nav class="nav" id="nav" aria-label="Utama">
{nav}
    </nav>
    <a class="btn btn-primary contact-only" href="mula.html">Cuba percuma 14 hari</a>
    <a class="btn btn-primary no-contact" href="demo.html">Cuba demo</a>
    <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav" aria-label="Buka menu"><i data-lucide="menu"></i></button>
  </div>
</header>

<main id="main">
{body}
</main>

<footer class="footer">
  <div class="container">
    <a class="logo" href="index.html" aria-label="BalasCepat, halaman utama"><svg aria-hidden="true"><use href="#bcmark"/></svg><span>Balas<b>Cepat</b></span></a>
    <nav aria-label="Pautan bawah">
{footnav}
    </nav>
    <a class="foot-wa" href="https://wa.me/60196359384?text=Hi%2C%20saya%20berminat%20dengan%20BalasCepat."><i data-lucide="message-circle"></i>WhatsApp 019-635 9384</a>
    <p class="small">© <span id="year">2026</span> BalasCepat</p>
  </div>
</footer>

<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
<script src="app.js"></script>
</body>
</html>
"""


def main():
    nav_pages = [(f, label) for f, label, *_ in PAGES if label]
    for file, _, title, desc in PAGES:
        current = ' aria-current="page"'
        nav = "\n".join(
            f'      <a href="{f}"{current if f == file else ""}>{label}</a>' for f, label in nav_pages)
        footnav = "\n".join(f'      <a href="{f}">{label}</a>' for f, label in nav_pages)
        body = (ROOT / "pages" / file).read_text(encoding="utf-8").rstrip()
        html = TEMPLATE.format(title=title, desc=desc, mark=MARK, nav=nav, footnav=footnav, body=body)
        (ROOT / file).write_text(html, encoding="utf-8")
        print("built", file)


if __name__ == "__main__":
    main()
