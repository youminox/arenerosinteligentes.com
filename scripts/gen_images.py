#!/usr/bin/env python3
"""
Genera imágenes de ambiente para arenerosinteligentes.com vía la Edge Function areneros-images
(Supabase charlielingan → OpenAI ChatGPT Image API con quality="medium") y las comprime en WebP
ligeros (< 70 KB, siempre < 100 KB) en public/img/.

Uso:
  python3 scripts/gen_images.py home        # genera imágenes de la Home y de los 10 silos
  python3 scripts/gen_images.py articles    # genera imágenes individuales por artículo
  python3 scripts/gen_images.py one <slug> "<prompt>"
"""
import json, sys, io, pathlib, urllib.request, concurrent.futures as cf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/areneros-images"
TOKEN = "areneros-img-2026"
RAW = ROOT / "scripts/.cache/raw"
RAW.mkdir(parents=True, exist_ok=True)

HOME_PROMPTS = {
    "home-hero-arenero": "A sleek modern white automatic self-cleaning cat litter box in a sunlit contemporary apartment living room, a calm British Shorthair cat sitting beside it on a grey honeycomb mat, warm oak floor, green indoor plants, morning light",
    "og-default": "A premium white automatic self-cleaning cat litter box centered in a clean modern living room with a healthy domestic cat sitting next to it, soft warm studio daylight, minimalist interior",
    "home-gato-grande": "A large majestic Maine Coon cat comfortably using a spacious open-top automatic self-cleaning cat litter box in a bright modern apartment, warm natural light",
    "home-multicat": "Two friendly domestic cats (one ginger tabby and one grey cat) in a clean sunlit modern living room next to a sleek white automatic self-cleaning litter box, harmonious home atmosphere",
    "home-adaptacion-gatito": "A curious young ragdoll cat gently sniffing the entrance of a modern white automatic cat litter box on a wooden floor, cozy warm afternoon light",
    "home-arenas-bentonita-tofu": "Two ceramic bowls on a light oak table: one with fine grey sodium bentonite clumping cat litter and one with cream-colored fine tofu cat litter pellets, with a white automatic litter box softly blurred in the background",
    "home-cero-olores": "A fresh minimalist bathroom and laundry corner with a white automatic self-cleaning cat litter box, eucalyptus stems in a vase, clean white towels, bright airy daylight",
    "home-vacaciones": "A complete smart pet station in a modern apartment: an automatic self-cleaning cat litter box, a stainless steel smart cat water fountain and a smart pet feeder, a calm cat nearby",
    "home-salud-app": "A close-up of a modern automatic cat litter box with a sleek digital display in a bright home while a healthy cat steps out onto a honeycomb mat, warm light",
    "home-domo-cerrado": "A futuristic dome-shaped white automatic self-cleaning cat litter box in a Scandinavian living room, a cat sitting gracefully nearby, soft natural light",
    "cat-resenas-areneros": "A modern white automatic self-cleaning cat litter box in a bright living room with a British Shorthair cat sitting beside it, editorial product environment photography",
    "cat-comparativas": "Two different modern automatic self-cleaning cat litter boxes (one closed dome and one open-top) side by side in a bright minimalist room with a tabby cat looking at them",
    "cat-mejores-areneros": "A top-rated white automatic cat litter box on a honeycomb mat in a sunlit modern apartment with a happy ginger cat, warm daylight",
    "cat-arenas-y-consumibles": "Fine clumping bentonite cat litter and natural tofu cat litter pellets in minimalist bowls next to an automatic self-cleaning litter box, bright daylight",
    "cat-adaptacion-y-comportamiento": "A calm ragdoll cat comfortably approaching a modern white automatic litter box in a cozy sunlit living room",
    "cat-limpieza-y-olores": "A sparkling clean white automatic cat litter box in an airy bright room with fresh green plants, pure hygienic atmosphere",
    "cat-configuracion-y-problemas": "A modern white automatic cat litter box with glowing status LED on a hardwood floor in a smart home environment, soft natural light",
    "cat-salud-e-higiene-felina": "A healthy glossy cat drinking from a stainless steel water fountain in a bright apartment with an automatic litter box in the background",
    "cat-hogar-y-ubicacion": "A modern wooden cat litter box cabinet enclosure in a stylish apartment hallway with a cat stepping onto a honeycomb mat",
    "cat-tecnologia-smart-pet": "A high-tech smart pet corner with an automatic self-cleaning cat litter box, smart feeder and stainless steel water fountain in a contemporary home",
}

def call(slug, prompt):
    data = json.dumps({"slug": slug, "prompt": prompt}).encode()
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json", "x-areneros-token": TOKEN},
    )
    with urllib.request.urlopen(req, timeout=240) as r:
        res = json.loads(r.read())
    if not res.get("ok"):
        raise RuntimeError(res.get("error"))
    with urllib.request.urlopen(res["url"] + "?v=1", timeout=120) as r:
        return r.read()

def save_variants(slug, raw_bytes, outdir):
    outdir.mkdir(parents=True, exist_ok=True)
    im = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
    w, h = im.size
    target = 16 / 9
    if w / h > target:
        nw = int(h * target)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    # Límite estricto: <= 68 KB para la imagen 1200x675 (siempre < 100 KB como pidió el usuario)
    sizes = {"": 1200, "-800": 800, "-400": 400}
    limits = {"": 68_000, "-800": 42_000, "-400": 18_000}
    out = {}
    for suf, width in sizes.items():
        r = im.resize((width, round(width * 9 / 16)), Image.LANCZOS)
        q = 78
        while True:
            buf = io.BytesIO()
            r.save(buf, "WEBP", quality=q, method=6)
            if buf.tell() <= limits[suf] or q <= 38:
                break
            q -= 5
        p = outdir / f"{slug}{suf}.webp"
        p.write_bytes(buf.getvalue())
        out[suf] = buf.tell()
    return out

def job(slug, prompt, outdir):
    final = outdir / f"{slug}.webp"
    if final.exists():
        return slug, f"skip ({final.stat().st_size // 1024}KB)"
    rawp = RAW / f"{slug}.webp"
    if rawp.exists():
        b = rawp.read_bytes()
    else:
        last = None
        for _ in range(3):
            try:
                b = call(slug, prompt)
                break
            except Exception as e:
                last = e
        else:
            return slug, f"ERROR {last}"
        rawp.write_bytes(b)
    sizes = save_variants(slug, b, outdir)
    return slug, f"ok {sizes[''] // 1024}KB"

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "home"
    tasks = []
    if mode == "home":
        for s, p in HOME_PROMPTS.items():
            tasks.append((s, p, ROOT / "public/img/ambiente"))
    elif mode == "articles":
        for f in sorted((ROOT / "src/content/articles").glob("*.json")):
            a = json.loads(f.read_text())
            tasks.append((a["slug"], a["image"]["prompt"], ROOT / "public/img/articulos"))
    elif mode == "one":
        tasks.append((sys.argv[2], sys.argv[3], ROOT / "public/img/ambiente"))
    with cf.ThreadPoolExecutor(max_workers=5) as ex:
        for slug, status in ex.map(lambda t: job(*t), tasks):
            print(slug, status, flush=True)

if __name__ == "__main__":
    main()
