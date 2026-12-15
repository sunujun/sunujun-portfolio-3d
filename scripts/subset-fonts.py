"""Regenerate the checked-in web fonts from the locked npm packages."""

from pathlib import Path
from string import ascii_letters, digits

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src"
OUTPUT = SOURCE / "fonts"
MODULES = ROOT / "node_modules"

# Include dynamic labels and closed project details, not just prerendered HTML.
text = set(chr(i) for i in range(32, 127)) | set("\u00a0·©—–…")
for file in SOURCE.rglob("*"):
    if file.suffix in {".tsx", ".ts", ".css"} and ".test." not in file.name:
        text.update(file.read_text(encoding="utf-8"))


def generate(path, stem, chars, weight=None):
    font = TTFont(path, recalcTimestamp=False)
    cmap = font.getBestCmap()
    if weight:
        missing = sorted(c for c in chars if "가" <= c <= "힣" and ord(c) not in cmap)
        if missing:
            raise ValueError(f"Missing Korean characters: {missing}")
        # The original family is a Reserved Font Name under the OFL.
        names = {
            1: "Portfolio Sans",
            3: f"PortfolioSans-{weight}-1.0",
            4: f"Portfolio Sans {weight}",
            6: f"PortfolioSans-{weight}",
            16: "Portfolio Sans",
        }
        for record in font["name"].names:
            if record.nameID in names:
                record.string = names[record.nameID].encode(record.getEncoding())
    options = subset.Options()
    options.name_IDs = ["*"]
    options.layout_features = ["*"]
    subsetter = subset.Subsetter(options=options)
    supported = {ord(c) for c in chars if ord(c) in cmap}
    subsetter.populate(unicodes=supported)
    subsetter.subset(font)
    font.flavor = "woff2"
    dest = OUTPUT / (stem + ".woff2")
    font.save(dest)
    result = TTFont(dest)
    if not supported.issubset(result.getBestCmap()):
        raise ValueError(f"Incomplete font: {stem}")
    print(stem, len(result.getBestCmap()), "characters,", dest.stat().st_size, "bytes")


OUTPUT.mkdir(exist_ok=True)
for weight in ["Regular", "Bold"]:
    generate(
        MODULES / f"pretendard/dist/web/static/woff2/Pretendard-{weight}.woff2",
        f"PortfolioSans-{weight}",
        text,
        weight,
    )
generate(
    MODULES / "@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2",
    "Fraunces-Display",
    ascii_letters + digits + " ./%,:!?-+&’·\u00a0",
)
