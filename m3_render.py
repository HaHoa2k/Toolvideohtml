"""Module 3: Image Rendering.

Renders a 1080x1920 PNG for each slide by injecting slide data into
template.html and taking a headless screenshot with html2image.
"""

import uuid
from pathlib import Path

from html2image import Html2Image

TEMPLATE_PATH = Path(__file__).parent / "template.html"
WIDTH = 1080
HEIGHT = 1920


def render_image(slide: dict, output_dir: str) -> str:
    """Render `slide` into a PNG inside `output_dir` and return its path."""
    template = TEMPLATE_PATH.read_text(encoding="utf-8")
    html = (
        template.replace("{{CHINESE}}", slide["chinese"])
        .replace("{{PINYIN}}", slide["pinyin"])
        .replace("{{MEANING}}", slide["meaning"])
    )

    out_dir = Path(output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    temp_html_path = out_dir / f"_tmp_{uuid.uuid4().hex}.html"
    temp_html_path.write_text(html, encoding="utf-8")

    image_name = f"{slide['id']}.png"
    hti = Html2Image(output_path=str(out_dir), size=(WIDTH, HEIGHT))

    try:
        hti.screenshot(html_file=str(temp_html_path), save_as=image_name)
    finally:
        temp_html_path.unlink(missing_ok=True)

    return str(out_dir / image_name)
