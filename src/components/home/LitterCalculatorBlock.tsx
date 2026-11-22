"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CATALOG,
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
  type AmazonProductRecommendation,
} from "@/lib/amazon";
import { trackClick } from "@/lib/client-constants";
import OpenChatButton from "@/components/OpenChatButton";

export type LitterRobotTier = {
  key: string;
  label: string;
  drumLitres: number;
  drawerDaysOneCat: number;
  savingPct: number;
  img: string;
  alt: string;
  idealFor: string;
  reviewHref: string;
  productKey: keyof typeof CATALOG;
};

/**
 * Calculadora interactiva clonada de PriceBlock.tsx de prunex1.com:
 * Alterna entre los 3 perfiles de arenero inteligente (Cerrado Multi-Gato 76L, Abierto XXL Gatos Grandes y Compacto Calidad/Precio)
 * y calcula cuántos kilos de arena aglomerante y cuántas horas de limpieza manual ahorras al año según tu número de gatos.
 */
export default function LitterCalculatorBlock({
  options,
}: {
  options: LitterRobotTier[];
}) {
  const [k, setK] = useState(options[0].key);
  const [catsCount, setCatsCount] = useState(2);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const p = options.find((o) => o.key === k) || options[0];
  const amzProd: AmazonProductRecommendation =
    CATALOG[p.productKey] || CATALOG.PETKIT_PURA_MAX_2;
  const amzUrl = buildAmazonUrl(amzProd, region);
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  // Un gato gasta ~4.5 kg de arena aglomerante al mes en bandeja clásica; el tamizado automático ahorra ~40-45%
  const traditionalKgYear = Math.round(catsCount * 4.5 * 12);
  const savedKgYear = Math.round(traditionalKgYear * (p.savingPct / 100));
  const savedHoursYear = Math.round(((catsCount * 6 * 365) / 60) * 0.92);
  const daysBetweenEmpty = Math.max(
    3,
    Math.floor(p.drawerDaysOneCat / catsCount)
  );

  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.1fr]">
      <div className="card card-static spot relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-drink/10 blur-3xl" />
        <div className="relative">
          <div
            className="inline-flex flex-wrap rounded-full bg-fxsky p-1 gap-1"
            role="tablist"
            aria-label="Arquitectura del arenero inteligente"
          >
            {options.map((o) => (
              <button
                key={o.key}
                role="tab"
                type="button"
                aria-selected={o.key === k}
                onClick={() => setK(o.key)}
                className={`rounded-full px-3.5 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                  o.key === k
                    ? "bg-white text-fxbluedeep shadow"
                    : "text-[var(--muted)] hover:text-fxink"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid items-center gap-6 sm:grid-cols-[1fr_1.15fr]">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-[240px] overflow-hidden rounded-2xl border border-[var(--line)] shadow-sm">
              <Image
                key={p.img}
                src={p.img}
                alt={p.alt}
                fill
                sizes="240px"
                className="object-cover"
                style={{ animation: "fadeup .45s ease both" }}
              />
            </div>
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                {amzProd.badge}
              </span>
              <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-fxink leading-snug">
                {amzProd.title.split("—")[0].trim()}
              </p>
              <p className="mt-1 text-sm text-[var(--muted)] leading-relaxed">
                {p.idealFor}
              </p>
              <p className="mt-2 text-xs font-bold text-prune">
                Tambor de {p.drumLitres} L · Ahorro medio del {p.savingPct}% de
                arena aglomerante
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={amzUrl}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              onClick={() =>
                trackClick(`calc-amazon-${p.key}`, {
                  article_slug: amzProd.id,
                  article_title: amzProd.title,
                  category: "amazon",
                  target_url: amzUrl,
                })
              }
              className="btn btn-buy shine flex-1 text-sm"
              data-magnetic
            >
              🛒 Ver oferta en {storeName} ↗
            </a>
            <Link href={p.reviewHref} className="btn btn-ghost text-sm">
              Leer reseña técnica →
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#06324d] via-[#0b1820] to-[#3d0d20] p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-fxlime/15 blur-3xl" />
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-fxlime">
          Calculadora de Ahorro Anual y Autonomía
        </p>
        <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          ¿Cuánta arena y tiempo ahorras según tus gatos?
        </h3>
        <p className="mt-2 text-sm text-white/70">
          Desliza según cuántos gatos conviven en casa. El tamizado automático
          criba solo el grumo sucio sin desperdiciar arena limpia y sella el
          cajón herméticamente.
        </p>
        <label
          htmlFor="cats-count"
          className="mt-6 flex items-center justify-between text-sm font-semibold"
        >
          <span>Número de gatos en casa</span>
          <span className="rounded-full bg-white/10 px-3.5 py-1 font-display text-lg text-fxlime">
            {catsCount} {catsCount === 1 ? "gato" : "gatos"}
          </span>
        </label>
        <input
          id="cats-count"
          type="range"
          min={1}
          max={5}
          step={1}
          value={catsCount}
          onChange={(e) => setCatsCount(Number(e.target.value))}
          className="mt-3 w-full accent-[#8CC63F]"
        />
        <div className="mt-1 flex justify-between text-[0.7rem] text-white/45">
          {[1, 2, 3, 4, 5].map((n) => (
            <span key={n}>
              {n} {n === 1 ? "gato" : "gatos"}
            </span>
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Arena ahorrada / año", `${savedKgYear} kg`],
            ["Vaciar bolsa cada", `${daysBetweenEmpty} días`],
            ["Tiempo libre / año", `${savedHoursYear} h`],
          ].map(([l, val], i) => (
            <div
              key={l}
              className={`glass flex flex-col-reverse p-3 ${
                i === 0 ? "border-fxlime/50 bg-fxlime/10" : ""
              }`}
            >
              <dt className="mt-1 text-[0.7rem] leading-tight text-white/60">
                {l}
              </dt>
              <dd
                className={`font-display font-extrabold ${
                  i === 0
                    ? "text-xl text-fxlime sm:text-2xl"
                    : "text-xl sm:text-2xl"
                }`}
              >
                {val}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs text-white/60">
          <span>
            Con {catsCount} {catsCount === 1 ? "gato" : "gatos"}, solo cambias la
            bolsa cada <strong>{daysBetweenEmpty} días</strong>.
          </span>
          <OpenChatButton
            label="Pedir asesoría IA personalizada"
            prompt={`Tengo ${catsCount} gatos en casa y estoy mirando la opción ${p.label}. ¿Qué modelo exacto de Amazon y qué arena me recomiendas?`}
            className="text-fxlime font-bold hover:underline !bg-transparent !p-0"
          />
        </div>
      </div>
    </div>
  );
}
