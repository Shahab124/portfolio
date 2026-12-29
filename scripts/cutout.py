"""One-off: background-removed copy of the portrait. Reads the original, never writes to it."""
import sys
from pathlib import Path
from PIL import Image
from rembg import remove, new_session

src = Path(sys.argv[1]); out = Path(sys.argv[2])
img = Image.open(src).convert("RGB")
cut = remove(img, session=new_session("isnet-general-use"), alpha_matting=True,
             alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15)
cut.save(out)
print(out, cut.size)
