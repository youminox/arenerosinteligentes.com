import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/areneros-images";
const TOKEN = "areneros-img-2026";
const ART_DIR = path.join(ROOT, "src/content/articles");
const OUT_DIR = path.join(ROOT, "public/img/articulos");
const AMB_DIR = path.join(ROOT, "public/img/ambiente");
const PLAN_PATH = path.join(ROOT, "data/expansion-200-plan.json");
const PROMPTS_PATH = path.join(ROOT, "data/used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(AMB_DIR, { recursive: true });

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const newPillars = ["ecosistema-smart-pet", "repuestos-y-reparacion-diy", "economia-y-ahorro-felino"];
const slugs = [...newPillars, ...plan.articles.map((a) => a.slug)];

const jobs = slugs.map((slug) => {
  const art = JSON.parse(fs.readFileSync(path.join(ART_DIR, `${slug}.json`), "utf8"));
  return {
    slug,
    prompt: art.image?.prompt || art.title,
    pillar: art.pillar,
    isPillar: Boolean(art.isPillar),
  };
});

async function fetchImageBytes(slug, prompt) {
  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-areneros-token": TOKEN,
        },
        body: JSON.stringify({ slug, prompt }),
      });
      const j = await r.json();
      if (!j.ok || !j.url) {
        throw new Error(j.error || `HTTP ${r.status}`);
      }
      const imgRes = await fetch(`${j.url}?t=${Date.now()}`);
      if (!imgRes.ok) throw new Error(`Download HTTP ${imgRes.status}`);
      const buf = Buffer.from(await imgRes.arrayBuffer());
      return { buf, model: j.model || "unknown" };
    } catch (err) {
      lastErr = err;
      await new Promise((res) => setTimeout(res, 1500 * attempt));
    }
  }
  throw lastErr;
}

async function optimizeToWebpUnder100KB(rawBuf, outFile) {
  const qualities = [74, 66, 58, 50, 42, 36];
  for (const q of qualities) {
    const out = await sharp(rawBuf)
      .resize(1200, 675, { fit: "cover", position: "centre" })
      .webp({ quality: q, effort: 5 })
      .toBuffer();
    if (out.length <= 95000) {
      fs.writeFileSync(outFile, out);
      return out.length;
    }
  }
  // Fallback 960x540 if still > 95KB
  for (const q of [55, 45, 36]) {
    const out = await sharp(rawBuf)
      .resize(960, 540, { fit: "cover", position: "centre" })
      .webp({ quality: q, effort: 6 })
      .toBuffer();
    if (out.length <= 95000) {
      fs.writeFileSync(outFile, out);
      return out.length;
    }
  }
  throw new Error(`Could not compress ${outFile} below 95KB`);
}

const stats = { ok: 0, skipped: 0, failed: [], models: {}, minBytes: Infinity, maxBytes: 0 };
let cursor = 0;
const CONCURRENCY = 8;

async function worker() {
  while (true) {
    const idx = cursor++;
    if (idx >= jobs.length) break;
    const job = jobs[idx];
    const outFile = path.join(OUT_DIR, `${job.slug}.webp`);
    if (fs.existsSync(outFile)) {
      const sz = fs.statSync(outFile).size;
      if (sz > 5000 && sz <= 102400) {
        stats.skipped++;
        stats.minBytes = Math.min(stats.minBytes, sz);
        stats.maxBytes = Math.max(stats.maxBytes, sz);
        continue;
      }
    }
    try {
      const { buf, model } = await fetchImageBytes(job.slug, job.prompt);
      const sz = await optimizeToWebpUnder100KB(buf, outFile);
      stats.ok++;
      stats.models[model] = (stats.models[model] || 0) + 1;
      stats.minBytes = Math.min(stats.minBytes, sz);
      stats.maxBytes = Math.max(stats.maxBytes, sz);
      if ((stats.ok + stats.skipped) % 20 === 0 || stats.ok + stats.skipped === jobs.length) {
        console.log(`Progress: ${stats.ok + stats.skipped}/${jobs.length} (ok=${stats.ok}, skip=${stats.skipped}, fail=${stats.failed.length})`);
      }
    } catch (err) {
      stats.failed.push({ slug: job.slug, error: String(err.message || err) });
      console.error(`FAIL [${job.slug}]: ${err.message || err}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

// Copy 3 new pillar images to public/img/ambiente/cat-<pillar>.webp
for (const p of newPillars) {
  const src = path.join(OUT_DIR, `${p}.webp`);
  const dst = path.join(AMB_DIR, `cat-${p}.webp`);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dst);
  }
}

// Update data/used-image-prompts.json
const usedPrompts = JSON.parse(fs.readFileSync(PROMPTS_PATH, "utf8"));
const existingSet = new Set(usedPrompts.prompts.filter((x) => !x.isExpansion).map((x) => x.slug));
const basePrompts = usedPrompts.prompts.filter((x) => existingSet.has(x.slug));
const expansionPrompts = jobs.map((j) => ({
  slug: j.slug,
  pillar: j.pillar,
  isExpansion: true,
  prompt: j.prompt,
}));
const updated = {
  generatedAt: new Date().toISOString(),
  totalExistingPrompts: basePrompts.length,
  totalExpansionPrompts: expansionPrompts.length,
  prompts: [...basePrompts, ...expansionPrompts],
};
fs.writeFileSync(PROMPTS_PATH, JSON.stringify(updated, null, 2) + "\n", "utf8");

console.log("\n=== SUMMARY ===");
console.log(JSON.stringify(stats, null, 2));
if (stats.failed.length > 0) {
  process.exit(1);
}
