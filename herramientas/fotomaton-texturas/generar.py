"""Texturas de la cabina del fotomatón. Uso: pip install numpy pillow && python3 generar.py
Las tres primeras se repiten sin costuras y su gris medio es 128, para mezclarlas con soft-light u overlay."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

out = Path(__file__).resolve().parents[2] / 'public' / 'fotomaton'
rng = np.random.default_rng(1970)
N = 512


def noise(low, high):
    """Ruido periódico con detalles de entre `low` y `high` píxeles."""
    f = np.hypot(np.fft.fftfreq(N)[:, None], np.fft.fftfreq(N)[None])
    band = np.exp(-(f * low / 1.2) ** 2) * (1 - np.exp(-(f * high) ** 2))
    n = np.fft.ifft2(np.fft.fft2(rng.normal(size=(N, N))) * band).real
    return n / n.std()


def relief(h):
    """Luz desde arriba a la izquierda sobre un relieve."""
    s = (h - np.roll(h, (1, 1), (0, 1)))
    return s / s.std()


def save(name, values, contrast, quality):
    Image.fromarray(np.clip(128 + values / values.std() * contrast, 0, 255).astype('uint8')).save(out / name, quality=quality, method=6)


# Pintura al horno, rugosa como piel de naranja.
save('laca.webp', relief(noise(4, 10)) + .45 * relief(noise(1.5, 4)), 30, 60)

# Cartón: mota fina y fibras.
fibres = Image.new('L', (N, N), 0)
draw = ImageDraw.Draw(fibres)
for _ in range(650):
    x, y, a, l = rng.uniform(0, N), rng.uniform(0, N), rng.uniform(0, np.pi), rng.uniform(6, 26)
    for ox in (-N, 0, N):
        for oy in (-N, 0, N):
            draw.line([(x + ox, y + oy), (x + ox + l * np.cos(a), y + oy + l * np.sin(a))], fill=int(rng.uniform(60, 200)))
f = np.asarray(fibres.filter(ImageFilter.GaussianBlur(.6)), float)
save('papel.webp', noise(1.5, 5) + .12 * noise(60, 300) - .02 * (f - f.mean()), 22, 55)

# Tela gruesa: trama y urdimbre con hilos desiguales.
t = np.arange(N) * 2 * np.pi / 8
warp, weft = np.sin(t)[None] * np.ones((N, 1)), np.sin(t)[:, None] * np.ones((1, N))
over = np.sign(np.sin(t / 2)[None] * np.sin(t / 2)[:, None])
slub = np.repeat(rng.normal(size=N // 8), 8)
weave = np.where(over > 0, warp, weft) + .28 * slub[None] + .28 * np.roll(slub, 77)[:, None]
save('tela.webp', weave + .35 * noise(1.5, 5), 30, 50)

# Desgaste: roces finos y desconchones claros, con transparencia.
M = 1024
wear = Image.new('L', (M, M), 0)
draw = ImageDraw.Draw(wear)
for _ in range(90):
    x, y, a, l = rng.uniform(0, M), rng.uniform(0, M), rng.normal(.5, .5), rng.exponential(45) + 8
    draw.line([(x, y), (x + l * np.cos(a), y + l * np.sin(a))], fill=int(rng.uniform(25, 90)), width=1)
for _ in range(170):
    x, y, r = rng.uniform(0, M), rng.uniform(0, M), min(rng.exponential(.9), 2.6) + .5
    p = [(x + r * rng.uniform(.5, 1.5) * np.cos(b), y + r * rng.uniform(.5, 1.5) * np.sin(b)) for b in np.linspace(0, 2 * np.pi, 8)[:-1]]
    draw.polygon(p, fill=int(rng.uniform(80, 180)))
layer = Image.new('RGBA', (M, M), (226, 214, 186, 0))
layer.putalpha(wear.filter(ImageFilter.GaussianBlur(.5)))
layer.save(out / 'desgaste.webp', quality=50, method=6)
