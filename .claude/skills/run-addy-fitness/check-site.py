"""Open every page linked from the home page and report any that fail.
Usage: python3 check-site.py http://localhost:3218"""
import re, sys
from urllib.request import urlopen

base = sys.argv[1].rstrip("/")
todo, seen = ["/"], {}
while todo:
    path = todo.pop()
    if path in seen:
        continue
    try:
        with urlopen(base + path) as page:
            html, seen[path] = page.read().decode(), page.status
        if "NEXT_HTTP_ERROR_FALLBACK;404" in html:  # a missing page can still answer 200
            seen[path] = "page not found"
    except Exception as error:
        seen[path] = str(error)
        continue
    todo += [link.replace("&amp;", "&") for link in re.findall(r'<a[^>]+href="(/[^"#]*)', html)]

bad = {path: why for path, why in seen.items() if why != 200}
print(f"{len(seen)} pages checked, {len(bad)} with problems")
for path, why in bad.items():
    print(path, "->", why)
sys.exit(bool(bad))
