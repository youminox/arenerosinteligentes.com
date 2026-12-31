import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResponse {
  ok: boolean;
  action: "bundle";
  country: "ES";
  partner_tag: string;
  live: boolean;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface AmazonVariationsResponse {
  ok: boolean;
  action: "variations";
  country: "ES";
  partner_tag: string;
  asin: string;
  live: boolean;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

export interface AmazonSearchResponse {
  ok: boolean;
  action: "search";
  country: "ES";
  partner_tag: string;
  live: boolean;
  results: AmazonLiveItem[];
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
}

interface CacheEntry<T> {
  at: number;
  data: T;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResponse>>();
const bundleInFlight = new Map<string, Promise<AmazonBundleResponse | null>>();

const variationsCache = new Map<string, CacheEntry<AmazonVariationsResponse>>();
const variationsInFlight = new Map<
  string,
  Promise<AmazonVariationsResponse | null>
>();

const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const searchInFlight = new Map<string, Promise<AmazonLiveItem[]>>();

export function ensureAffiliateTagES(
  rawUrl: string | null | undefined,
  fallbackUrl: string
): string {
  if (!rawUrl) return fallbackUrl;
  try {
    const parsed = new URL(rawUrl);
    if (/amazon\.es$/i.test(parsed.hostname)) {
      parsed.searchParams.set("tag", AMAZON_TAG_ES);
      return parsed.toString();
    }
    return rawUrl;
  } catch {
    return fallbackUrl;
  }
}

export function formatAmazonTimestampES(iso?: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}

function normalizeAsins(asins?: string[]): string[] {
  if (!Array.isArray(asins)) return [];
  return Array.from(
    new Set(
      asins
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  )
    .sort()
    .slice(0, 10);
}

function normalizeQueries(queries?: string[]): string[] {
  if (!Array.isArray(queries)) return [];
  return Array.from(
    new Set(
      queries
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  ).slice(0, 6);
}

export async function fetchAmazonBundleES(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse | null> {
  const asins = normalizeAsins(req.asins);
  const searchQueries = normalizeQueries(req.searchQueries);
  const rawVarAsin = String(req.variationAsin || "").trim().toUpperCase();
  const variationAsin = ASIN_RE.test(rawVarAsin) ? rawVarAsin : "";

  if (asins.length === 0 && searchQueries.length === 0 && !variationAsin) {
    return null;
  }

  const cacheKey = JSON.stringify({
    asins,
    searchQueries: [...searchQueries].sort(),
    variationAsin,
    tag: AMAZON_TAG_ES,
  });

  const cached = bundleCache.get(cacheKey);
  if (cached && Date.now() - cached.at < CLIENT_CACHE_TTL_MS) {
    return cached.data;
  }

  const existing = bundleInFlight.get(cacheKey);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonBundleResponse | null> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6500);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asins,
          search_queries: searchQueries,
          variation_asin: variationAsin || undefined,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) return null;
      const data = (await res.json()) as AmazonBundleResponse;
      if (!data || !data.ok) return null;

      bundleCache.set(cacheKey, { at: Date.now(), data });

      // Seed sub-caches for individual search queries and variations
      if (data.searches) {
        for (const [q, items] of Object.entries(data.searches)) {
          if (Array.isArray(items) && items.length > 0) {
            searchCache.set(q.toLowerCase(), { at: Date.now(), data: items });
          }
        }
      }
      if (variationAsin && Array.isArray(data.variations)) {
        variationsCache.set(variationAsin, {
          at: Date.now(),
          data: {
            ok: true,
            action: "variations",
            country: "ES",
            partner_tag: data.partner_tag || AMAZON_TAG_ES,
            asin: variationAsin,
            live: data.variations.length > 0,
            dimensions: data.dimensions || [],
            variations: data.variations,
          },
        });
      }

      return data;
    } catch {
      return null;
    } finally {
      bundleInFlight.delete(cacheKey);
    }
  })();

  bundleInFlight.set(cacheKey, promise);
  return promise;
}

export async function fetchAmazonVariationsES(
  asin: string
): Promise<AmazonVariationsResponse | null> {
  const cleanAsin = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(cleanAsin)) return null;

  const cached = variationsCache.get(cleanAsin);
  if (cached && Date.now() - cached.at < CLIENT_CACHE_TTL_MS) {
    return cached.data;
  }

  const existing = variationsInFlight.get(cleanAsin);
  if (existing) return existing;

  const promise = (async (): Promise<AmazonVariationsResponse | null> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asin: cleanAsin,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) return null;
      const data = (await res.json()) as AmazonVariationsResponse;
      if (!data || !data.ok) return null;

      variationsCache.set(cleanAsin, { at: Date.now(), data });
      return data;
    } catch {
      return null;
    } finally {
      variationsInFlight.delete(cleanAsin);
    }
  })();

  variationsInFlight.set(cleanAsin, promise);
  return promise;
}

export async function fetchAmazonSearchES(
  keywords: string,
  limit = 3
): Promise<AmazonLiveItem[]> {
  const clean = String(keywords || "").trim();
  if (!clean) return [];
  const key = clean.toLowerCase();

  const cached = searchCache.get(key);
  if (cached && Date.now() - cached.at < CLIENT_CACHE_TTL_MS) {
    return cached.data.slice(0, limit);
  }

  const existing = searchInFlight.get(key);
  if (existing) {
    const items = await existing;
    return items.slice(0, limit);
  }

  const promise = (async (): Promise<AmazonLiveItem[]> => {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          keywords: clean,
          limit: Math.min(Math.max(limit, 1), 6),
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) return [];
      const data = (await res.json()) as AmazonSearchResponse;
      const results = Array.isArray(data?.results) ? data.results : [];
      if (results.length > 0) {
        searchCache.set(key, { at: Date.now(), data: results });
      }
      return results;
    } catch {
      return [];
    } finally {
      searchInFlight.delete(key);
    }
  })();

  searchInFlight.set(key, promise);
  const res = await promise;
  return res.slice(0, limit);
}
