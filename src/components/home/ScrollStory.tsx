"use client";

import { useEffect, useRef } from "react";

const STEPS = [
  {
    n: "01",
    t: "Detección de entrada y pesaje clínico",
    d: "Las 4 células de carga y la cortina láser detectan que tu gato ha entrado, registran su peso exacto en gramos y bloquean cualquier movimiento del motor.",
  },
  {
    n: "02",
    t: "Temporizador de aglomeración (3 a 7 min)",
    d: "Cuando el gato sale, el robot espera el tiempo configurado para que la bentonita o el tofu absorban la humedad y formen un grumo compacto sin barro.",
  },
  {
    n: "03",
    t: "Rotación 360° silenciosa (<35 dB) y tamizado",
    d: "El cilindro gira lentamente: la rejilla retiene solo los desechos, guarda la arena limpia y vuelve a nivelar el lecho; si el gato se acerca, se pausa en 0.1 s.",
  },
  {
    n: "04",
    t: "Sellado hermético anti-olores y alerta en App",
    d: "El grumo cae al cajón inferior blindado con carbón activado/N50 y recibes en tu móvil la notificación con el peso del gato y la duración de la visita.",
  },
];

/** Escena fijada con GSAP ScrollTrigger clonada de prunex1.com: muestra el ciclo completo del arenero inteligente. */
export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const q = gsap.utils.selector(el);
        if (reduce) {
          gsap.set(q(".step"), { opacity: 1 });
          gsap.set(q(".bar"), { scaleX: 1 });
          gsap.set(q(".phone-alert, .night, .moon, .stars"), { opacity: 1 });
          return;
        }
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=2200",
            scrub: 0.7,
            pin: q(".pin")[0],
            anticipatePin: 1,
          },
        });
        tl.to(q(".step-0"), { opacity: 1, duration: 0.2 }, 0)
          .to(
            q(".step-0 .dot"),
            { backgroundColor: "#0093DD", color: "#fff", duration: 0.2 },
            0
          )
          .fromTo(
            q(".cat-silhouette"),
            { opacity: 0, y: 20, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6 },
            0.1
          )
          .to(q(".radar-wave"), { opacity: 0.9, scale: 1.12, duration: 0.6 }, 0.2)
          .to(q(".step-0"), { opacity: 0.75, duration: 0.2 }, 1)
          .to(q(".step-1"), { opacity: 1, duration: 0.2 }, 1)
          .to(
            q(".step-1 .dot"),
            { backgroundColor: "#7A1F3D", color: "#fff", duration: 0.2 },
            1
          )
          .to(q(".cat-silhouette"), { opacity: 0, x: -70, duration: 0.5 }, 1.1)
          .to(q(".clump"), { opacity: 1, scale: 1, duration: 0.5 }, 1.25)
          .to(q(".step-1"), { opacity: 0.75, duration: 0.2 }, 2)
          .to(q(".step-2"), { opacity: 1, duration: 0.2 }, 2)
          .to(
            q(".step-2 .dot"),
            { backgroundColor: "#8CC63F", color: "#1f3105", duration: 0.2 },
            2
          )
          .to(
            q(".drum-group"),
            { rotate: 360, svgOrigin: "200 205", duration: 1.1 },
            2.05
          )
          .to(q(".clump"), { y: 132, opacity: 0, duration: 0.6 }, 2.55)
          .to(q(".drawer-fill"), { opacity: 1, duration: 0.4 }, 2.85)
          .to(q(".step-2"), { opacity: 0.75, duration: 0.2 }, 3.1)
          .to(q(".step-3"), { opacity: 1, duration: 0.2 }, 3.1)
          .to(
            q(".step-3 .dot"),
            { backgroundColor: "#0093DD", color: "#fff", duration: 0.2 },
            3.1
          )
          .to(q(".night"), { opacity: 1, duration: 0.6 }, 3.1)
          .fromTo(
            q(".moon"),
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            3.2
          )
          .to(q(".stars"), { opacity: 1, duration: 0.5 }, 3.25)
          .to(q(".phone-alert"), { opacity: 1, y: 0, duration: 0.5 }, 3.3)
          .to(q(".done"), { opacity: 1, y: 0, duration: 0.4 }, 3.4)
          .to(q(".bar"), { scaleX: 1, duration: 3.8 }, 0);
      }, el);
    };

    io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io?.disconnect();
          init();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="ciclo-autolimpieza"
      ref={root}
      className="relative bg-gradient-to-b from-white via-fxsky to-white"
    >
      <div className="pin flex min-h-[100svh] items-center overflow-hidden py-10 lg:py-14">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="eyebrow">Ingeniería paso a paso</span>
            <h2 className="section-title mt-3">
              Cuatro fases.{" "}
              <span className="text-prune">Cero contacto con residuos.</span>
            </h2>
            <div className="mt-4 h-1.5 w-full max-w-sm overflow-hidden rounded bg-[var(--line)]">
              <div className="bar h-full origin-left scale-x-0 bg-gradient-to-r from-fxblue via-drinklight to-prune" />
            </div>
            <ol className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  className={`step step-${i} flex gap-4`}
                  style={{ opacity: 0.78 }}
                >
                  <span className="dot grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display font-extrabold text-fxink shadow-md">
                    {s.n}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold sm:text-xl">
                      {s.t}
                    </p>
                    <p className="text-sm text-[#46545f] sm:text-base">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p
              className="done mt-5 hidden text-sm text-[var(--muted)] sm:block"
              style={{ opacity: 0, transform: "translateY(10px)" }}
            >
              Nota de seguridad: para gatitos de menos de 1.5 kg (o menores de 4
              meses), todos los fabricantes exigen activar el «Modo Gatito /
              Limpieza Manual» en la App.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[420px]">
            <svg
              viewBox="0 0 400 440"
              className="relative w-full drop-shadow-[0_30px_50px_rgba(10,40,70,0.25)]"
              role="img"
              aria-label="Animación interactiva del ciclo de un arenero inteligente: entrada del gato, pesaje, giro 360 grados y sellado en el cajón inferior"
            >
              <defs>
                <linearGradient id="ss-day" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#bfe6fb" />
                  <stop offset="1" stopColor="#fff6e8" />
                </linearGradient>
                <linearGradient id="ss-night" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#0b1820" />
                  <stop offset="0.65" stopColor="#1b2638" />
                  <stop offset="1" stopColor="#4a0f24" />
                </linearGradient>
                <clipPath id="ss-panel">
                  <rect x="0" y="0" width="400" height="440" rx="36" />
                </clipPath>
              </defs>
              <g clipPath="url(#ss-panel)">
                <rect width="400" height="440" fill="url(#ss-day)" />
                <circle cx="330" cy="70" r="24" fill="#FFD166" opacity="0.85" />
                <rect
                  className="night"
                  width="400"
                  height="440"
                  fill="url(#ss-night)"
                  opacity="0"
                />
                <g className="stars" opacity="0" fill="#fff">
                  {[
                    [40, 40, 1.6],
                    [90, 90, 1.1],
                    [150, 30, 1.4],
                    [220, 70, 1],
                    [60, 150, 1.2],
                    [260, 30, 1.5],
                    [370, 150, 1.1],
                  ].map(([x, y, r], i) => (
                    <circle key={i} cx={x} cy={y} r={r} />
                  ))}
                </g>
                <g className="moon" opacity="0">
                  <circle cx="325" cy="72" r="24" fill="#fdf3d8" />
                  <circle cx="336" cy="65" r="20" fill="#131c28" />
                </g>

                {/* Base y Cajón Inferior Hermético */}
                <ellipse
                  cx="200"
                  cy="402"
                  rx="145"
                  ry="16"
                  fill="#0b1820"
                  opacity="0.22"
                />
                <rect
                  x="110"
                  y="315"
                  width="180"
                  height="78"
                  rx="22"
                  fill="#ffffff"
                  stroke="#9cc7de"
                  strokeWidth="3"
                />
                <rect
                  x="130"
                  y="332"
                  width="140"
                  height="46"
                  rx="12"
                  fill="#edf7fd"
                  stroke="#0093DD"
                  strokeWidth="2"
                />
                <rect
                  className="drawer-fill"
                  x="138"
                  y="350"
                  width="124"
                  height="22"
                  rx="8"
                  fill="#8CC63F"
                  opacity="0.25"
                />
                <text
                  x="200"
                  y="364"
                  textAnchor="middle"
                  fontFamily="Outfit, sans-serif"
                  fontWeight="800"
                  fontSize="11"
                  fill="#12232e"
                >
                  CAJÓN SELLADO + CARBÓN N50
                </text>

                {/* Tambor esférico giratorio */}
                <g className="drum-group">
                  <circle
                    cx="200"
                    cy="205"
                    r="112"
                    fill="#ffffff"
                    stroke="#9cc7de"
                    strokeWidth="4"
                  />
                  <circle
                    cx="200"
                    cy="205"
                    r="82"
                    fill="#0b1820"
                    stroke="#0093DD"
                    strokeWidth="3"
                  />
                  {/* Lecho de arena limpia dentro del tambor */}
                  <path
                    d="M126 232 Q200 246 274 232 A80 80 0 0 1 126 232 Z"
                    fill="#e07a4f"
                    opacity="0.88"
                  />
                  {/* Rejilla tamizadora lateral */}
                  <path
                    d="M132 165 L165 205 M140 152 L175 194 M150 142 L185 184"
                    stroke="#8CC63F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                  {/* Grumo aglomerado */}
                  <circle
                    className="clump"
                    cx="200"
                    cy="236"
                    r="13"
                    fill="#7A1F3D"
                    opacity="0"
                  />
                </g>

                {/* Onda radar anti-atrapamiento */}
                <circle
                  className="radar-wave"
                  cx="200"
                  cy="205"
                  r="95"
                  fill="none"
                  stroke="#8CC63F"
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                  opacity="0.25"
                />

                {/* Silueta del gato dentro del tambor */}
                <g className="cat-silhouette" opacity="0.9">
                  <path
                    d="M174 205 L178 175 L190 186 H210 L222 175 L226 205 C228 220 215 232 200 232 C185 232 172 220 174 205 Z"
                    fill="#ffffff"
                  />
                  <circle cx="191" cy="204" r="3" fill="#0b1820" />
                  <circle cx="209" cy="204" r="3" fill="#0b1820" />
                  <path d="M197 212 L203 212 L200 216 Z" fill="#e07a4f" />
                </g>

                {/* Notificación App móvil */}
                <g
                  className="phone-alert"
                  opacity="0"
                  transform="translate(80 24)"
                >
                  <rect
                    width="240"
                    height="46"
                    rx="14"
                    fill="#ffffff"
                    stroke="#8CC63F"
                    strokeWidth="2.5"
                  />
                  <circle cx="26" cy="23" r="12" fill="#8CC63F" />
                  <text
                    x="26"
                    y="27"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill="#0b1820"
                  >
                    ✓
                  </text>
                  <text
                    x="48"
                    y="20"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="11.5"
                    fill="#12232e"
                  >
                    App: Gato 4.65 kg · Visita 42 s
                  </text>
                  <text
                    x="48"
                    y="35"
                    fontFamily="Inter, sans-serif"
                    fontWeight="600"
                    fontSize="10"
                    fill="#007cbc"
                  >
                    Limpieza completada · 0 olores
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
