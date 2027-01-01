"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AmazonProductRecommendation,
  AmazonStoreRegion,
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import {
  AmazonBundleResponse,
  AmazonLiveItem,
  AmazonLiveVariation,
  ensureAffiliateTagES,
  fetchAmazonBundleES,
  fetchAmazonSearchES,
  fetchAmazonVariationsES,
  formatAmazonTimestampES,
} from "@/lib/amazon-creators-client";
import { trackClick } from "@/lib/client-constants";

interface AmazonAffiliateBoxProps {
  variant: "verdict" | "vs" | "inline" | "showcase" | "sidebar";
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
  source?: string;
}

interface ResolvedLiveState {
  item: AmazonLiveItem | null;
  alternatives: AmazonLiveItem[];
  variations: AmazonLiveVariation[];
  selectedVariation: AmazonLiveVariation | null;
  effectiveImage: string | null;
  effectivePriceDisplay: string | null;
  effectiveListPriceDisplay: string | null;
  effectiveSavingsPct: number | null;
  effectiveInStock: boolean;
  effectiveOutOfStock: boolean;
  effectiveUrl: string;
  fetchedAt: string | null;
  isLivePrice: boolean;
}

function CategoryIcon({
  type,
  size = "md",
}: {
  type: AmazonProductRecommendation["categoryType"];
  size?: "sm" | "md" | "lg";
}) {
  const boxCls =
    size === "sm"
      ? "h-10 w-10 rounded-lg"
      : size === "lg"
      ? "h-16 w-16 rounded-2xl"
      : "h-12 w-12 rounded-xl";
  const iconCls = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-8 w-8" : "h-6 w-6";

  if (type === "open-top") {
    return (
      <div className={`flex ${boxCls} shrink-0 items-center justify-center bg-teal-500/15 text-teal-800 border border-teal-300/60`}>
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 15h18l-2 5H5l-2-5zM6 15V9a6 6 0 0112 0v6" />
        </svg>
      </div>
    );
  }
  if (type === "litter") {
    return (
      <div className={`flex ${boxCls} shrink-0 items-center justify-center bg-amber-500/15 text-amber-800 border border-amber-300/60`}>
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="8" cy="15" r="2.5" />
          <circle cx="15" cy="16" r="2" />
          <circle cx="12" cy="10" r="2.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
        </svg>
      </div>
    );
  }
  if (type === "bags-deodorizer") {
    return (
      <div className={`flex ${boxCls} shrink-0 items-center justify-center bg-emerald-500/15 text-emerald-800 border border-emerald-300/60`}>
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      </div>
    );
  }
  if (type === "mat-ramp") {
    return (
      <div className={`flex ${boxCls} shrink-0 items-center justify-center bg-sky-500/15 text-sky-800 border border-sky-300/60`}>
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 10h2m3 0h2m3 0h2M7 14h2m3 0h2m3 0h2" />
        </svg>
      </div>
    );
  }
  return (
    <div className={`flex ${boxCls} shrink-0 items-center justify-center bg-[#0b1820] text-[#8cc63f] border border-[#0093dd]/40 shadow-2xs`}>
      <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="11" r="7" />
        <ellipse cx="12" cy="11" rx="4" ry="3.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 19h10" />
      </svg>
    </div>
  );
}

