"""Build a local, allowlisted static ZIP and a self-contained HTML edition."""
import base64
import hashlib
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


def offline_policy(html):
    # The downloaded edition has no web server. Authorize only its own inline
    # scripts and styles, after all local assets have been embedded.
    def hashes(tag):
        blocks = [chunk.partition(f"</{tag}>")[0] for chunk in html.split(f"<{tag}>")[1:]]
        if not blocks:
            raise ValueError("Missing embedded " + tag)
        return " ".join(
            "'sha256-" + base64.b64encode(hashlib.sha256(block.encode()).digest()).decode() + "'"
            for block in blocks
        )

    policy = ("default-src 'none'; base-uri 'none'; form-action 'none'; "
              "connect-src 'none'; img-src data:; font-src data:; "
              "script-src " + hashes("script") + "; style-src " + hashes("style"))
    return '<meta http-equiv="Content-Security-Policy" content="' + policy + '">'


def portable(license_text):
    html = text("index.html")
    deferred = []

    # Embed only the release manifest. Fail the build on an unexpected closing
    # tag instead of rewriting executable code.
    for script in SCRIPTS:
        name = script + ".js"
        source = text(name)
        tag = f'<script defer src="{name}"></script>'
        if html.count(tag) != 1 or "</script" in source.lower():
            raise ValueError("Review script: " + name)
        deferred.append("<script>\n" + source + "\n</script>")
        html = html.replace(tag, "")
    for sheet in STYLES:
        name = sheet + ".css"
        source = text(name)
        tag = f'<link rel="stylesheet" href="{name}">'
        if html.count(tag) != 1 or "</style" in source.lower():
            raise ValueError("Review stylesheet: " + name)
        html = html.replace(tag, "<style>\n" + source + "\n</style>")
    if html.count("<script") != 1 or 'rel="stylesheet"' in html:
        raise ValueError("Review script order for the portable edition")
    html = html.replace("</body>", "\n".join(deferred) + "\n</body>")
    for name in MEDIA:
        if name not in html:
            raise ValueError("Unused asset " + name)
        uri = "data:" + MIME[name.rsplit(".", 1)[1]] + ";base64,"
        html = html.replace(name, uri + base64.b64encode((SITE / name).read_bytes()).decode())
    marker = '<meta charset="utf-8">'
    if html.count(marker) != 1:
        raise ValueError("Cannot place offline security policy")
    html = html.replace(marker, marker + "\n  " + offline_policy(html))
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
