import json, os, re, time, urllib.request, urllib.parse, io

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "photos", "source")
IMG_DIR = os.path.join(BASE, "assets", "img")
CREDITS_PATH = os.path.join(BASE, "assets", "credits.json")
os.makedirs(SRC_DIR, exist_ok=True)
os.makedirs(IMG_DIR, exist_ok=True)

RENDERABLE = re.compile(r"\.(jpe?g|png|webp|gif)(\?|$)", re.I)
UA = {"User-Agent": "Mozilla/5.0 (compatible; PremiumSiteBot/1.0)"}

# id, query list (tried in order until one yields a result), category, min_width
QUERIES = [
    ("hero", ["woman skincare portrait", "beauty portrait woman face", "skincare face"], "hero", 1200),
    ("about", ["spa hands treatment", "facial massage", "beauty treatment", "hands cream", "wellness therapy"], "wide", 1000),
    ("facial", ["facial treatment", "face mask spa", "skincare"], "card", 700),
    ("corporal", ["body massage spa", "massage therapy", "spa treatment"], "card", 700),
    ("depilacion", ["woman legs beach", "smooth skin legs", "legs skincare", "woman legs summer", "legs", "summer beach woman"], "card", 500),
    ("medicina-estetica", ["dermatologist consultation", "doctor consultation", "medical consultation", "clinic doctor", "doctor", "medical office"], "card", 500),
    ("team-1", ["woman portrait professional", "business woman portrait", "woman portrait studio", "woman smiling portrait", "woman portrait", "portrait woman"], "portrait", 500),
    ("resultado-1", ["face closeup skin", "skin closeup", "healthy skin face", "woman face portrait natural", "woman face", "portrait closeup"], "card", 500),
    ("proceso", ["spa consultation", "beauty consultation", "spa reception", "reception desk", "office desk", "consultation"], "wide", 700),
    ("floral", ["pink rose flower", "rose flower macro", "pink flower"], "card", 700),
]

LICENSES = "cc0,by,by-sa,pdm"

def search(query, min_width):
    q = urllib.parse.quote(query)
    url = f"https://api.openverse.org/v1/images/?q={q}&license={LICENSES}&page_size=15"
    req = urllib.request.Request(url, headers=UA)
    try:
        data = json.loads(urllib.request.urlopen(req, timeout=20).read())
    except Exception as e:
        print(f"  search error: {e}")
        return []
    results = data.get("results", [])
    ok = []
    for r in results:
        u = r.get("url", "")
        if not RENDERABLE.search(u):
            continue
        w = r.get("width") or 0
        if w and w < min_width * 0.5:
            continue
        ok.append(r)
    return ok or [r for r in results if RENDERABLE.search(r.get("url", ""))]

def download(url, dest_path, retries=3):
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=UA)
            data = urllib.request.urlopen(req, timeout=30).read()
            if len(data) > 8 * 1024 * 1024:
                raise ValueError("too large")
            if len(data) < 15 * 1024:
                raise ValueError("too small, likely broken/placeholder")
            with open(dest_path, "wb") as f:
                f.write(data)
            return len(data)
        except Exception as e:
            last_err = e
            time.sleep(1.2)
    raise last_err

credits = {}
if os.path.exists(CREDITS_PATH):
    try:
        credits = json.load(open(CREDITS_PATH, encoding="utf-8"))
    except Exception:
        credits = {}

existing = {os.path.splitext(f)[0] for f in os.listdir(SRC_DIR)}

for img_id, query_list, category, min_w in QUERIES:
    if img_id in existing:
        print(f"[{img_id}] already downloaded, skipping")
        continue
    results = []
    used_query = None
    for query in query_list:
        print(f"[{img_id}] searching: {query}")
        results = search(query, min_w)
        if results:
            used_query = query
            break
    saved = False
    for r in results[:10]:
        url = r.get("url")
        ext = os.path.splitext(urllib.parse.urlparse(url).path)[1] or ".jpg"
        if len(ext) > 5:
            ext = ".jpg"
        dest = os.path.join(SRC_DIR, f"{img_id}{ext}")
        try:
            size = download(url, dest)
            print(f"  -> saved {dest} ({size/1024:.0f} KB)")
            credits[img_id] = {
                "id": img_id,
                "src": f"assets/img/{img_id}.webp",
                "title": r.get("title") or query,
                "creator": r.get("creator") or "Unknown",
                "creator_url": r.get("creator_url") or "",
                "license": r.get("license") or "",
                "license_version": r.get("license_version") or "",
                "license_url": r.get("license_url") or "",
                "foreign_landing_url": r.get("foreign_landing_url") or "",
                "source": r.get("source") or "openverse",
                "category": category,
            }
            saved = True
            break
        except Exception as e:
            print(f"  failed {url}: {e}")
            continue
    if not saved:
        print(f"  !! NO IMAGE FOUND for {img_id}")
    time.sleep(0.3)

with open(CREDITS_PATH, "w", encoding="utf-8") as f:
    json.dump(credits, f, ensure_ascii=False, indent=2)

print("\nDone. Credits saved to", CREDITS_PATH)
