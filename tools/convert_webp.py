import os
from PIL import Image, ImageOps

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, "assets", "photos", "source")
IMG_DIR = os.path.join(BASE, "assets", "img")
os.makedirs(IMG_DIR, exist_ok=True)

# output_id -> (source_file_stem, max_width, quality)
# about/resultado-1 remapped to reuse the two verified-good real photos
# (corporal.jpg = spa massage, hero.jpg = skincare closeup) after discarding
# a mismatched historic engraving and an AI-generated doctor illustration.
OUTPUTS = {
    "hero": ("hero", 1600, 78),
    "about": ("corporal", 1200, 80),
    "facial": ("facial", 1100, 80),
    "corporal": ("corporal", 1100, 80),
    "resultado-1": ("hero", 1100, 80),
    "resultado-2": ("resultado-2", 1100, 80),
}

for name, (src_stem, max_w, quality) in OUTPUTS.items():
    src_path = None
    for ext in (".jpg", ".jpeg", ".png"):
        p = os.path.join(SRC_DIR, src_stem + ext)
        if os.path.exists(p):
            src_path = p
            break
    if not src_path:
        print(f"!! missing source for {name} ({src_stem})")
        continue
    dst_path = os.path.join(IMG_DIR, f"{name}.webp")
    im = Image.open(src_path)
    im = ImageOps.exif_transpose(im)
    if im.mode not in ("RGB",):
        im = im.convert("RGB")
    if im.width > max_w:
        ratio = max_w / im.width
        im = im.resize((max_w, int(im.height * ratio)), Image.LANCZOS)
    im.save(dst_path, "WEBP", quality=quality, method=6)
    size_kb = os.path.getsize(dst_path) / 1024
    print(f"{name}.webp  {im.width}x{im.height}  {size_kb:.0f} KB")

print("\nDone.")
