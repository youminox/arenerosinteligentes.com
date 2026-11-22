"use client";

import { useCallback, useRef, useState } from "react";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Escena arrastrable día ↔ noche clonada de prunex1.com: Hogar limpio y sin olores de día vs Modo Silencioso <35 dB de noche. */
export default function DayNightSlider() {
  const [v, setV] = useState(22);
  const [touched, setTouched] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const t = v / 100;
  const dusk = clamp(1 - Math.abs(t - 0.5) * 2.4);
  const night = clamp((t - 0.45) / 0.45);
  const stars = clamp((t - 0.62) / 0.3);
  const sunX = 110 + t * 520;
  const sunY = 95 + Math.pow(t, 1.6) * 330;
  const sunO = 1 - clamp((t - 0.55) / 0.2);
  const moonY = 420 - clamp((t - 0.5) / 0.5) * 320;
  const hour = 7 + t * 15;
  const hh = Math.floor(hour);
  const mm = Math.round(((hour - hh) * 60) / 15) * 15;
  const time = `${String(hh + (mm === 60 ? 1 : 0)).padStart(2, "0")}:${String(
    mm === 60 ? 0 : mm
  ).padStart(2, "0")}`;
  const phase =
    t < 0.34
      ? "Mañana · Limpieza Auto"
      : t < 0.67
      ? "Tarde · Desodorización Activa"
      : "Noche · Modo Sueño 35 dB";

  const fromPointer = useCallback((clientX: number) => {
    const el = scene.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setV(Math.round(clamp((clientX - r.left) / r.width) * 100));
    setTouched(true);
  }, []);

  return (
    <div className="daynight bg-[#0b1820] shadow-[0_40px_80px_-40px_rgba(11,24,32,0.7)]">
      <div
        ref={scene}
        className="relative aspect-[4/5] cursor-ew-resize select-none sm:aspect-[16/9]"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") e.preventDefault();
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1 || e.pointerType === "touch") {
            if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId))
              fromPointer(e.clientX);
          }
        }}
      >
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="dn-day" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7cc8f2" />
              <stop offset="1" stopColor="#e9f7ff" />
            </linearGradient>
            <linearGradient id="dn-dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5b3a78" />
              <stop offset="0.55" stopColor="#e07a4f" />
              <stop offset="1" stopColor="#ffd08a" />
            </linearGradient>
            <linearGradient id="dn-night" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#060f16" />
              <stop offset="0.7" stopColor="#1a1030" />
              <stop offset="1" stopColor="#4a0f24" />
            </linearGradient>
            <radialGradient id="dn-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#fff7d1" />
              <stop offset="0.5" stopColor="#ffd166" />
              <stop offset="1" stopColor="#ffd166" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dn-lamp" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#8CC63F" stopOpacity="0.4" />
              <stop offset="1" stopColor="#0093DD" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="450" fill="url(#dn-day)" />
          <rect width="800" height="450" fill="url(#dn-dusk)" opacity={dusk} />
          <rect width="800" height="450" fill="url(#dn-night)" opacity={night} />
          <g opacity={stars} fill="#fff">
            {[
              [60, 40, 1.6],
              [140, 90, 1.1],
              [230, 30, 1.4],
              [320, 70, 1],
              [410, 25, 1.5],
              [500, 85, 1.1],
              [590, 35, 1.3],
              [690, 70, 1],
              [760, 30, 1.4],
              [100, 160, 1],
              [380, 140, 0.9],
              [720, 150, 1.2],
            ].map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y} r={r} />
            ))}
          </g>
          <g opacity={sunO}>
            <circle cx={sunX} cy={sunY} r="90" fill="url(#dn-sun)" />
            <circle cx={sunX} cy={sunY} r="30" fill="#ffe08a" />
          </g>
          <g
            transform={`translate(640 ${moonY})`}
            opacity={clamp((t - 0.5) / 0.25)}
          >
            <circle r="30" fill="#fdf3d8" />
            <circle
              cx="12"
              cy="-8"
              r="26"
              fill="#120d22"
              opacity={0.9 * night + 0.1}
            />
          </g>
          {/* Horizonte urbano */}
          <path
            d="M0 330 C120 290 210 300 300 320 C400 280 520 290 620 315 C700 300 760 305 800 310 L800 450 L0 450 Z"
            fill={night > 0.5 ? "#16222c" : "#8fb7cc"}
            opacity="0.9"
          />
          <path
            d="M0 330 C120 290 210 300 300 320 C400 280 520 290 620 315 C700 300 760 305 800 310 L800 450 L0 450 Z"
            fill="#16222c"
            opacity={night}
          />
          <g fill={t > 0.5 ? "#0f1a22" : "#6f97ad"}>
            {[
              [40, 300, 40, 150],
              [90, 270, 36, 180],
              [135, 310, 50, 140],
              [520, 285, 40, 165],
              [565, 255, 46, 195],
              [618, 300, 36, 150],
              [660, 275, 44, 175],
              [712, 305, 48, 145],
            ].map(([x, y, w, h], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx="3" />
            ))}
          </g>
          <g fill="#ffd27a" opacity={night}>
            {[
              [100, 285],
              [112, 310],
              [100, 335],
              [150, 325],
              [530, 300],
              [578, 270],
              [590, 300],
              [578, 330],
              [672, 290],
              [684, 320],
              [725, 318],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="7" height="9" rx="1" />
            ))}
          </g>

          {/* Suelo del salón, alfombrilla panal, arenero inteligente y gato */}
          <circle cx="400" cy="315" r="190" fill="url(#dn-lamp)" opacity={night} />
          <rect
            x="0"
            y="392"
            width="800"
            height="58"
            fill={night > 0.5 ? "#221814" : "#d8b796"}
          />
          {/* Alfombrilla panal */}
          <ellipse
            cx="400"
            cy="398"
            rx="120"
            ry="14"
            fill="#12232e"
            opacity="0.85"
          />
          {/* Cuerpo del arenero inteligente */}
          <rect
            x="338"
            y="344"
            width="124"
            height="48"
            rx="16"
            fill="#ffffff"
            stroke="#9cc7de"
            strokeWidth="2.5"
          />
          <circle
            cx="400"
            cy="285"
            r="68"
            fill="#ffffff"
            stroke="#9cc7de"
            strokeWidth="3"
          />
          <circle cx="400" cy="285" r="46" fill="#0b1820" />
          <path
            d="M358 302 Q400 314 442 302 A45 45 0 0 1 358 302 Z"
            fill="#e07a4f"
          />
          {/* Led de estado */}
          <circle
            cx="400"
            cy="366"
            r="5"
            fill={night > 0.5 ? "#5cc8ff" : "#8CC63F"}
          />
          {/* Gato descansando tranquilo junto al arenero */}
          <g transform="translate(495 362)">
            <ellipse cx="26" cy="24" rx="26" ry="14" fill="#ffffff" />
            <circle cx="8" cy="12" r="11" fill="#ffffff" />
            <polygon points="0,4 3,-5 9,3" fill="#ffffff" />
            <polygon points="9,3 14,-5 17,4" fill="#ffffff" />
          </g>
        </svg>

        <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/30 bg-black/30 px-4 py-2 text-white backdrop-blur-md sm:left-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-white/75">
            {phase}
          </p>
          <p className="font-display text-3xl font-extrabold tabular-nums">
            {time}
          </p>
        </div>
        <div className="pointer-events-none absolute right-4 top-4 max-w-[54%] rounded-2xl border border-white/30 bg-black/30 px-4 py-3 text-right text-white backdrop-blur-md sm:right-6 sm:top-6">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-fxlime">
            {night > 0.5 ? "Modo No Molestar Activo" : "Tamizado Automático"}
          </p>
          <p className="font-display text-sm font-bold leading-snug sm:text-lg">
            {night > 0.5
              ? "35 dB · Luces OLED apagadas para dormir sin ruidos"
              : "Limpia tras cada visita y sella el olor al instante"}
          </p>
        </div>
        {!touched && (
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 animate-pulse whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-fxink shadow-lg sm:bottom-5 sm:px-4 sm:py-2 sm:text-sm">
            ← Arrastra para comparar el modo Día y el Modo Noche →
          </div>
        )}
      </div>
      <div className="flex items-center gap-4 bg-[#0b1820] px-5 py-4 text-white sm:px-7">
        <span aria-hidden>☀️</span>
        <label className="sr-only" htmlFor="dn-range">
          Hora del día en la escena
        </label>
        <input
          id="dn-range"
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => {
            setV(Number(e.target.value));
            setTouched(true);
          }}
          aria-valuetext={`${phase}, ${time}`}
        />
        <span aria-hidden>🌙</span>
      </div>
    </div>
  );
}
