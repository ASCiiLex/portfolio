# Genera las capturas de los casos (WebP y JPEG de respaldo, varios anchos) en public/img/proyectos/.
# Los originales salen de brand-src/, que no se sube al repositorio. Se ejecuta a mano:
#   python3 scripts/capturas.py
# Requiere Pillow con soporte WebP. Cada salida es <nombre>-<ancho>.{webp,jpg}; el alto al ancho
# mayor es el que va en el contenido (src/content/*.ts) para reservar el hueco.
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
# 320: miniaturas de la galería.
ANCHOS = (320, 640, 1280, 1920)

# (original en brand-src/, caso de salida, nombre de salida)
CAPTURAS = [
    ('revealless/posts-silenciado.png', 'revealless', 'feed-silenciado'),
    ('revealless/LOTR.png', 'revealless', 'fichas-personaje'),
    ('revealless/Posts (5).png', 'revealless', 'publicar-frontera'),
    ('revealless/Comparativos.png', 'revealless', 'continuidades'),
    ('revealless/slider-carousel-personajes.png', 'revealless', 'recompensas'),
    # Miniatura del vídeo de YouTube (i.ytimg.com/vi/<id>/maxresdefault.jpg) como portada de la fachada.
    ('revealless/video-miniatura.jpg', 'revealless', 'video-portada'),
    # Las genera scripts/capturas-madrid-hand.js desde la web publicada.
    ('madridhand/inicio-1440.png', 'madrid-hand', 'inicio'),
    ('madridhand/tratamientos-1440.png', 'madrid-hand', 'tratamientos'),
    ('madridhand/pedir-cita-1440.png', 'madrid-hand', 'pedir-cita'),
    ('madridhand/inicio-390.png', 'madrid-hand', 'inicio-movil'),
    # Demo local con datos ficticios, recortadas a 1440 × 900 con la barra de la demo visible.
    ('sistemainventario/dashboard-1440.png', 'sistema-inventario', 'dashboard'),
    ('sistemainventario/alertas-stock-bajo-1440.png', 'sistema-inventario', 'alertas-stock-bajo'),
    ('sistemainventario/auditoria-1440.png', 'sistema-inventario', 'auditoria'),
]


def anchos(original: int) -> list[int]:
    # Nunca se amplía: el mayor es el original (o 1920 si lo supera).
    mayor = min(original, ANCHOS[-1])
    return [w for w in ANCHOS if w < mayor] + [mayor]


assert anchos(592) == [320, 592]
assert anchos(1910) == [320, 640, 1280, 1910]
assert anchos(2880) == [320, 640, 1280, 1920]


for origen, caso, nombre in CAPTURAS:
    im = Image.open(ROOT / 'brand-src' / origen).convert('RGB')
    out = ROOT / 'public' / 'img' / 'proyectos' / caso
    for w in anchos(im.width):
        h = round(im.height * w / im.width)
        r = im.resize((w, h), Image.LANCZOS)
        r.save(out / f'{nombre}-{w}.webp', quality=80, method=6)
        r.save(out / f'{nombre}-{w}.jpg', quality=82, optimize=True, progressive=True)
        print(f'{caso}/{nombre}-{w}  {w}×{h}')