function ProductThumb({
  imageUrl,
  alt,
  categoryType,
  boxClassName = "h-24 w-24",
  iconSize = "md",
}: {
  imageUrl: string | null;
  alt: string;
  categoryType: AmazonProductRecommendation["categoryType"];
  boxClassName?: string;
  iconSize?: "sm" | "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  if (!imageUrl || failed) {
    return <CategoryIcon type={categoryType} size={iconSize} />;
  }

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white p-2 shadow-2xs ${boxClassName}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

function LivePriceBlock({
  resolved,
  region,
  dark = false,
  compact = false,
}: {
  resolved: ResolvedLiveState;
  region: AmazonStoreRegion;
  dark?: boolean;
  compact?: boolean;
}) {
  if (region !== "ES") return null;
  if (!resolved.isLivePrice && !resolved.effectiveOutOfStock) return null;

  return (
    <div className={compact ? "mt-2" : "mt-3"}>
      {resolved.isLivePrice && resolved.effectivePriceDisplay && (
        <div className="flex flex-wrap items-baseline gap-2">
          <span
            className={`font-display font-extrabold tracking-tight ${
              compact ? "text-base" : "text-2xl"
            } ${dark ? "text-amber-300" : "text-slate-950"}`}
          >
            {resolved.effectivePriceDisplay}
          </span>
          {resolved.effectiveListPriceDisplay &&
            resolved.effectiveListPriceDisplay !==
              resolved.effectivePriceDisplay && (
              <span
                className={`text-xs line-through ${
                  dark ? "text-white/55" : "text-slate-400"
                }`}
              >
                {resolved.effectiveListPriceDisplay}
              </span>
            )}
          {resolved.effectiveSavingsPct && resolved.effectiveSavingsPct > 0 && (
            <span className="inline-flex items-center rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white shadow-2xs">
              -{resolved.effectiveSavingsPct}%
            </span>
          )}
        </div>
      )}

      {resolved.effectiveOutOfStock ? (
        <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-100/95 px-2.5 py-1 text-[11px] font-extrabold text-amber-950">
          <span>⚠ Temporalmente sin stock</span>
        </div>
      ) : resolved.effectiveInStock ? (
        <p
          className={`mt-1 text-xs font-bold ${
            dark ? "text-emerald-300" : "text-emerald-700"
          }`}
        >
          ✓ En stock en Amazon.es
        </p>
      ) : null}
    </div>
  );
}

function OutOfStockAlternatives({
  alternatives,
  dark = false,
  onAlternativeClick,
}: {
  alternatives: AmazonLiveItem[];
  dark?: boolean;
  onAlternativeClick: (alt: AmazonLiveItem) => void;
}) {
  if (!alternatives || alternatives.length === 0) return null;

  return (
    <div
      className={`mt-3 rounded-xl border p-3 text-xs ${
        dark
          ? "border-amber-400/40 bg-amber-500/10 text-amber-100"
          : "border-amber-300 bg-amber-50/90 text-amber-950"
      }`}
    >
      <p className="font-extrabold">
        Alternativas disponibles en stock en Amazon.es:
      </p>
      <div className="mt-2 space-y-1.5">
        {alternatives.slice(0, 2).map((alt) => {
          const altUrl = ensureAffiliateTagES(
            alt.detail_page_url,
            `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
          );
          return (
            <a
              key={alt.asin}
              href={altUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() => onAlternativeClick(alt)}
              className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 transition ${
                dark
                  ? "bg-white/10 hover:bg-white/20 text-white"
                  : "bg-white border border-amber-200 hover:border-amber-400 text-slate-900"
              }`}
            >
              <span className="line-clamp-1 font-semibold">
                {alt.title || `Alternativa en stock (${alt.asin})`}
              </span>
              <span className="shrink-0 font-extrabold text-emerald-600">
                {alt.price_display ? `${alt.price_display} ↗` : "Ver ↗"}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

function VariationSelector({
  variations,
  selectedAsin,
  onSelect,
  dark = false,
}: {
  variations: AmazonLiveVariation[];
  selectedAsin: string | null;
  onSelect: (variation: AmazonLiveVariation) => void;
  dark?: boolean;
}) {
  if (!variations || variations.length <= 1) return null;

  return (
    <div className="mt-3">
      <p
        className={`text-[11px] font-bold mb-1.5 ${
          dark ? "text-white/75" : "text-slate-600"
        }`}
      >
        Opciones / variantes disponibles:
      </p>
      <div className="flex flex-wrap gap-1.5">
        {variations.slice(0, 6).map((v) => {
          const active = v.asin === selectedAsin;
          return (
            <button
              key={v.asin}
              type="button"
              onClick={() => onSelect(v)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer border ${
                active
                  ? "border-amber-400 bg-amber-400 text-slate-950 shadow-2xs"
                  : dark
                  ? "border-white/20 bg-white/10 text-white/85 hover:bg-white/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#0093dd]"
              }`}
            >
              <span>{v.label}</span>
              {v.price_display && (
                <span className="ml-1 opacity-85">· {v.price_display}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function AmazonAffiliateBox({
  variant,
  sectionTitle,
  sectionSubtitle,
  products,
  vsCompetitor,
  source = "article",
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);
  const [variationsByProd, setVariationsByProd] = useState<
    Record<string, AmazonLiveVariation[]>
  >({});
  const [selectedVarByProd, setSelectedVarByProd] = useState<
    Record<string, string>
  >({});
  const [extraAlternatives, setExtraAlternatives] = useState<
    Record<string, AmazonLiveItem[]>
  >({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const changeRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    try {
      window.localStorage.setItem("ai_amazon_region_v2", next);
    } catch {
      // ignore
    }
  };

  const trackedProducts = useMemo(() => {
    const list: AmazonProductRecommendation[] = [...products];
    if (vsCompetitor && !list.some((p) => p.id === vsCompetitor.id)) {
      list.push(vsCompetitor);
    }
    return list;
  }, [products, vsCompetitor]);

  const requestKey = useMemo(
    () =>
      trackedProducts
        .map((p) => `${p.id}:${p.asinES || ""}:${p.queryES}`)
        .join("|"),
    [trackedProducts]
  );

  // Fetch live ES bundle via deduplicated Creators API client
  useEffect(() => {
    if (region !== "ES") return;
    let cancelled = false;

    const asins = trackedProducts
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a));
    const searchQueries = trackedProducts
      .filter((p) => !p.asinES)
      .map((p) => p.queryES)
      .filter(Boolean);
    const primaryAsin = products[0]?.asinES;

    fetchAmazonBundleES({
      asins,
      searchQueries,
      variationAsin: primaryAsin,
    }).then((res) => {
      if (cancelled || !res) return;
      setBundle(res);

      if (primaryAsin && res.variations && res.variations.length > 1) {
        setVariationsByProd((prev) => ({
          ...prev,
          [products[0].id]: res.variations,
        }));
      }

      // If primary product resolved an ASIN via SearchItems (no manual asinES), fetch variations
      if (!primaryAsin && variant !== "sidebar") {
        const primaryItem = res.searches?.[products[0].queryES]?.[0];
        if (primaryItem?.asin) {
          fetchAmazonVariationsES(primaryItem.asin).then((vRes) => {
            if (cancelled || !vRes || vRes.variations.length <= 1) return;
            setVariationsByProd((prev) => ({
              ...prev,
              [products[0].id]: vRes.variations,
            }));
          });
        }
      }

      // If any item is out of stock and lacks in-stock alternatives from searches, fetch alternatives
      for (const p of trackedProducts) {
        const item = p.asinES
          ? res.items?.[p.asinES] || null
          : res.searches?.[p.queryES]?.[0] || null;
        if (item?.is_out_of_stock) {
          const existingAlts = (res.searches?.[p.queryES] || []).filter(
            (x) => x.asin !== item.asin && x.in_stock && !x.is_out_of_stock
          );
          if (existingAlts.length === 0) {
            fetchAmazonSearchES(p.queryES, 4).then((searchRes) => {
              if (cancelled) return;
              const inStockAlts = searchRes.filter(
                (x) => x.asin !== item.asin && x.in_stock && !x.is_out_of_stock
              );
              if (inStockAlts.length > 0) {
                setExtraAlternatives((prev) => ({
                  ...prev,
                  [p.id]: inStockAlts,
                }));
              }
            });
          }
        }
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, requestKey, variant]);

  const resolveProduct = (
    prod: AmazonProductRecommendation
  ): ResolvedLiveState => {
    const fallbackUrl = buildAmazonUrl(prod, region);

    if (region !== "ES" || !bundle || !bundle.live) {
      return {
        item: null,
        alternatives: [],
        variations: [],
        selectedVariation: null,
        effectiveImage: null,
        effectivePriceDisplay: null,
        effectiveListPriceDisplay: null,
        effectiveSavingsPct: null,
        effectiveInStock: false,
        effectiveOutOfStock: false,
        effectiveUrl: fallbackUrl,
        fetchedAt: null,
        isLivePrice: false,
      };
    }

    const searchList = bundle.searches?.[prod.queryES] || [];
    const item: AmazonLiveItem | null = prod.asinES
      ? bundle.items?.[prod.asinES] || searchList[0] || null
      : searchList[0] || null;

    const variations = variationsByProd[prod.id] || [];
    const selectedVarAsin = selectedVarByProd[prod.id];
    const selectedVariation =
      variations.find((v) => v.asin === selectedVarAsin) || null;

    const effectiveImage =
      selectedVariation?.image_url ||
      item?.image_large_url ||
      item?.image_medium_url ||
      null;

    const effectivePriceDisplay =
      selectedVariation?.price_display || item?.price_display || null;
    const effectiveListPriceDisplay =
      selectedVariation?.list_price_display ||
      item?.list_price_display ||
      null;
    const effectiveSavingsPct =
      selectedVariation?.savings_percentage ??
      item?.savings_percentage ??
      null;

    const effectiveOutOfStock = selectedVariation
      ? Boolean(selectedVariation.is_out_of_stock)
      : Boolean(item?.is_out_of_stock);
    const effectiveInStock = selectedVariation
      ? Boolean(selectedVariation.in_stock)
      : Boolean(item?.in_stock);

    const rawUrl =
      selectedVariation?.detail_page_url || item?.detail_page_url || null;
    const effectiveUrl = ensureAffiliateTagES(rawUrl, fallbackUrl);

    const inlineAlts = searchList.filter(
      (x) =>
        x.asin !== (selectedVariation?.asin || item?.asin) &&
        x.in_stock &&
        !x.is_out_of_stock
    );
    const alternatives =
      inlineAlts.length > 0 ? inlineAlts : extraAlternatives[prod.id] || [];

    return {
      item,
      alternatives,
      variations,
      selectedVariation,
      effectiveImage,
      effectivePriceDisplay,
      effectiveListPriceDisplay,
      effectiveSavingsPct:
        typeof effectiveSavingsPct === "number" && effectiveSavingsPct > 0
          ? effectiveSavingsPct
          : null,
      effectiveInStock,
      effectiveOutOfStock,
      effectiveUrl,
      fetchedAt: item?.fetched_at || null,
      isLivePrice: Boolean(effectivePriceDisplay),
    };
  };

  const primaryProduct = products[0];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";
  const activeTag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;

  const onAmazonClick = (
    prod: AmazonProductRecommendation,
    pos: string,
    overrideUrl?: string
  ) => {
    const url = overrideUrl || buildAmazonUrl(prod, region);
    trackClick(`${source}-${variant}-${pos}`, {
      article_slug: prod.id,
      article_title: prod.title,
      category: "amazon",
      target_url: url,
    });
  };

  const onAlternativeClick = (alt: AmazonLiveItem, pos: string) => {
    const url = ensureAffiliateTagES(
      alt.detail_page_url,
      `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
    );
    trackClick(`${source}-${variant}-${pos}-alt`, {
      article_slug: alt.asin,
      article_title: alt.title || alt.asin,
      category: "amazon",
      target_url: url,
    });
  };

  const getLatestTimestampES = (list: AmazonProductRecommendation[]) => {
    if (region !== "ES") return "";
    for (const p of list) {
      const r = resolveProduct(p);
      if (r.isLivePrice && r.fetchedAt) {
        return formatAmazonTimestampES(r.fetchedAt);
      }
    }
    return "";
  };

  const renderComparisonTable = (
    list: AmazonProductRecommendation[],
    dark: boolean
  ) => {
    const latestTs = getLatestTimestampES(list);
    return (
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white text-slate-900 shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 font-display text-[11px] uppercase tracking-wider text-slate-600">
              <th className="p-3.5">Producto</th>
              <th className="p-3.5">Especificaciones clave</th>
              <th className="p-3.5">Precio / Oferta</th>
              <th className="p-3.5">Disponibilidad</th>
              <th className="p-3.5 text-right">Enlace oficial</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((prod, idx) => {
              const resolved = resolveProduct(prod);
              return (
                <tr
                  key={prod.id + idx}
                  className={idx === 0 ? "bg-amber-50/40" : "hover:bg-slate-50/70"}
                >
                  <td className="p-3.5 align-top">
                    <div className="flex items-center gap-3">
                      <ProductThumb
                        imageUrl={resolved.effectiveImage}
                        alt={prod.title}
                        categoryType={prod.categoryType}
                        boxClassName="h-16 w-16"
                        iconSize="sm"
                      />
                      <div className="min-w-0 max-w-[210px]">
                        <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-950">
                          {prod.badge}
                        </span>
                        <p className="mt-1 font-display text-xs font-extrabold text-slate-900 leading-snug">
                          {prod.title}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 align-top text-slate-700">
                    {prod.specs ? (
                      <ul className="space-y-1 text-[11px]">
                        <li>
                          <strong>Capacidad:</strong> {prod.specs.capacity}
                        </li>
                        <li>
                          <strong>Ruido:</strong> {prod.specs.noise}
                        </li>
                        <li>
                          <strong>Peso:</strong> {prod.specs.minWeight}
                        </li>
                        <li>
                          <strong>App/WiFi:</strong> {prod.specs.wifi}
                        </li>
                      </ul>
                    ) : (
                      <ul className="space-y-1 text-[11px]">
                        {prod.features.slice(0, 2).map((f, i) => (
                          <li key={i}>• {f}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                  <td className="p-3.5 align-top whitespace-nowrap">
                    {region === "ES" &&
                    resolved.isLivePrice &&
                    resolved.effectivePriceDisplay ? (
                      <div>
                        <span className="font-display text-base font-extrabold text-slate-950">
                          {resolved.effectivePriceDisplay}
                        </span>
                        {resolved.effectiveListPriceDisplay &&
                          resolved.effectiveListPriceDisplay !==
                            resolved.effectivePriceDisplay && (
                            <span className="block text-[11px] text-slate-400 line-through">
                              {resolved.effectiveListPriceDisplay}
                            </span>
                          )}
                        {resolved.effectiveSavingsPct &&
                          resolved.effectiveSavingsPct > 0 && (
                            <span className="mt-1 inline-block rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                              -{resolved.effectiveSavingsPct}%
                            </span>
                          )}
                      </div>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-500">
                        Consultar hoy en {storeName}
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 align-top whitespace-nowrap">
                    {region === "ES" && resolved.effectiveOutOfStock ? (
                      <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-extrabold text-amber-900">
                        ⚠ Sin stock
                      </span>
                    ) : region === "ES" && resolved.effectiveInStock ? (
                      <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                        ✓ En stock
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-600">
                        Envío {storeName}
                      </span>
                    )}
                  </td>
                  <td className="p-3.5 align-top text-right whitespace-nowrap">
                    <a
                      href={resolved.effectiveUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      onClick={() =>
                        onAmazonClick(
                          prod,
                          `table-${idx}`,
                          resolved.effectiveUrl
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 shadow-2xs transition hover:bg-amber-300"
                    >
                      <span>{prod.ctaLabel}</span>
                      <span aria-hidden>↗</span>
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {latestTs && (
          <p
            className={`border-t border-slate-100 px-4 py-2 text-[10px] ${
              dark ? "text-slate-500" : "text-slate-500"
            }`}
          >
            Precios y disponibilidad de Amazon.es actualizados el {latestTs}.
            Los precios y la disponibilidad están sujetos a cambios.
          </p>
        )}
      </div>
    );
  };

  // 1. VERDICT VARIANT (Top box on single review pages)
  if (variant === "verdict") {
    const resolved = resolveProduct(primaryProduct);
    const ts = resolved.isLivePrice
      ? formatAmazonTimestampES(resolved.fetchedAt)
      : "";

    return (
      <section
        aria-label="Veredicto técnico y oferta en Amazon"
        className="my-8 rounded-3xl border-2 border-[#0093dd]/40 bg-gradient-to-br from-[#f4fbff] via-white to-[#f6fce8] p-5 sm:p-7 shadow-[0_20px_50px_-28px_rgba(0,80,130,0.35)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--line)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b1820] px-3 py-1 text-xs font-extrabold text-[#d4f59c]">
              {primaryProduct.badge}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-white border border-[var(--line)] p-0.5 text-[11px] font-bold text-slate-600">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`px-2.5 py-0.5 rounded-full transition cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#0b1820] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`px-2.5 py-0.5 rounded-full transition cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#0b1820] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[var(--line)] px-2.5 py-1 text-[11px] font-bold text-slate-600">
              <span>Tienda:</span>
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "ES"
                    ? "bg-[#0093dd] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
                  region === "US"
                    ? "bg-[#0093dd] text-white font-extrabold"
                    : "hover:text-slate-900"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          renderComparisonTable(products, false)
        ) : (
          <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="flex items-start gap-4">
                <ProductThumb
                  imageUrl={resolved.effectiveImage}
                  alt={primaryProduct.title}
                  categoryType={primaryProduct.categoryType}
                  boxClassName="h-24 w-24 sm:h-28 sm:w-28"
                  iconSize="lg"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-fxink leading-tight">
                    {primaryProduct.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                    {primaryProduct.subtitle}
                  </p>
                  <LivePriceBlock resolved={resolved} region={region} />
                </div>
              </div>

              {region === "ES" && (
                <VariationSelector
                  variations={resolved.variations}
                  selectedAsin={
                    resolved.selectedVariation?.asin ||
                    resolved.item?.asin ||
                    null
                  }
                  onSelect={(v) =>
                    setSelectedVarByProd((prev) => ({
                      ...prev,
                      [primaryProduct.id]: v.asin,
                    }))
                  }
                />
              )}

              {region === "ES" && resolved.effectiveOutOfStock && (
                <OutOfStockAlternatives
                  alternatives={resolved.alternatives}
                  onAlternativeClick={(alt) =>
                    onAlternativeClick(alt, "verdict")
                  }
                />
              )}

              <ul className="mt-4 space-y-2 text-sm text-fxink">
                {primaryProduct.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#8cc63f]/25 text-xs font-extrabold text-[#2a4706]">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-white p-5 shadow-sm">
              {primaryProduct.specs && (
                <dl className="grid grid-cols-2 gap-2.5 text-xs mb-4">
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Capacidad
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.capacity}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Nivel Sonoro
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.noise}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Peso del Gato
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.minWeight}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-fxsky p-2.5">
                    <dt className="text-[var(--muted)] font-semibold">
                      Conectividad
                    </dt>
                    <dd className="font-display font-extrabold text-fxink mt-0.5">
                      {primaryProduct.specs.wifi}
                    </dd>
                  </div>
                </dl>
              )}
              <a
                href={resolved.effectiveUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                onClick={() =>
                  onAmazonClick(primaryProduct, "verdict", resolved.effectiveUrl)
                }
                className="btn btn-buy shine w-full text-sm !py-3.5"
              >
                <span>
                  🛒 {primaryProduct.ctaLabel} en {storeName}
                </span>
                <span aria-hidden>↗</span>
              </a>
              <p className="mt-2 text-center text-[11px] text-[var(--muted)]">
                Envío rápido y garantía oficial en {storeName} ({activeTag})
              </p>
              {ts && (
                <p className="mt-1.5 text-center text-[10px] text-slate-400">
                  Precio y disponibilidad a fecha {ts} (sujetos a cambios en
                  Amazon.es).
                </p>
              )}
            </div>
          </div>
        )}
      </section>
    );
  }

  // 2. VS VARIANT (Side-by-side duel on comparison articles)
  if (variant === "vs") {
    const rival = vsCompetitor || products[1];
    const contenders = [primaryProduct, rival];
    const latestTs = getLatestTimestampES(contenders);

    return (
      <section
        aria-label="Comparativa rápida en Amazon"
        className="my-8 rounded-3xl border-2 border-[#0093dd]/40 bg-gradient-to-br from-[#0b1820] via-[#102534] to-[#1a1026] p-5 sm:p-7 text-white shadow-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8cc63f]/20 px-3 py-1 text-xs font-extrabold text-[#d4f59c]">
              ⚖️ Veredicto Comparativo · Disponibles en {storeName}
            </span>
            <h2 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold">
              Comparativa Rápida de los 2 Contendientes
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-white text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
            <div className="inline-flex items-center gap-1 rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
            </div>
          </div>
        </div>

        {viewMode === "table" ? (
          renderComparisonTable(contenders, true)
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {contenders.map((prod, idx) => {
              const resolved = resolveProduct(prod);
              return (
                <div
                  key={prod.id + idx}
                  className={`flex flex-col justify-between rounded-2xl p-5 border ${
                    idx === 0
                      ? "border-amber-400 bg-white/10"
                      : "border-white/15 bg-white/[0.05]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-amber-400/20 px-3 py-0.5 text-xs font-extrabold text-amber-300">
                        {idx === 0
                          ? "🏆 Opción #1 Recomendada"
                          : "⚡ Alternativa Destacada"}
                      </span>
                    </div>

                    <div className="mt-3">
                      <ProductThumb
                        imageUrl={resolved.effectiveImage}
                        alt={prod.title}
                        categoryType={prod.categoryType}
                        boxClassName="h-40 w-full p-3"
                        iconSize="lg"
                      />
                    </div>

                    <h3 className="mt-3 font-display text-lg font-extrabold text-white leading-snug">
                      {prod.title}
                    </h3>
                    <LivePriceBlock resolved={resolved} region={region} dark />
                    <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                      {prod.subtitle}
                    </p>

                    {region === "ES" && (
                      <VariationSelector
                        variations={resolved.variations}
                        selectedAsin={
                          resolved.selectedVariation?.asin ||
                          resolved.item?.asin ||
                          null
                        }
                        onSelect={(v) =>
                          setSelectedVarByProd((prev) => ({
                            ...prev,
                            [prod.id]: v.asin,
                          }))
                        }
                        dark
                      />
                    )}

                    {region === "ES" && resolved.effectiveOutOfStock && (
                      <OutOfStockAlternatives
                        alternatives={resolved.alternatives}
                        dark
                        onAlternativeClick={(alt) =>
                          onAlternativeClick(alt, `vs-${idx}`)
                        }
                      />
                    )}

                    <ul className="mt-3.5 space-y-1.5 text-xs text-white/85">
                      {prod.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#8cc63f] font-extrabold">
                            ✓
                          </span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={resolved.effectiveUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      onAmazonClick(prod, `vs-${idx}`, resolved.effectiveUrl)
                    }
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 transition hover:from-amber-300 hover:to-amber-400"
                  >
                    <span>
                      {prod.ctaLabel} en {storeName}
                    </span>
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              );
            })}
          </div>
        )}

        {latestTs && viewMode === "cards" && (
          <p className="mt-4 text-center text-[10px] text-white/55">
            Precios y disponibilidad de Amazon.es actualizados el {latestTs}
            (sujetos a cambios). Afiliado oficial Amazon ({activeTag}).
          </p>
        )}
      </section>
    );
  }

  // 3. INLINE VARIANT (Mid-article high CTR card)
  if (variant === "inline") {
    const resolved = resolveProduct(primaryProduct);
    const ts = resolved.isLivePrice
      ? formatAmazonTimestampES(resolved.fetchedAt)
      : "";

    return (
      <aside
        aria-label="Recomendación destacada en Amazon"
        className="my-9 rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-[#fffdf9] via-[#fdf8ee] to-[#f2f9fd] p-5 sm:p-6 shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-950 border border-amber-400/50">
            {primaryProduct.badge}
          </span>
          <div className="inline-flex items-center gap-1 rounded-full bg-white/90 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
            <span>Tienda:</span>
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "ES"
                  ? "bg-amber-500 text-slate-950 font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title={`Ver en Amazon España (${AMAZON_TAG_ES})`}
            >
              🇪🇸 ES
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`px-1.5 py-0.5 rounded-full transition cursor-pointer ${
                region === "US"
                  ? "bg-amber-500 text-slate-950 font-extrabold"
                  : "hover:text-slate-900"
              }`}
              title={`Ver en Amazon USA / Global (${AMAZON_TAG_US})`}
            >
              🇺🇸 US
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <ProductThumb
              imageUrl={resolved.effectiveImage}
              alt={primaryProduct.title}
              categoryType={primaryProduct.categoryType}
              boxClassName="h-20 w-20 sm:h-24 sm:w-24"
            />
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {primaryProduct.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {primaryProduct.subtitle}
              </p>
              <LivePriceBlock resolved={resolved} region={region} compact />
              {!(region === "ES" && (resolved.isLivePrice || resolved.effectiveOutOfStock)) && (
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                    ✓ Disponible con Envío Rápido en {storeName}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="sm:shrink-0">
            <a
              href={resolved.effectiveUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                onAmazonClick(primaryProduct, "inline", resolved.effectiveUrl)
              }
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:from-amber-400 hover:to-amber-500 hover:shadow-md"
            >
              <span>{primaryProduct.ctaLabel}</span>
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </a>
          </div>
        </div>

        {region === "ES" && (
          <VariationSelector
            variations={resolved.variations}
            selectedAsin={
              resolved.selectedVariation?.asin || resolved.item?.asin || null
            }
            onSelect={(v) =>
              setSelectedVarByProd((prev) => ({
                ...prev,
                [primaryProduct.id]: v.asin,
              }))
            }
          />
        )}

        {region === "ES" && resolved.effectiveOutOfStock && (
          <OutOfStockAlternatives
            alternatives={resolved.alternatives}
            onAlternativeClick={(alt) => onAlternativeClick(alt, "inline")}
          />
        )}

        {ts && (
          <p className="mt-3 text-[10px] text-slate-500">
            Precio y disponibilidad en Amazon.es actualizados el {ts} (sujetos a
            cambios).
          </p>
        )}
      </aside>
    );
  }

  // 4. SIDEBAR VARIANT (Sticky right column on desktop)
  if (variant === "sidebar") {
    const latestTs = getLatestTimestampES(products.slice(0, 2));
    return (
      <div className="rounded-2xl border-2 border-amber-400/70 bg-gradient-to-b from-[#fffdf8] to-[#f4fbff] p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            🛒 Top en {storeName}
          </span>
          <div className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-600 bg-white/90 px-2 py-0.5 rounded-full border border-slate-200">
            <button
              type="button"
              onClick={() => changeRegion("ES")}
              className={`cursor-pointer ${
                region === "ES" ? "text-amber-700 font-extrabold underline" : ""
              }`}
            >
              🇪🇸 ES
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => changeRegion("US")}
              className={`cursor-pointer ${
                region === "US" ? "text-amber-700 font-extrabold underline" : ""
              }`}
            >
              🇺🇸 US
            </button>
          </div>
        </div>

        <div className="space-y-3.5">
          {products.slice(0, 2).map((prod, idx) => {
            const resolved = resolveProduct(prod);
            return (
              <div
                key={prod.id + idx}
                className="rounded-xl border border-amber-200/80 bg-white p-3.5 shadow-2xs"
              >
                <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900">
                  {prod.badge}
                </span>
                <div className="mt-2 flex items-start gap-2.5">
                  <ProductThumb
                    imageUrl={resolved.effectiveImage}
                    alt={prod.title}
                    categoryType={prod.categoryType}
                    boxClassName="h-14 w-14"
                    iconSize="sm"
                  />
                  <div className="min-w-0">
                    <h4 className="font-display text-xs font-extrabold text-slate-900 leading-snug line-clamp-3">
                      {prod.title}
                    </h4>
                    <LivePriceBlock
                      resolved={resolved}
                      region={region}
                      compact
                    />
                  </div>
                </div>
                <a
                  href={resolved.effectiveUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  onClick={() =>
                    onAmazonClick(prod, `sidebar-${idx}`, resolved.effectiveUrl)
                  }
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-400"
                >
                  <span>Ver en {storeName}</span>
                  <span>→</span>
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[10px] text-slate-500 leading-tight text-center">
          Afiliado oficial Amazon ({activeTag}).
          {latestTs ? ` Act. ${latestTs}.` : ""}
        </p>
      </div>
    );
  }

  // 5. SHOWCASE VARIANT (Full 3-product comparison grid + Table toggle)
  const latestTs = getLatestTimestampES(products);

  return (
    <section
      aria-label="Selección de productos recomendados en Amazon"
      className="my-12 rounded-3xl border-2 border-amber-400/80 bg-gradient-to-br from-[#0b1820] via-[#102432] to-[#1f1024] p-6 sm:p-8 text-white shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-extrabold text-amber-300">
            🛒 Selección Oficial ArenerosInteligentes.com · Disponible en{" "}
            {storeName}
          </span>
          <h2 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold text-white">
            {sectionTitle}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-white/75">
            {sectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
          <div className="rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  viewMode === "table"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-white/10 p-1 border border-white/15 text-xs">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => changeRegion("ES")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "ES"
                    ? "bg-amber-400 text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇪🇸 Amazon.es
              </button>
              <button
                type="button"
                onClick={() => changeRegion("US")}
                className={`rounded-lg px-2.5 py-1.5 font-bold transition cursor-pointer ${
                  region === "US"
                    ? "bg-amber-400 text-slate-950 shadow-2xs"
                    : "text-white/75 hover:text-white"
                }`}
              >
                🇺🇸 Amazon.com
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewMode === "table" ? (
        renderComparisonTable(products, true)
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {products.map((product, index) => {
            const resolved = resolveProduct(product);
            const isFeatured = index === 0;

            return (
              <div
                key={product.id + index}
                className={`flex flex-col justify-between rounded-2xl p-5 transition ${
                  isFeatured
                    ? "border-2 border-amber-400 bg-gradient-to-b from-amber-500/15 via-white/[0.06] to-white/[0.04] shadow-lg"
                    : "border border-white/15 bg-white/[0.05] hover:border-amber-400/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                        isFeatured
                          ? "bg-amber-400 text-slate-950"
                          : "bg-white/10 text-amber-300"
                      }`}
                    >
                      {product.badge}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <ProductThumb
                      imageUrl={resolved.effectiveImage}
                      alt={product.title}
                      categoryType={product.categoryType}
                      boxClassName="h-44 w-full p-3"
                      iconSize="lg"
                    />
                  </div>

                  <h3 className="mt-3.5 font-display text-base sm:text-lg font-extrabold text-white leading-snug">
                    {product.title}
                  </h3>

                  <LivePriceBlock resolved={resolved} region={region} dark />

                  <p className="mt-2 text-xs text-white/75 leading-relaxed">
                    {product.subtitle}
                  </p>

                  {region === "ES" && (
                    <VariationSelector
                      variations={resolved.variations}
                      selectedAsin={
                        resolved.selectedVariation?.asin ||
                        resolved.item?.asin ||
                        null
                      }
                      onSelect={(v) =>
                        setSelectedVarByProd((prev) => ({
                          ...prev,
                          [product.id]: v.asin,
                        }))
                      }
                      dark
                    />
                  )}

                  {region === "ES" && resolved.effectiveOutOfStock && (
                    <OutOfStockAlternatives
                      alternatives={resolved.alternatives}
                      dark
                      onAlternativeClick={(alt) =>
                        onAlternativeClick(alt, `showcase-${index}`)
                      }
                    />
                  )}

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-xs text-white/85">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-0.5 text-amber-400 font-bold">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <a
                    href={resolved.effectiveUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() =>
                      onAmazonClick(
                        product,
                        `showcase-${index}`,
                        resolved.effectiveUrl
                      )
                    }
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-extrabold transition ${
                      isFeatured
                        ? "bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-md"
                        : "bg-white/15 text-white hover:bg-amber-400 hover:text-slate-950"
                    }`}
                  >
                    <span>{product.ctaLabel}</span>
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-center text-[11px] text-white/55">
        En calidad de Afiliado de Amazon ({activeTag}), ArenerosInteligentes.com
        obtiene ingresos por las compras adscritas que cumplen los requisitos
        aplicables sin ningún sobrecoste para ti.
        {latestTs
          ? ` Precios y disponibilidad de Amazon.es actualizados el ${latestTs} (sujetos a cambios).`
          : ""}
      </p>
    </section>
  );
}
