import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-sync-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY =
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const SITE = "https://arenerosinteligentes.com";
const ALLOWED_MODELS = ["gpt-4o-mini", "gpt-4o"];
const AMAZON_TAG_ES = "arenerosinteligentes-21";
const AMAZON_TAG_US = "arenerosinteligentes-20";
const AMAZON_ENRICH_TIMEOUT_MS = 2200;

export interface ArticleRow {
  slug: string;
  title: string;
  category: string;
  category_name: string;
  excerpt: string | null;
  featured_image: string | null;
  read_time: string | null;
  search_text: string | null;
}

export interface ArticleCard {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  url: string;
  image: string;
  readTime: string;
  excerpt: string;
}

export interface AmazonProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlES: string;
  urlUS: string;
  asin?: string | null;
  image?: string | null;
  priceDisplay?: string | null;
  listPriceDisplay?: string | null;
  savingsPercentage?: number | null;
  inStock?: boolean;
  isOutOfStock?: boolean;
  availabilityMessage?: string | null;
  fetchedAt?: string | null;
  live?: boolean;
  ctaLabel?: string;
}

interface CuratedAmazonProduct extends AmazonProductCard {
  queryES: string;
  asinES?: string;
}

const AMAZON_PRODUCTS: Record<string, CuratedAmazonProduct> = {
  "petkit-pura-max-2": {
    id: "petkit-pura-max-2",
    badge: "🏆 #1 Más Vendido · Cilindro 76L Anti-Fugas",
    title:
      "PETKIT Pura Max 2 — Arenero Autolimpiable Inteligente 76L con Sensores xSecure",
    subtitle:
      "Cilindro impermeable ShieldBase 360° sin juntas, 11 sensores de seguridad, control total por App WiFi y triple desodorización.",
    queryES:
      "PETKIT Pura Max 2 arenero autolimpiable inteligente gatos automatico",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "PETKIT Pura Max 2 arenero autolimpiable inteligente gatos automatico"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "PETKIT PuraMax 2 Self Cleaning Cat Litter Box Automatic"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "neakasa-m1-open": {
    id: "neakasa-m1-open",
    badge: "🐈 #1 Mejor Arenero Abierto (Gatos Grandes)",
    title:
      "Neakasa M1 Open-Top — Arenero Automático Abierto para Gatos Grandes y Miedosos",
    subtitle:
      "Diseño abierto sin techo que elimina la claustrofobia felina, ideal para Maine Coon y gatos grandes, con cajón de 11.2 L.",
    queryES: "Neakasa M1 arenero autolimpiable abierto gatos automatico",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "Neakasa M1 arenero autolimpiable abierto gatos automatico"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "Neakasa M1 Open Top Self Cleaning Cat Litter Box"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "litter-robot-4": {
    id: "litter-robot-4",
    badge: "👑 Gama Ultra-Premium · Láser OmniSense",
    title:
      "Litter-Robot 4 Whisker — Arenero Rotatorio Premium con Sensores Láser y Radar",
    subtitle:
      "Tecnología de cortina láser y sensores de peso de alta precisión, apertura frontal extra amplia y 34 dB WhisperQuiet.",
    queryES:
      "Litter Robot 4 Whisker arenero autolimpiable automatico gatos premium",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "Litter Robot 4 Whisker arenero autolimpiable automatico gatos premium"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "Litter-Robot 4 Whisker Automatic Self Cleaning Cat Litter Box"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "petkit-purobot-ultra": {
    id: "petkit-purobot-ultra",
    badge: "📹 Nuevo con Cámara IA 180° + Empacado Auto",
    title:
      "PETKIT Purobot Ultra — Arenero Inteligente con Cámara IA y Sellado Automático",
    subtitle:
      "Reconocimiento facial multi-gato mediante cámara 1080p, análisis visual de heces/orina y sellado de bolsa sin contacto.",
    queryES: "PETKIT Purobot Ultra camara IA arenero autolimpiable gatos",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "PETKIT Purobot Ultra camara IA arenero autolimpiable gatos"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "PETKIT Purobot Ultra AI Camera Self Cleaning Cat Litter Box"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "meowant-mw-sc01": {
    id: "meowant-mw-sc01",
    badge: "💸 Mejor Calidad/Precio Compacto (13.5 cm)",
    title:
      "MeoWant MW-SC01 / MW-SC02 — Arenero Autolimpiable Silencioso con Entrada Baja",
    subtitle:
      "El superventas compacto de entrada baja (13.5 cm) ideal para pisos pequeños, gatitos mayores de 1.5 kg y gatos senior.",
    queryES: "MeoWant arenero autolimpiable gatos automatico WiFi",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "MeoWant arenero autolimpiable gatos automatico WiFi"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "MeoWant Self Cleaning Cat Litter Box Automatic WiFi"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "catlink-scooper-pro": {
    id: "catlink-scooper-pro",
    badge: "🏥 Mejor Telemetría Multi-Gato + Cajón 13L",
    title:
      "CATLINK Scooper Pro Ultra / BayMax — Arenero Automático con Cajón Gigante de 13 L",
    subtitle:
      "Cajón inferior de 13 litros (hasta 21 días), filtro de carbón + UV y gráficos clínicos por gato en la App CATLINK.",
    queryES: "CATLINK Scooper Pro arenero autolimpiable automatico gatos",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "CATLINK Scooper Pro arenero autolimpiable automatico gatos"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "CATLINK Self Cleaning Cat Litter Box Scooper Pro Luxury"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "litter-bentonita-ultra": {
    id: "litter-bentonita-ultra",
    badge: "🪨 #1 Arena Bentonita para Areneros Automáticos",
    title:
      "Arena de Bentonita Sódica Ultra-Aglomerante 99.9% Libre de Polvo (Grano Fino 1-2 mm)",
    subtitle:
      "Forma bolas compactas en 3 segundos que no se rompen al girar el tambor ni ensucian los sensores láser.",
    queryES: "arena aglomerante gatos bentonita sin polvo carbon activado",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "arena aglomerante gatos bentonita sin polvo carbon activado"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "Dr Elseys Ultra Boxiecat Pro Clumping Clay Cat Litter Dust Free"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "litter-tofu-pellets": {
    id: "litter-tofu-pellets",
    badge: "🌱 #1 Arena de Tofu Corto (1.5 mm) Compatible",
    title:
      "Arena Vegetal de Tofu en Micro-Pellets (1.5 mm) para Areneros Inteligentes",
    subtitle:
      "Micro-pellets cortos diseñados para pasar por las rejillas de Petkit, Neakasa, Catlink y Litter-Robot sin desperdicio.",
    queryES: "arena tofu gatos aglomerante pellets finos arenero automatico",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "arena tofu gatos aglomerante pellets finos arenero automatico"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "PIDAN PETKIT Tofu Cat Litter Clumping Flushable Automatic Litter Box"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "bags-deodorizer-pack": {
    id: "bags-deodorizer-pack",
    badge: "🛍️ Pack Ahorro Bolsas + Desodorizador N50",
    title:
      "Pack de Bolsas de Recambio Ultra-Gruesas con Cordón + Recambios Desodorizantes N50",
    subtitle:
      "Bolsas de polietileno reforzado anti-desgarros y bloques neutralizadores de amoníaco para el cajón de residuos.",
    queryES:
      "bolsas recambio arenero autolimpiable PETKIT N50 desodorizante carbon",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "bolsas recambio arenero autolimpiable PETKIT N50 desodorizante carbon"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "Automatic Cat Litter Box Liner Bags Drawstring PETKIT N50 Deodorizer"
    )}&tag=${AMAZON_TAG_US}`,
  },
  "mat-honeycomb-xxl": {
    id: "mat-honeycomb-xxl",
    badge: "🐾 #1 Alfombrilla Atrapa-Arena Panal XXL",
    title:
      "Alfombrilla Panal EVA Doble Capa Impermeable XXL (90×60 cm) + Rampa Escalón",
    subtitle:
      "Atrapa el 95% de los granos que salen en las patas del gato al saltar del arenero inteligente.",
    queryES: "alfombrilla arenero gatos doble capa panal impermeable XXL",
    urlES: `https://www.amazon.es/s?k=${encodeURIComponent(
      "alfombrilla arenero gatos doble capa panal impermeable XXL"
    )}&tag=${AMAZON_TAG_ES}`,
    urlUS: `https://www.amazon.com/s?k=${encodeURIComponent(
      "Double Layer Honeycomb Cat Litter Trapping Mat Waterproof XXL"
    )}&tag=${AMAZON_TAG_US}`,
  },
};

function applyTagES(rawUrl: string | null | undefined, fallback: string): string {
  if (!rawUrl) return fallback;
  try {
    const parsed = new URL(rawUrl);
    if (/amazon\.es$/i.test(parsed.hostname)) {
      parsed.searchParams.set("tag", AMAZON_TAG_ES);
      return parsed.toString();
    }
    return rawUrl;
  } catch {
    return fallback;
  }
}

function toPublicCard(
  curated: CuratedAmazonProduct,
  region: "ES" | "US"
): AmazonProductCard {
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
  return {
    id: curated.id,
    badge: curated.badge,
    title: curated.title,
    subtitle: curated.subtitle,
    urlES: curated.urlES,
    urlUS: curated.urlUS,
    live: false,
    ctaLabel: `Ver oferta hoy en ${storeName}`,
  };
}

function mergeLiveItem(
  curated: CuratedAmazonProduct,
  liveItem: Record<string, any> | null
): AmazonProductCard {
  const base = toPublicCard(curated, "ES");
  if (!liveItem) return base;

  const avail = String(liveItem.availability_type || "").toUpperCase();
  const isOut =
    typeof liveItem.is_out_of_stock === "boolean"
      ? liveItem.is_out_of_stock
      : avail === "OUT_OF_STOCK" ||
        avail === "UNAVAILABLE" ||
        avail === "PREORDER_UNAVAILABLE";
  const inStock =
    typeof liveItem.in_stock === "boolean"
      ? liveItem.in_stock
      : !isOut &&
        (avail === "IN_STOCK" ||
          avail === "IN_STOCK_SCARCE" ||
          Boolean(liveItem.price_display));

  const image =
    liveItem.image_large_url || liveItem.image_medium_url || null;
  const priceDisplay =
    typeof liveItem.price_display === "string" && liveItem.price_display
      ? liveItem.price_display
      : null;
  const listPriceDisplay =
    typeof liveItem.list_price_display === "string" &&
    liveItem.list_price_display
      ? liveItem.list_price_display
      : null;
  const savingsPercentage =
    typeof liveItem.savings_percentage === "number" &&
    liveItem.savings_percentage > 0
      ? Math.round(liveItem.savings_percentage)
      : null;

  return {
    ...base,
    asin: liveItem.asin || curated.asinES || null,
    image,
    priceDisplay,
    listPriceDisplay,
    savingsPercentage,
    inStock,
    isOutOfStock: isOut,
    availabilityMessage: liveItem.availability_message || null,
    fetchedAt: liveItem.fetched_at || null,
    live: Boolean(priceDisplay || image),
    urlES: applyTagES(liveItem.detail_page_url, curated.urlES),
    ctaLabel: isOut
      ? "Ver alternativas en Amazon.es"
      : priceDisplay
      ? `Ver oferta (${priceDisplay}) en Amazon.es`
      : "Ver oferta hoy en Amazon.es",
  };
}

async function enrichProductES(
  curated: CuratedAmazonProduct
): Promise<AmazonProductCard> {
  try {
    const nowIso = new Date().toISOString();

    // 1. Check amazon_products_cache by ASIN if available
    if (curated.asinES) {
      const { data: prodRow } = await supabase
        .from("amazon_products_cache")
        .select(
          "asin,title,detail_page_url,image_large_url,image_medium_url,price_display,list_price_display,savings_percentage,availability_type,availability_message,fetched_at"
        )
        .eq("country", "ES")
        .eq("partner_tag", AMAZON_TAG_ES)
        .eq("asin", curated.asinES)
        .gt("expires_at", nowIso)
        .maybeSingle();

      if (prodRow) {
        return mergeLiveItem(curated, prodRow);
      }
    }

    // 2. Check amazon_search_cache by normalized query_key
    const cleanKeywords = curated.queryES.trim().slice(0, 140);
    const queryKey = `all:${cleanKeywords.toLowerCase()}`;
    const { data: searchCacheRow } = await supabase
      .from("amazon_search_cache")
      .select("items")
      .eq("country", "ES")
      .eq("query_key", queryKey)
      .eq("partner_tag", AMAZON_TAG_ES)
      .gt("expires_at", nowIso)
      .maybeSingle();

    if (
      searchCacheRow &&
      Array.isArray(searchCacheRow.items) &&
      searchCacheRow.items.length > 0
    ) {
      return mergeLiveItem(
        curated,
        searchCacheRow.items[0] as Record<string, any>
      );
    }

    // 3. Call amazon-products Edge Function with strict 2200ms timeout
    if (!SUPABASE_URL) return toPublicCard(curated, "ES");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AMAZON_ENRICH_TIMEOUT_MS);
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/amazon-products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(SUPABASE_SERVICE_ROLE_KEY
            ? { Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` }
            : {}),
        },
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          keywords: cleanKeywords,
          limit: 1,
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) return toPublicCard(curated, "ES");
      const data = await res.json().catch(() => null);
      const first =
        Array.isArray(data?.results) && data.results.length > 0
          ? data.results[0]
          : null;
      return mergeLiveItem(curated, first);
    } catch {
      clearTimeout(timer);
      return toPublicCard(curated, "ES");
    }
  } catch {
    return toPublicCard(curated, "ES");
  }
}

