"""Generate certification PNG assets and extract metadata from a badge PDF."""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image

FULL_SIZE = (1684, 1191)
MIN_SIZE = (640, 452)
URL_RE = re.compile(r"https://[^\s)>\"]+")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description=(
            "Copy a certification PDF and generate 1684x1191 and 640x452 RGB PNGs "
            "for CV_2026."
        )
    )
    parser.add_argument("--pdf", required=True, help="Path to the source PDF file.")
    parser.add_argument(
        "--slug",
        required=True,
        help="Kebab-case slug used for certif-<slug>.png and default PDF name.",
    )
    parser.add_argument(
        "--pdf-prefix",
        default="claude-academy-badge-",
        help="Prefix for the destination PDF filename (default: claude-academy-badge-).",
    )
    parser.add_argument(
        "--pdf-name",
        default=None,
        help="Explicit destination PDF filename (overrides --pdf-prefix + --slug).",
    )
    parser.add_argument(
        "--out-dir",
        default="public/certifications",
        help="Target directory for assets (default: public/certifications).",
    )
    parser.add_argument(
        "--scale",
        type=float,
        default=4.0,
        help="Oversampling scale factor for pypdfium2 rendering (default: 4.0).",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Allow overwriting existing destination PDF/PNG files.",
    )
    return parser.parse_args()


def extract_pdf_metadata(pdf_path: Path) -> tuple[str | None, str]:
    """Extract verification URL and page 0 text using pypdf if available."""
    try:
        from pypdf import PdfReader
    except ImportError:
        return None, ""

    reader = PdfReader(str(pdf_path))
    if not reader.pages:
        return None, ""

    page = reader.pages[0]
    text = (page.extract_text() or "").strip()

    verify_url: str | None = None
    annots = page.get("/Annots") or []
    for annot in annots:
        obj = annot.get_object()
        action = obj.get("/A")
        if action and "/URI" in action:
            uri = str(action["/URI"])
            if uri.startswith("https://"):
                verify_url = uri
                break

    if verify_url is None and text:
        match = URL_RE.search(text)
        if match:
            verify_url = match.group(0)

    return verify_url, text


def render_pngs(
    pdf_path: Path, full_path: Path, min_path: Path, scale: float
) -> None:
    """Render page 0 of pdf_path into 1684x1191 and 640x452 RGB PNGs."""
    doc = pdfium.PdfDocument(str(pdf_path))
    try:
        page = doc[0]
        pil_img = page.render(scale=scale).to_pil().convert("RGB")
    finally:
        doc.close()

    target_w, target_h = FULL_SIZE
    src_w, src_h = pil_img.size
    ratio = min(target_w / src_w, target_h / src_h)
    fit_w = round(src_w * ratio)
    fit_h = round(src_h * ratio)

    resized = pil_img.resize((fit_w, fit_h), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", FULL_SIZE, (255, 255, 255))
    offset_x = (target_w - fit_w) // 2
    offset_y = (target_h - fit_h) // 2
    canvas.paste(resized, (offset_x, offset_y))
    canvas.save(full_path, optimize=True)

    thumb = canvas.resize(MIN_SIZE, Image.Resampling.LANCZOS)
    thumb.save(min_path, optimize=True)


def to_public_relative(file_path: Path, out_dir: Path) -> str:
    """Return path relative to public/ when applicable, else out_dir.parent."""
    resolved = file_path.resolve()
    for parent in resolved.parents:
        if parent.name == "public":
            return resolved.relative_to(parent).as_posix()
    return resolved.relative_to(out_dir.resolve().parent).as_posix()


def main() -> int:
    args = parse_args()
    src_pdf = Path(args.pdf)
    if not src_pdf.is_file():
        print(f"Error: source PDF not found: {src_pdf}", file=sys.stderr)
        return 1

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    pdf_filename = args.pdf_name or f"{args.pdf_prefix}{args.slug}.pdf"
    dest_pdf = out_dir / pdf_filename
    dest_full = out_dir / f"certif-{args.slug}.png"
    dest_min = out_dir / f"certif-{args.slug}-640-452.png"

    targets = [dest_full, dest_min]
    if src_pdf.resolve() != dest_pdf.resolve():
        targets.append(dest_pdf)

    if not args.force:
        existing = [str(p) for p in targets if p.exists()]
        if existing:
            print(
                "Error: target file(s) already exist (pass --force to overwrite): "
                + ", ".join(existing),
                file=sys.stderr,
            )
            return 1

    if src_pdf.resolve() != dest_pdf.resolve():
        shutil.copy2(src_pdf, dest_pdf)

    render_pngs(dest_pdf, dest_full, dest_min, args.scale)
    verify_url, extracted_text = extract_pdf_metadata(dest_pdf)

    payload = {
        "pdf": to_public_relative(dest_pdf, out_dir),
        "image": to_public_relative(dest_full, out_dir),
        "image_minimize": to_public_relative(dest_min, out_dir),
        "full_size": list(FULL_SIZE),
        "min_size": list(MIN_SIZE),
        "verify_url": verify_url,
        "extracted_text": extracted_text,
    }
    print(json.dumps(payload, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
