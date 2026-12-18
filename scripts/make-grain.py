"""Regenerate the grain texture used by .grain in styles/globals.css.
Usage: python3 scripts/make-grain.py   (needs: pip install pillow numpy)
Writes assets/grain-192.png and assets/grain-192.webp (192x192 greyscale noise).
Copy the webp to public/textures/grain-192.webp in the Next.js project.
"""
import numpy as np
from PIL import Image
rng = np.random.default_rng(7)
n = rng.normal(128, 38, (192, 192)).clip(0, 255).astype("uint8")
img = Image.fromarray(n, "L")
img.save("assets/grain-192.png", optimize=True)
img.save("assets/grain-192.webp", quality=80)