async function enrichRecommendedProducts(
  curatedList: CuratedAmazonProduct[],
  region: "ES" | "US"
): Promise<AmazonProductCard[]> {
  if (curatedList.length === 0) return [];
  if (region !== "ES") {
    return curatedList.map((p) => toPublicCard(p, "US"));
  }
  return await Promise.all(curatedList.map((p) => enrichProductES(p)));
}

function calculateCostUsd(
  model: string,
  promptTokens: number,
  completionTokens: number
): number {
  if (model.includes("mini")) {
    return Number(
      (promptTokens * 0.00000015 + completionTokens * 0.0000006).toFixed(6)
    );
  }
  return Number(
    (promptTokens * 0.0000025 + completionTokens * 0.00001).toFixed(6)
  );
}

const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const STOPWORDS = new Set([
  "como",
  "cual",
  "cuales",
  "que",
  "quien",
  "donde",
  "cuando",
  "por",
  "para",
  "con",
  "sin",
  "una",
  "uno",
  "los",
  "las",
  "del",
  "al",
  "hola",
  "quiero",
  "puedo",
  "recomienda",
  "mejor",
  "mejores",
  "sobre",
  "mas",
  "muy",
  "tiene",
  "tengo",
  "gato",
  "gatos",
  "arenero",
  "areneros",
]);

