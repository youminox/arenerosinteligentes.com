import { useId } from "react";

/** Logotipo de ArenerosInteligentes.com: Cápsula robótica smart + silueta felina minimalista */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0093DD" />
          <stop offset="0.55" stopColor="#0B1820" />
          <stop offset="1" stopColor="#7A1F3D" />
        </linearGradient>
        <linearGradient id={`${id}ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D4F59C" />
          <stop offset="1" stopColor="#8CC63F" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id}bg)`} />
      {/* Domo del arenero inteligente */}
      <circle cx="32" cy="34" r="19" fill="none" stroke={`url(#${id}ring)`} strokeWidth="3.5" />
      {/* Orejas y cabeza de gato dentro del domo */}
      <path
        d="M21 29 L23 19 L28 24 H36 L41 19 L43 29 C44 35 40 42 32 42 C24 42 20 35 21 29 Z"
        fill="#FFFFFF"
      />
      <circle cx="28" cy="31" r="2" fill="#0B1820" />
      <circle cx="36" cy="31" r="2" fill="#0B1820" />
      <path d="M30.5 35 L33.5 35 L32 37 Z" fill="#E07A4F" />
      {/* Led indicador WiFi Smart */}
      <circle cx="50" cy="14" r="4.5" fill="#8CC63F" />
    </svg>
  );
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
      <LogoMark />
      <span>
        Areneros<span className={dark ? "text-fxlime" : "text-fxblue"}>Inteligentes</span>
        <span
          className={`ml-1.5 hidden text-[10px] font-bold uppercase tracking-[0.18em] sm:inline ${
            dark ? "text-white/60" : "text-[var(--muted)]"
          }`}
        >
          .com
        </span>
      </span>
    </span>
  );
}
