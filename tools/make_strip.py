#!/usr/bin/env python3
"""يحط كذا صورة جنب بعض في صورة واحدة للـ README.

Puts several screenshots side by side (or in a grid) in one image, the
way docs/moods.png, docs/death.png and docs/skins.png were made.

Usage:
  python3 tools/make_strip.py docs/moods.png m0.png m1.png m2.png m3.png
  python3 tools/make_strip.py docs/grid.png a.png b.png c.png d.png --cols 2 --width 480

Needs Pillow:  pip install pillow
"""
import argparse
from PIL import Image


def main() -> None:
    ap = argparse.ArgumentParser(description="Join images into one strip or grid.")
    ap.add_argument("out", help="where to save the result, e.g. docs/moods.png")
    ap.add_argument("images", nargs="+", help="the images to join, in order")
    ap.add_argument("--cols", type=int, default=0, help="images per row (default: all in one row)")
    ap.add_argument("--width", type=int, default=0, help="resize each image to this width first")
    ap.add_argument("--gap", type=int, default=10, help="space between images in pixels")
    ap.add_argument("--bg", default="white", help="background color")
    a = ap.parse_args()

    ims = [Image.open(p).convert("RGB") for p in a.images]
    if a.width:
        ims = [im.resize((a.width, round(im.height * a.width / im.width))) for im in ims]
    cols = a.cols or len(ims)
    rows = -(-len(ims) // cols)
    cw, ch = max(im.width for im in ims), max(im.height for im in ims)
    out = Image.new("RGB", (cols * cw + (cols - 1) * a.gap, rows * ch + (rows - 1) * a.gap), a.bg)
    for i, im in enumerate(ims):
        r, c = divmod(i, cols)
        out.paste(im, (c * (cw + a.gap), r * (ch + a.gap)))
    out.save(a.out)
    print(f"saved {a.out} ({out.width}×{out.height}) from {len(ims)} images")


if __name__ == "__main__":
    main()
