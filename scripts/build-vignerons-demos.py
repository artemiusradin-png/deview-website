#!/usr/bin/env python3
"""python3 scripts/build-vignerons-demos.py <winery-sites/dist>  ->  public/demos/<winery>/

Copies our winery designs for the frames on /fr/vignerons. Fonts, photos and films are stored on our own
site, so a visitor's address is never sent to Google, Unsplash or Mixkit. Needs `brew install webp ffmpeg`.
"""
import hashlib, html, pathlib, re, shutil, subprocess, sys, tempfile, urllib.request
from concurrent.futures import ThreadPoolExecutor

SRC = pathlib.Path(sys.argv[1]).expanduser()
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "demos"
SITES = ["fleischmann", "ancient-hill", "balassa", "cradle-of-hills"]
PAGES = ["index", "wines", "visit", "story"]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36"
NOTICE = re.compile(r"<span[^>]*>[^<]*(?:Unabhängiger Designentwurf|Independent design concept|független designterv)[^<]*</span>")
tmp = pathlib.Path(tempfile.mkdtemp())


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=40) as r:
        return r.read()


def media(url, folder):
    """Fetch one photo or film, shrink it, return its file name."""
    name = hashlib.sha1(url.split("?")[0].encode()).hexdigest()[:10]
    raw = tmp / f"{folder.parent.name}-{name}"
    raw.write_bytes(get(url))
    if url.endswith(".mp4"):
        out = folder / f"{name}.mp4"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-t", "12", "-i", raw, "-an", "-vf", "scale=1120:-2", "-r", "25", "-c:v", "libx264", "-crf", "29", "-preset", "medium", "-threads", "2", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], check=True)
    else:
        out = folder / f"{name}.webp"
        subprocess.run(["cwebp", "-quiet", "-q", "72", "-resize", "1440", "0", raw, "-o", out], check=True)
    return out.name


def fonts(url, folder):
    css = get(url).decode()
    keep = [b for s, b in re.findall(r"/\* ([\w-]+) \*/\s*(@font-face \{.*?\})", css, re.S) if s in ("latin", "latin-ext")]
    css = "\n".join(keep)
    for u in sorted(set(re.findall(r"url\((https://[^)]+)\)", css))):
        name = hashlib.sha1(u.encode()).hexdigest()[:10] + ".woff2"
        (folder / name).write_bytes(get(u))
        css = css.replace(u, name)
    (folder / "fonts.css").write_text(css)


def build(site):
    src, out = SRC / site, OUT / site
    shutil.rmtree(out, ignore_errors=True)
    shutil.copytree(src / "img", out / "img")
    (out / "media").mkdir(); (out / "fonts").mkdir()
    shutil.copy(src / "app.js", out / "app.js")
    pages = {p: (src / f"{p}.html").read_text() for p in PAGES}
    css = (src / "style.css").read_text()
    font = html.unescape(re.search(r'href="(https://fonts\.googleapis\.com/css2[^"]+)"', pages["index"])[1])
    fonts(font, out / "fonts")
    for p, s in pages.items():
        s, n = NOTICE.subn("", s)
        assert n, f"{site}/{p}: notice not found"
        s = re.sub(r'<(div|p|aside)[^>]*>\s*</\1>', lambda m: "" if "class" in m[0] and len(m[0]) < 90 and "bar" in m[0] and "boxbar" not in m[0] else m[0], s)
        s = re.sub(r'<link rel="(?:preconnect|canonical|alternate)"[^>]*>|<meta property="og:[^>]*>|<script type="application/ld\+json">.*?</script>', "", s, flags=re.S)
        s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis[^>]*>', '<link rel="stylesheet" href="fonts/fonts.css">', s)
        s = re.sub(r' srcset="https?://[^"]*"', "", s)
        s = re.sub(r'<a[^>]*href="legal\.html[^"]*"[^>]*>.*?</a>', "", s, flags=re.S)
        s = s.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="../demo.css"><script src="../demo.js"></script>')
        assert "demo.js" in s
        pages[p] = s
    urls = sorted({u for s in [*pages.values(), css] for u in re.findall(r'(?:src="|poster="|url\(["\']?)(https?://[^"\')]+)', s)})
    done = {}
    with ThreadPoolExecutor(4) as pool:
        for u, name in zip(urls, pool.map(lambda u: media(html.unescape(u), out / "media"), urls)):
            done[u] = name
    for u in sorted(done, key=len, reverse=True):
        pages = {p: s.replace(u, f"media/{done[u]}") for p, s in pages.items()}
        css = css.replace(u, f"media/{done[u]}")
    for p, s in pages.items():
        left = [u for u in re.findall(r'(?:src|poster|srcset)="(https?://[^"]+)', s)]
        assert not left, (site, p, left)
        (out / f"{p}.html").write_text(s)
    (out / "style.css").write_text(css)
    size = sum(f.stat().st_size for f in out.rglob("*") if f.is_file()) // 1024
    print(site, len(urls), "photos and films,", size, "KB", flush=True)


OUT.mkdir(parents=True, exist_ok=True)
here = pathlib.Path(__file__).resolve().parent
shutil.copy(here / "vignerons-demo.js", OUT / "demo.js")
(OUT / "demo.css").write_text(".demo:empty{display:none}.touring{scrollbar-width:none}.touring::-webkit-scrollbar{display:none}.touring .pause{display:none}\n")
for s in sys.argv[2:] or SITES:
    build(s)
