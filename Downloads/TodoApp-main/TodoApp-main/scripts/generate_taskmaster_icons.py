from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

root = Path(__file__).resolve().parent.parent
out_dir = root / 'public'
out_dir.mkdir(exist_ok=True)

sizes = [192, 256, 384, 512]

for size in sizes:
    image = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)

    margin = int(size * 0.08)
    radius = int(size * 0.2)
    bg = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    bg_draw = ImageDraw.Draw(bg)
    bg_draw.rounded_rectangle((margin, margin, size - margin, size - margin), radius=radius, fill=(20, 184, 166, 255))
    bg_draw.rounded_rectangle((margin + int(size * 0.028), margin + int(size * 0.028), size - margin - int(size * 0.028), size - margin - int(size * 0.028)), radius=radius - int(size * 0.012), fill=(5, 150, 105, 255))
    image.alpha_composite(bg)

    inner = int(size * 0.18)
    check = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    check_draw = ImageDraw.Draw(check)
    check_draw.rounded_rectangle((margin + inner, margin + inner, size - margin - inner, size - margin - inner), radius=int(size * 0.12), fill=(248, 250, 252, 255))
    image.alpha_composite(check)

    check_draw = ImageDraw.Draw(image)
    check_draw.line(
        [(int(size * 0.34), int(size * 0.54)), (int(size * 0.46), int(size * 0.66))],
        fill=(20, 184, 166, 255),
        width=max(4, size // 24),
    )
    check_draw.line(
        [(int(size * 0.46), int(size * 0.66)), (int(size * 0.66), int(size * 0.42))],
        fill=(20, 184, 166, 255),
        width=max(4, size // 24),
    )

    image = image.convert('RGBA')
    image.save(out_dir / f'logo{size}.png')