function extractTokens(text: string): string[] {
  return norm(text)
    .split(" ")
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
}

let catalogCache: {
  at: number;
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
} | null = null;

async function loadCatalog(): Promise<{
  rows: ArticleRow[];
  bySlug: Map<string, ArticleRow>;
}> {
  if (
    catalogCache &&
    Date.now() - catalogCache.at < 10 * 60 * 1000 &&
    catalogCache.rows.length > 0
  ) {
    return catalogCache;
  }
  const { data } = await supabase
    .from("areneros_articles")
    .select(
      "slug, title, category, category_name, excerpt, featured_image, read_time, search_text"
    )
    .eq("active", true)
    .range(0, 999);

  const rows: ArticleRow[] = [];
  const bySlug = new Map<string, ArticleRow>();
  if (Array.isArray(data)) {
    for (const r of data as ArticleRow[]) {
      if (!bySlug.has(r.slug)) {
        bySlug.set(r.slug, r);
        rows.push(r);
      }
    }
  }
  catalogCache = { at: Date.now(), rows, bySlug };
  return catalogCache;
}

function toArticleCard(r: ArticleRow): ArticleCard {
  const img = r.featured_image || "/img/ambiente/home-hero-arenero.webp";
  const url =
    r.slug === r.category
      ? `${SITE}/${r.category}/`
      : `${SITE}/${r.category}/${r.slug}/`;
  return {
    slug: r.slug,
    title: r.title,
    category: r.category,
    categoryName: r.category_name,
    url,
    image: img.startsWith("http") ? img : `${SITE}${img}`,
    readTime: r.read_time || "7 min",
    excerpt: (r.excerpt || "").slice(0, 145),
  };
}

