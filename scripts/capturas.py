# Genera las capturas de los casos (WebP y JPEG de respaldo, varios anchos) en public/img/proyectos/.
# Los originales salen de brand-src/, que no se sube al repositorio. Se ejecuta a mano:
#   python3 scripts/capturas.py
# Requiere Pillow con soporte WebP. Cada salida es <nombre>-<ancho>.{webp,jpg}; el alto al ancho
# mayor es el que va en el contenido (src/content/*.ts) para reservar el hueco.
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ANCHOS = (640, 1280, 1920)

# (caso, original en brand-src/<caso>/, nombre de salida)
CAPTURAS = [
    ('revealless', 'posts-silenciado.png', 'feed-silenciado'),
    ('revealless', 'LOTR.png', 'fichas-personaje'),
    ('revealless', 'Posts (5).png', 'publicar-frontera'),
    ('revealless', 'Comparativos.png', 'continuidades'),
    ('revealless', 'slider-carousel-personajes.png', 'recompensas'),
    # Miniatura del vídeo de YouTube (i.ytimg.com/vi/<id>/maxresdefault.jpg) como portada de la fachada.
    ('revealless', 'video-miniatura.jpg', 'video-portada'),
]


def anchos(original: int) -> list[int]:
    # Nunca se amplía: el mayor es el original (o 1920 si lo supera).
    return [w for w in ANCHOS if w < original] + [min(original, ANCHOS[-1])]


for caso, origen, nombre in CAPTURAS:
    im = Image.open(ROOT / 'brand-src' / caso / origen).convert('RGB')
    out = ROOT / 'public' / 'img' / 'proyectos' / caso
    for w in anchos(im.width):
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(out / f'{nombre}-{w}.webp', quality=80, method=6)
        r.save(out / f'{nombre}-{w}.jpg', quality=82, optimize=True, progressive=True)
        print(f'{caso}/{nombre}-{w}  {w}×{h}')
