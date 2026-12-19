"""Build a local, allowlisted static ZIP and a self-contained HTML edition."""
import base64
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "public"
OUT = ROOT / "dist"
NAME = "Frontier-Security-Atlas"
SCRIPTS = "state icons catalog directory programs access pdf-fonts briefs app".split()
STYLES = "font app programs".split()
MEDIA = [
    "apple-touch-icon.png", "gemini.svg", "favicon.ico", "favicon.svg",
    "brand/frontier-blue.svg", "brand/frontier.svg",
    "fonts/geist.woff2", "fonts/geist-mono.woff2",
    *("brand/labs/" + f for f in (
        "aws.svg", "beyond.png", "dream.png", "ibm.svg", "lily.png", "meta.svg",
        "protect.png", "qwen.svg", "ris.jpeg", "tempo.png", "trend.png", "zai.png",
    )),
]
NOTICES = ["licenses/" + f + ".txt" for f in
           ("brand-marks", "geist-mono", "geist", "lobe-icons", "lucide")]
FILES = ["index.html", "_headers", *MEDIA, *NOTICES,
         *(f + ".js" for f in SCRIPTS), *(f + ".css" for f in STYLES)]
MIME = {"jpeg": "image/jpeg", "ico": "image/x-icon", "png": "image/png",
        "svg": "image/svg+xml", "woff2": "font/woff2"}


def text(name):
    return (SITE / name).read_text(encoding="utf-8")


def portable(license_text):
    html = text("index.html")
    deferred = []

    def inline_script(match):
        defer, name = match.groups()
        js = re.sub(r"</script", lambda _: "<\\/script", text(name), flags=re.I)
        block = "<script>\n" + js + "\n</script>"
        if defer:
            deferred.append(block)
            return ""
        return block

    html = re.sub(r'<script( defer)? src="([^"]+)"></script>', inline_script, html)
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
                  lambda m: "<style>\n" + text(m[1]) + "\n</style>", html)
    if len(deferred) != len(SCRIPTS) or 'src="state.js"' in html:
        raise ValueError("Review script order for the portable edition")
    html = html.replace("</body>", "\n".join(deferred) + "\n</body>")
    for name in MEDIA:
        if name not in html:
            raise ValueError("Unused asset " + name)
        uri = "data:" + MIME[name.rsplit(".", 1)[1]] + ";base64,"
        html = html.replace(name, uri + base64.b64encode((SITE / name).read_bytes()).decode())
    notes = [license_text] + [f + "\n" + text(f) for f in NOTICES]
    comment = "\n\n".join(notes).replace("--", "- -")
    return html.replace("</html>", "<!--\n" + comment + "\n-->\n</html>")


def build():
    actual = {p.relative_to(SITE).as_posix() for p in SITE.rglob("*") if p.is_file()}
    if actual != set(FILES):
        raise ValueError("Review release file list: " + str(actual ^ set(FILES)))
    if any(p.is_symlink() for p in SITE.rglob("*")):
        raise ValueError("Release files must be local copies")
    OUT.mkdir(exist_ok=True)
    license_text = (ROOT / "LICENSE").read_text(encoding="utf-8")
    bundle = portable(license_text)
    (OUT / (NAME + ".html")).write_text(bundle, encoding="utf-8", newline="\n")
    target = OUT / (NAME + ".zip")
    with ZipFile(target, "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for f in sorted(FILES):
            archive.write(SITE / f, f)
        archive.writestr("LICENSE", license_text)
    with ZipFile(target) as archive:
        if archive.testzip() or any(archive.read(f) != (SITE / f).read_bytes() for f in FILES):
            raise ValueError("Release verification failed")
    print(f"Verified {len(FILES)} site files plus LICENSE. ZIP size {target.stat().st_size:,} bytes.")


if __name__ == "__main__":
    build()
