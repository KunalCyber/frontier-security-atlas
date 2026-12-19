"""Read a stream of exported files. Keep no answers or generated PDFs on disk."""
import base64
import io
import json
import re
import sys

from pypdf import PdfReader


def check(condition, reason):
    if not condition:
        raise ValueError(reason)


def normalize(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def verify(case):
    stream = base64.b64decode(case["bytes"], validate=True)
    doc = PdfReader(io.BytesIO(stream), strict=True)
    check(len(doc.pages) == case["pages"], "Incorrect page count")
    body = "\n".join(p.extract_text() for p in doc.pages)
    check("**" not in body and "undefined" not in body, "Invalid output text")
    normalized = normalize(body)
    for expected in ["Frontier Security Atlas", *case["text"]]:
        check(normalize(expected) in normalized, f"Missing text {expected!r}")
    urls = set()
    for page in doc.pages:
        for ref in page.get("/Annots", []):
            link = ref.get_object()
            url = link["/A"]["/URI"]
            check(url.startswith("https://") and "PRIVATE_TEST_MARKER" not in url, url)
            check(not (case["offline"] and "atlas.invalid" in url), url)
            x, y, right, top = link["/Rect"]
            check(0 <= x < right <= 595 and 0 <= y < top <= 842, "Off-page link")
            urls.add(url)
    check(bool(urls), "No clickable destination")
    missing = set(case["urls"]) - urls
    check(not missing, f"Missing links {missing}")


count = 0
for line in sys.stdin.buffer:
    item = json.loads(line)
    try:
        verify(item)
    except Exception as exc:
        raise ValueError(f"PDF case failed {item['id']}") from exc
    count += 1
print(count)