function searchArticles(
  rows: ArticleRow[],
  userMessage: string,
  historyText: string,
  limit = 14
): ArticleRow[] {
  const primaryTokens = extractTokens(userMessage);
  const contextTokens = extractTokens(historyText).filter(
    (t) => !primaryTokens.includes(t)
  );
  const fullPhrase = norm(userMessage);

  const starterSlugs = [
    "mejores-areneros-inteligentes-calidad-precio",
    "litter-robot-4-vs-petkit-pura-max-2",
    "neakasa-m1-arenero-abierto",
    "petkit-pura-max-2",
    "mejores-arenas-aglomerantes-para-arenero-automatico",
    "como-acostumbrar-gato-miedoso-arenero-inteligente",
    "como-calibrar-bascula-sensor-peso-arenero",
    "como-eliminar-olor-amoniaco-arenero-inteligente",
  ];

  if (primaryTokens.length === 0 && contextTokens.length === 0) {
    const picked: ArticleRow[] = [];
    for (const s of starterSlugs) {
      const f = rows.find((r) => r.slug === s);
      if (f) picked.push(f);
    }
    return picked.length > 0 ? picked : rows.slice(0, 8);
  }

  const scored: Array<{ r: ArticleRow; score: number }> = [];
  for (const r of rows) {
    const titleNorm = norm(r.title);
    const catNorm = norm(`${r.category_name} ${r.category}`);
    const bodyNorm =
      r.search_text || `${titleNorm} ${catNorm} ${norm(r.excerpt || "")}`;

    let score = 0;
    if (fullPhrase.length >= 5 && titleNorm.includes(fullPhrase)) score += 45;

    let matchedPrimary = 0;
    for (const tok of primaryTokens) {
      if (titleNorm.includes(tok)) {
        score += 16;
        matchedPrimary++;
      } else if (catNorm.includes(tok)) {
        score += 9;
        matchedPrimary++;
      } else if (bodyNorm.includes(tok)) {
        score += 5;
        matchedPrimary++;
      }
    }
    if (matchedPrimary >= 2) score += matchedPrimary * 8;
    if (starterSlugs.includes(r.slug)) score += 5;

    for (const cTok of contextTokens.slice(-5)) {
      if (titleNorm.includes(cTok)) score += 3;
    }

    if (score > 0) scored.push({ r, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.r);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (b: unknown, status = 200) =>
    new Response(JSON.stringify(b), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const body =
      req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const mode = body.mode || (req.method === "GET" ? "config" : "chat");

    // 0. Seed / Sync articles endpoint
    if (mode === "seed_articles") {
      const syncKey = req.headers.get("x-sync-key") || "";
      if (syncKey !== "areneros-sync-2026") {
        return json({ error: "No autorizado" }, 401);
      }
      const rows = Array.isArray(body.articles) ? body.articles : [];
      if (rows.length === 0) return json({ error: "Sin artículos" }, 400);
      const { error } = await supabase
        .from("areneros_articles")
        .upsert(rows, { onConflict: "slug" });
      if (error) return json({ error: error.message }, 500);
      catalogCache = null;
      return json({ success: true, count: rows.length });
    }

    // 1. Load live config
    const { data: configRow } = await supabase
      .from("areneros_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.35,
      max_messages_per_session: 25,
      daily_budget_usd: 5.0,
      welcome_message:
        "¡Hola! 🐱 Soy tu Asesor Felino IA de ArenerosInteligentes.com. Cuéntame cuántos gatos tienes, cuánto pesan o tu presupuesto y te recomiendo el arenero autolimpiable, arena o accesorio ideal en Amazon, además de resolver cualquier duda técnica de nuestras 250 guías.",
      custom_instructions: "",
    };

    const activeModel = ALLOWED_MODELS.includes(config.ai_model)
      ? config.ai_model
      : "gpt-4o-mini";

    if (mode === "config" || req.method === "GET") {
      return json({
        is_enabled: config.is_enabled,
        welcome_message: config.welcome_message,
        ai_model: activeModel,
        max_messages_per_session: config.max_messages_per_session,
      });
    }

    // 2. Track click on an article or Amazon product
    if (mode === "track_click") {
      const {
        session_id,
        visitor_id,
        article_slug,
        article_title,
        category,
        target_url,
        page_url,
      } = body;
      if (target_url) {
        await supabase.from("areneros_chat_clicks").insert({
          session_id: session_id || null,
          visitor_id: String(visitor_id || "anon").slice(0, 80),
          article_slug: article_slug ? String(article_slug).slice(0, 180) : null,
          article_title: article_title
            ? String(article_title).slice(0, 240)
            : null,
          category: category ? String(category).slice(0, 80) : null,
          target_url: String(target_url).slice(0, 500),
          page_url: page_url ? String(page_url).slice(0, 500) : null,
        });

        if (session_id) {
          const { data: sess } = await supabase
            .from("areneros_chat_sessions")
            .select("clicks_count, clicked_urls")
            .eq("id", session_id)
            .maybeSingle();
          if (sess) {
            const urls = Array.isArray(sess.clicked_urls)
              ? sess.clicked_urls
              : [];
            if (!urls.includes(target_url)) urls.push(target_url);
            await supabase
              .from("areneros_chat_sessions")
              .update({
                clicks_count: (sess.clicks_count || 0) + 1,
                clicked_urls: urls,
              })
              .eq("id", session_id);
          }
        }
      }
      return json({ success: true });
    }

    // 3. Chat Completion
    if (!config.is_enabled) {
      return json({
        reply: `En este momento el Asesor Felino IA está en mantenimiento breve. Puedes ver nuestras comparativas en [ArenerosInteligentes.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Ver Top 7 en Amazon", "Comparativas VS"],
        disabled: true,
      });
    }

    const userMessage = String(body.message || "").trim().slice(0, 1000);
    if (!userMessage) return json({ error: "Mensaje vacío" }, 400);

    const visitorId = String(
      body.visitor_id || "ai-" + crypto.randomUUID().slice(0, 8)
    ).slice(0, 80);
    const region: "ES" | "US" = body.region === "US" ? "US" : "ES";
    const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
    const pageUrl = String(body.page_url || SITE + "/").slice(0, 500);
    const userAgent = String(
      body.user_agent || req.headers.get("user-agent") || ""
    ).slice(0, 300);
    const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
    let sessionId: string | null = body.session_id || null;

    // Load or create session
    let existingSession: any = null;
    if (sessionId) {
      const { data: s } = await supabase
        .from("areneros_chat_sessions")
        .select("*")
        .eq("id", sessionId)
        .maybeSingle();
      existingSession = s;
    }

    if (!existingSession) {
      const { data: created, error: createErr } = await supabase
        .from("areneros_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          user_agent: userAgent,
          first_user_message: userMessage.slice(0, 250),
          last_user_message: userMessage.slice(0, 250),
          messages_count: 1,
          model_used: activeModel,
        })
        .select("*")
        .single();

      if (!createErr && created) {
        existingSession = created;
        sessionId = created.id;
      }
    }

    if (sessionId) {
      await supabase.from("areneros_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: userMessage,
      });
    }

    const catalog = await loadCatalog();
    const recentHistoryText = history
      .slice(-3)
      .map((h: any) => h?.content || "")
      .join(" ");
    const candidateRows = searchArticles(
      catalog.rows,
      userMessage,
      recentHistoryText,
      14
    );

    const candidatesPrompt =
      candidateRows.length > 0
        ? candidateRows
            .map((r) => {
              const u =
                r.slug === r.category
                  ? `${SITE}/${r.category}/`
                  : `${SITE}/${r.category}/${r.slug}/`;
              return `- SLUG: "${r.slug}" | TÍTULO: "${r.title}" | CATEGORÍA: ${r.category_name} | URL: ${u} | RESUMEN: ${(r.excerpt || "").slice(0, 140)}`;
            })
            .join("\n")
        : "No se encontraron artículos exactos con esos términos.";

    const amazonCatalogPrompt = Object.values(AMAZON_PRODUCTS)
      .map(
        (p) =>
          `- PRODUCT_ID: "${p.id}" | ${p.badge} | NOMBRE: "${p.title}" | DETALLE: ${p.subtitle} | URL_${region}: ${region === "ES" ? p.urlES : p.urlUS}`
      )
      .join("\n");

    const systemPrompt = `Eres el Asesor Técnico y Etólogo Felino IA Oficial de ArenerosInteligentes.com (${SITE}), el portal líder en español con 250 guías sobre areneros inteligentes autolimpiables, arenas aglomerantes, sensores xSecure, control de olores y salud urinaria felina (fundado por Carlos Lingan Borja, info@charlielingan.com).

Tu doble misión es:
1. RESPONDER TODAS LAS DUDAS DEL USUARIO con rigor técnico y empatía felina:
   - Qué arenero elegir según el peso del gato (mínimo 1.5 kg para modo automático; para gatos grandes/Maine Coon recomendar Neakasa M1 abierto o Petkit Pura Max 2 de 76 L), número de gatos, nivel de ruido (<35 dB), qué arena usar (bentonita sódica grano fino 1-2 mm o micro-pellets de tofu de 1.5 mm), cómo acostumbrar a un gato miedoso, cómo calibrar la báscula (suelo firme, 5 cm de la pared) o eliminar olores con bloques N50 y limpiador enzimático sin lejía.
   - Enlazar en tu respuesta a entre 1 y 3 guías de nuestro listado inferior usando Markdown exacto: [Título](${SITE}/categoria/slug/) e incluir sus slugs en "recommended_slugs".
2. AYUDAR ACTIVAMENTE A QUE COMPREN EL PRODUCTO IDEAL EN AMAZON (${storeName}):
   - Recomienda siempre el modelo o consumible exacto de nuestro CATÁLOGO AMAZON OFICIAL de abajo.
   - Incluye en tu texto un enlace Markdown directo al producto en ${storeName} usando su URL_${region} exacta y añade entre 1 y 2 IDs en "recommended_product_ids".
   - NO inventes precios exactos en texto (los precios reales en vivo se muestran automáticamente en las tarjetas visuales).

CATÁLOGO AMAZON OFICIAL (${storeName}):
${amazonCatalogPrompt}

ARTÍCULOS ENCONTRADOS EN ARENEROSINTELIGENTES.COM:
${candidatesPrompt}

Responde ÚNICAMENTE con un objeto JSON válido con estas 4 llaves exactas:
{
  "reply": "Tu respuesta experta en español con enlaces Markdown a nuestras guías y al producto en ${storeName}",
  "recommended_slugs": ["slug-1", "slug-2"],
  "recommended_product_ids": ["petkit-pura-max-2"],
  "suggested_options": ["Opción 1", "Opción 2", "Opción 3"]
}`;

    const chatMessages: any[] = [{ role: "system", content: systemPrompt }];
    for (const h of history) {
      if (
        h &&
        (h.role === "user" || h.role === "assistant") &&
        typeof h.content === "string"
      ) {
        chatMessages.push({ role: h.role, content: h.content.slice(0, 1200) });
      }
    }
    chatMessages.push({ role: "user", content: userMessage });

    const openaiRes = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: activeModel,
          messages: chatMessages,
          temperature: Number(config.temperature) || 0.35,
          max_tokens: 900,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!openaiRes.ok) {
      throw new Error("OpenAI status " + openaiRes.status);
    }

    const openaiData = await openaiRes.json();
    const rawContent = openaiData.choices?.[0]?.message?.content || "{}";
    let parsed: any = {};
    try {
      parsed = JSON.parse(rawContent);
    } catch {
      parsed = {
        reply: rawContent,
        recommended_slugs: candidateRows.slice(0, 2).map((r) => r.slug),
        recommended_product_ids: ["petkit-pura-max-2"],
        suggested_options: [
          "¿Mejor arenero para gatos grandes?",
          "¿Bentonita o arena de tofu?",
          "¿Cómo adaptar a un gato miedoso?",
        ],
      };
    }

    const slugs: string[] = Array.isArray(parsed.recommended_slugs)
      ? parsed.recommended_slugs.slice(0, 3)
      : [];
    const recommendedArticles: ArticleCard[] = slugs
      .map((s) => catalog.bySlug.get(s))
      .filter((r): r is ArticleRow => Boolean(r))
      .map(toArticleCard);

    const rawProductIds: string[] = Array.isArray(parsed.recommended_product_ids)
      ? parsed.recommended_product_ids.slice(0, 2)
      : [];
    let curatedProducts: CuratedAmazonProduct[] = rawProductIds
      .map((id) => AMAZON_PRODUCTS[id])
      .filter((p): p is CuratedAmazonProduct => Boolean(p));

    if (curatedProducts.length === 0) {
      curatedProducts = [AMAZON_PRODUCTS["petkit-pura-max-2"]];
    }

    // Enrich recommended_products with Amazon Creators API ES live data (2200ms timeout, silent fallback)
    const recommendedProducts = await enrichRecommendedProducts(
      curatedProducts,
      region
    );

    const suggestedOptions: string[] = Array.isArray(parsed.suggested_options)
      ? parsed.suggested_options
          .slice(0, 3)
          .map((s: unknown) => String(s).slice(0, 72))
      : [];

    const replyText: string =
      parsed.reply ||
      `Te recomiendo explorar nuestro ranking en [ArenerosInteligentes.com](${SITE}/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/).`;

    const promptTokens = openaiData.usage?.prompt_tokens || 0;
    const completionTokens = openaiData.usage?.completion_tokens || 0;
    const totalTokens =
      openaiData.usage?.total_tokens || promptTokens + completionTokens;
    const costUsd = calculateCostUsd(
      activeModel,
      promptTokens,
      completionTokens
    );

    if (sessionId && existingSession) {
      await supabase.from("areneros_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: replyText,
        recommended_articles: recommendedArticles,
        recommended_products: recommendedProducts,
        suggested_options: suggestedOptions,
        model: activeModel,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        cost_usd: costUsd,
      });

      const prevRecs: string[] = Array.isArray(
        existingSession.recommended_articles
      )
        ? existingSession.recommended_articles
        : [];
      for (const ra of recommendedArticles) {
        if (!prevRecs.includes(ra.title)) prevRecs.push(ra.title);
      }
      for (const rp of recommendedProducts) {
        const label = `[Amazon] ${rp.title}`;
        if (!prevRecs.includes(label)) prevRecs.push(label);
      }

      await supabase
        .from("areneros_chat_sessions")
        .update({
          last_user_message: userMessage.slice(0, 250),
          messages_count: (existingSession.messages_count || 1) + 2,
          recommended_articles: prevRecs.slice(0, 30),
          prompt_tokens: (existingSession.prompt_tokens || 0) + promptTokens,
          completion_tokens:
            (existingSession.completion_tokens || 0) + completionTokens,
          total_tokens: (existingSession.total_tokens || 0) + totalTokens,
          estimated_cost_usd: Number(
            (Number(existingSession.estimated_cost_usd || 0) + costUsd).toFixed(
              6
            )
          ),
          model_used: activeModel,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    await supabase.from("token_usage").insert({
      source: "arenerosinteligentes.com",
      content_type: "ai_chat",
      model: activeModel,
      prompt_tokens: promptTokens,
      completion_tokens: completionTokens,
      total_tokens: totalTokens,
      images_generated: 0,
      estimated_cost_usd: costUsd,
      slug: sessionId || visitorId,
    });

    return json({
      session_id: sessionId,
      reply: replyText,
      recommended_articles: recommendedArticles,
      recommended_products: recommendedProducts,
      suggested_options: suggestedOptions,
      model: activeModel,
    });
  } catch (err: any) {
    return json(
      {
        error: err.message || "Error interno",
        reply: `Puedes explorar nuestras 250 guías en [ArenerosInteligentes.com](${SITE}/).`,
        recommended_articles: [],
        recommended_products: [],
        suggested_options: ["Intentar de nuevo"],
      },
      500
    );
  }
});
