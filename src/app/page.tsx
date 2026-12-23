import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ArticleCard from "@/components/ArticleCard";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import OpenChatButton from "@/components/OpenChatButton";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { JsonLd } from "@/components/Breadcrumbs";
import Hero from "@/components/home/Hero";
import ScrollStory from "@/components/home/ScrollStory";
import SensorSafetySvg from "@/components/home/SensorSafetySvg";
import TechOrbit, { type OrbitItem } from "@/components/home/TechOrbit";
import MetricsCounters, { type MetricItem } from "@/components/home/MetricsCounters";
import DayNightSlider from "@/components/home/DayNightSlider";
import MomentsCarousel, { type Moment } from "@/components/home/MomentsCarousel";
import LitterCalculatorBlock, {
  type LitterRobotTier,
} from "@/components/home/LitterCalculatorBlock";
import { getContextualAmazonProducts } from "@/lib/amazon";
import {
  SITE_URL,
  OG_DEFAULT,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  VET_DISCLAIMER,
  ambient,
  getAllContent,
  getArticlesIn,
  getByPath,
  getCategories,
  safeHref,
  type Article,
} from "@/lib/content";

export const metadata: Metadata = {
  title:
    "Areneros Inteligentes Autolimpiables 2026: Comparativas, Arenas y Sensores",
  description:
    "La guía técnica más completa en español sobre areneros inteligentes autolimpiables: comparativas Petkit Pura Max 2, Litter-Robot 4 y Neakasa M1, sensores xSecure, arenas de bentonita/tofu y ofertas en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title:
      "Areneros Inteligentes Autolimpiables: Comparativas, Arenas y Guía 2026",
    description:
      "250 guías especializadas y comparativas de los mejores areneros automáticos en Amazon: seguridad felina, control de olores y ahorro de arena.",
    images: [
      {
        url: OG_DEFAULT(),
        width: 1200,
        height: 675,
        alt: "Arenero inteligente autolimpiable en un hogar moderno junto a un gato",
      },
    ],
  },
};

const FAQ = [
  {
    q: "¿Qué es un arenero inteligente autolimpiable y cómo funciona?",
    a: "Es una estación sanitaria automatizada para gatos equipada con sensores de peso (células de carga), sensores infrarrojos o radar mmWave y un tambor o rastrillo motorizado. Cuando el gato entra, el robot registra su peso y permanece inmóvil; tras salir, espera de 3 a 7 minutos a que la arena aglomere y gira lentamente para separar los desechos y depositarlos en un cajón inferior sellado contra olores.",
  },
  {
    q: "¿Son 100% seguros los areneros automáticos para los gatos?",
    a: "Los modelos certificados de marcas como Petkit (Pura Max 2 / Purobot Ultra), Whisker (Litter-Robot 4), Neakasa (M1 Open-Top), Catlink y MeoWant incorporan sistemas redundantes (radares, cortinas láser, sensores de gravedad y motores antipellizco) que detienen el giro en 0.1 segundos si el gato se acerca. La única regla obligatoria es que el gatito pese al menos 1.5 kg (o activar el Modo Manual si es un cachorro más pequeño).",
  },
  {
    q: "¿Cuál es el mejor arenero inteligente para gatos grandes como un Maine Coon?",
    a: "Para gatos de más de 6 o 7 kg o de cuerpo largo (Maine Coon, Ragdoll, Bosque de Noruega), los areneros abiertos por arriba como el Neakasa M1 Open-Top o el Popur X5 ofrecen total libertad para girar sin rozar el techo. Si prefieres un modelo cerrado tipo domo, el Petkit Pura Max 2 (76 L) y el Litter-Robot 4 (75 L) tienen los cilindros más amplios.",
  },
  {
    q: "¿Qué tipo de arena se debe usar en un arenero inteligente?",
    a: "La mayoría de los areneros de tambor rotatorio funcionan de forma óptima con arena aglomerante de bentonita sódica de grano fino (1–2 mm) y 99.9% libre de polvo, o con arena vegetal de tofu en micro-pellets cortos (< 2 mm de diámetro y < 10 mm de largo). Los pellets largos de madera o papel no atraviesan la rejilla del tamiz.",
  },
  {
    q: "¿Cada cuántos días hay que vaciar el cajón de residuos?",
    a: "Depende del volumen del cajón (entre 6 L y 13 L) y del número de gatos. Para 1 solo gato adulto, la bolsa se retira cada 10 a 15 días; para 2 gatos, cada 5 a 7 días; y para 3 gatos, cada 3 a 4 días. La App móvil te avisa por notificación push cuando el cajón llega al 90% de su capacidad.",
  },
  {
    q: "¿Un arenero inteligente elimina por completo el olor a orina y amoníaco?",
    a: "Reduce más del 90% del olor respecto a una bandeja tradicional porque el grumo sucio queda aislado en un cajón inferior con juntas de silicona, bloques desodorizantes (como el Petkit N50) o filtros de carbón activado segundos después de que el gato termina.",
  },
  {
    q: "¿Cómo puedo detectar problemas urinarios en mi gato con la App del arenero?",
    a: "La App registra cuántas veces al día entra cada gato, cuántos segundos permanece dentro y su curva de peso. Si observas un aumento repentino de visitas cortas (por ejemplo, 8 a 12 entradas en pocas horas), puede ser una señal temprana de cistitis o bloqueo urinario y debes acudir de inmediato a tu veterinario.",
  },
];

const CLAIMS = [
  "11 Sensores xSecure",
  "Cero Contacto con Residuos",
  "Modo Noche < 35 dB",
  "Hasta 15 Días de Autonomía",
  "Control WiFi + Historial de Salud",
  "Ahorra 45% de Arena Aglomerante",
  "Sellado Triple Anti-Amoníaco",
  "Multi-Gato por Peso e IA",
];

const CLAIMS_2 = [
  "Petkit Pura Max 2 (76 L)",
  "Litter-Robot 4 OmniSense",
  "Neakasa M1 Open-Top",
  "Petkit Purobot Ultra Cámara IA",
  "Catlink Scooper Pro 13 L",
  "MeoWant Compacto",
  "Bentonita Sódica Sin Polvo",
  "Tofu Micro-Pellets 1.5 mm",
];

const ICONS: Record<string, string> = {
  robot: "🤖",
  scale: "⚖️",
  trophy: "🏆",
  sparkles: "🪨",
  cat: "🐱",
  shield: "🛡️",
  wrench: "🔧",
  heart: "🩺",
  home: "🏠",
  cpu: "📡",
  calculator: "💰",
};

export default function Home() {
  const cats = getCategories();
  const all = getAllContent();
  const heroImg = ambient("home-hero-arenero", "/img/ambiente/home-hero-arenero.webp");

  const orbit: OrbitItem[] = [
    {
      k: "tambor",
      name: "Tambor Impermeable 360°",
      img: null,
      icon: "🔄",
      role: "Cilindro de 60 a 76 L con lona ShieldBase sin juntas",
      d: "El corazón mecánico del arenero. En modelos como el Petkit Pura Max 2 utiliza una base flexible de tejido Oxford impermeable de una sola pieza que evita filtraciones aunque tu gato orine de pie contra el borde.",
      href: safeHref("/resenas-areneros/petkit-pura-max-2/"),
    },
    {
      k: "radar",
      name: "Radar mmWave y Láser TOF",
      img: null,
      icon: "📡",
      role: "Escudo de proximidad antes de que el gato pise dentro",
      d: "Detecta la presencia del gato a 30–50 cm de la entrada mediante microondas o cortina láser infrarroja, deteniendo cualquier rotación del cilindro en menos de 0.1 segundos.",
      href: safeHref("/tecnologia-smart-pet/como-funcionan-sensores-radar-mmwave-areneros/"),
    },
    {
      k: "bascula",
      name: "4 Células de Carga (Báscula)",
      img: null,
      icon: "⚖️",
      role: "Identificación multi-gato en gramos y bloqueo de seguridad",
      d: "Situadas en las 4 patas del robot: pesan al gato en cada visita con precisión de ±10 g, asocian la entrada a su perfil en la App y bloquean el motor mientras detecten peso en el interior.",
      href: safeHref("/configuracion-y-problemas/como-calibrar-bascula-sensor-peso-arenero/"),
    },
    {
      k: "tamiz",
      name: "Rejilla Tamizadora Calibrada",
      img: null,
      icon: "🕸️",
      role: "Separación de grumos sin desperdiciar arena limpia",
      d: "Al girar el tambor, las ranuras de 6 a 11 mm dejan caer la arena limpia a un depósito reservado mientras canalizan únicamente los grumos sólidos hacia la compuerta del cajón inferior.",
      href: safeHref("/arenas-y-consumibles/granulometria-ideal-arena-arenero-automatico/"),
    },
    {
      k: "cajon",
      name: "Cajón Hermético (7 a 13 L)",
      img: null,
      icon: "🗄️",
      role: "Aislamiento de residuos durante 10 a 15 días",
      d: "Compartimento inferior con compuerta basculante y juntas de silicona que se cierra automáticamente al terminar el ciclo para impedir que el gas amoníaco salga al salón.",
      href: safeHref("/mejores-areneros/mejores-bolsas-recambio-compatibles-arenero-inteligente/"),
    },
    {
      k: "desodorizador",
      name: "Carbón Activado, N50 y Ozono",
      img: null,
      icon: "🌿",
      role: "Neutralización química y molecular del mal olor",
      d: "Combina cartuchos sólidos neutralizadores de nitrógeno (Petkit N50), filtros de carbón activado de cáscara de coco o generadores de iones/ozono de baja concentración dentro del cajón.",
      href: safeHref("/limpieza-y-olores/carbon-activado-vs-ozono-vs-spray-en-areneros/"),
    },
    {
      k: "motor",
      name: "Motor Brushless < 35 dB",
      img: null,
      icon: "🔇",
      role: "Giro ultra-silencioso con sensor de corriente antipellizco",
      d: "Motor de alto par y baja velocidad que opera por debajo del susurro humano (34–37 dB) y monitoriza el consumo en miliamperios para invertir el giro ante cualquier mínima resistencia.",
      href: safeHref("/mejores-areneros/mejores-areneros-inteligentes-silenciosos-dormitorio/"),
    },
    {
      k: "app",
      name: "Telemetría WiFi & Cámara IA",
      img: null,
      icon: "📱",
      role: "Control remoto, modo noche y alertas de salud urinaria",
      d: "Conecta el arenero a tu móvil para programar el tiempo de espera de aglomeración, activar el Modo No Molestar nocturno y recibir alertas si tu gato cambia su frecuencia de micción.",
      href: safeHref("/salud-e-higiene-felina/como-detectar-cistitis-felina-con-arenero-inteligente/"),
    },
  ];

  const metrics: MetricItem[] = [
    {
      v: 76,
      dec: 0,
      u: "L",
      l: "Volumen máximo de tambor",
      pct: 95,
      note: "Petkit Pura Max 2 / Litter-Robot 4",
    },
    {
      v: 35,
      dec: 0,
      u: "dB",
      l: "Nivel sonoro en Modo Noche",
      pct: 92,
      note: "Más silencioso que una biblioteca",
    },
    {
      v: 15,
      dec: 0,
      u: "días",
      l: "Autonomía sin vaciar cajón",
      pct: 88,
      note: "Cálculo medio para 1 gato adulto",
    },
    {
      v: 45,
      dec: 0,
      u: "%",
      l: "Ahorro de arena aglomerante",
      pct: 85,
      note: "Tamizado exacto sin tirar arena limpia",
    },
    {
      v: 1.5,
      dec: 1,
      u: "kg",
      l: "Peso mínimo modo automático",
      pct: 90,
      note: "Umbral estándar de seguridad felina",
    },
    {
      v: 1.2,
      dec: 1,
      u: "kWh",
      l: "Consumo eléctrico al mes",
      pct: 98,
      note: "Menos de 0,35 €/$ mensuales en luz",
    },
  ];

  const moments: Moment[] = [
    {
      img: ambient("home-gato-grande", heroImg),
      t: "Gatos Grandes y Maine Coon",
      d: "Por qué los areneros abiertos (Neakasa M1) o tambores de 76 L evitan que tu gato grande orine fuera.",
      href: safeHref(
        "/mejores-areneros/mejores-areneros-automaticos-gatos-grandes-maine-coon/"
      ),
      alt: "Gato Maine Coon junto a un arenero automático abierto de gran tamaño",
    },
    {
      img: ambient("home-multicat", heroImg),
      t: "Hogares con 2 o 3 Gatos",
      d: "Cómo la báscula integrada reconoce a cada gato por su peso y qué cajón de 10-13 L aguanta más días.",
      href: safeHref(
        "/mejores-areneros/mejores-areneros-inteligentes-para-varios-gatos/"
      ),
      alt: "Dos gatos conviviendo en un salón con un arenero inteligente",
    },
    {
      img: ambient("home-adaptacion-gatito", heroImg),
      t: "Gatos Miedosos y Gatitos",
      d: "Protocolo de 7 días sin estrés: cómo presentar el robot apagado y cuándo activar el giro automático.",
      href: safeHref(
        "/adaptacion-y-comportamiento/como-acostumbrar-gato-miedoso-arenero-inteligente/"
      ),
      alt: "Gato curioso olfateando su nuevo arenero inteligente en casa",
    },
    {
      img: ambient("home-arenas-bentonita-tofu", heroImg),
      t: "Bentonita vs. Tofu",
      d: "La prueba definitiva de aglomeración en 3 segundos: qué arena no se pega a la lona del tambor.",
      href: safeHref(
        "/comparativas/arena-bentonita-vs-arena-tofu-en-arenero-automatico/"
      ),
      alt: "Comparativa de arena aglomerante de bentonita y pellets de tofu para arenero automático",
    },
    {
      img: ambient("home-cero-olores", heroImg),
      t: "Cero Olor en Pisos Pequeños",
      d: "Cómo funcionan los bloques N50, el carbón activado y los limpiadores enzimáticos contra el amoníaco.",
      href: safeHref(
        "/limpieza-y-olores/como-eliminar-olor-amoniaco-arenero-inteligente/"
      ),
      alt: "Salón de apartamento moderno limpio y libre de olores con un arenero inteligente",
    },
    {
      img: ambient("home-vacaciones", heroImg),
      t: "Fin de Semana y Viajes",
      d: "Checklist para dejar a tu gato con arenero inteligente, fuente de agua y enchufe WiFi de respaldo.",
      href: safeHref(
        "/hogar-y-ubicacion/como-preparar-arenero-inteligente-vacaciones-fin-de-semana/"
      ),
      alt: "Arenero inteligente y fuente de agua listos para un fin de semana",
    },
    {
      img: ambient("home-salud-app", heroImg),
      t: "Alertas de Salud en tu Móvil",
      d: "Qué significa que la App registre más de 6 visitas al día y cómo ayuda a detectar la cistitis a tiempo.",
      href: safeHref(
        "/salud-e-higiene-felina/como-detectar-cistitis-felina-con-arenero-inteligente/"
      ),
      alt: "Smartphone mostrando estadísticas de peso y visitas al arenero inteligente",
    },
  ];

  const calculatorOptions: LitterRobotTier[] = [
    {
      key: "cerrado-76l",
      label: "Domo Cerrado 76L (Multi-Gato)",
      drumLitres: 76,
      drawerDaysOneCat: 15,
      savingPct: 45,
      img: ambient("home-domo-cerrado", heroImg),
      alt: "Arenero inteligente cerrado de tambor rotatorio de 76 litros",
      idealFor:
        "Máximo aislamiento de olores, hogares de 1 a 3 gatos y estética futurista con cilindro anti-fugas ShieldBase.",
      reviewHref: safeHref("/resenas-areneros/petkit-pura-max-2/"),
      productKey: "PETKIT_PURA_MAX_2",
    },
    {
      key: "abierto-xxl",
      label: "Bandeja Abierta XXL (Gatos Grandes)",
      drumLitres: 85,
      drawerDaysOneCat: 14,
      savingPct: 42,
      img: ambient("home-gato-grande", heroImg),
      alt: "Arenero inteligente abierto por arriba Neakasa M1 para gatos grandes",
      idealFor:
        "Razas grandes (Maine Coon, Ragdoll, +7 kg) y gatos miedosos que rechazan entrar en cajas cerradas.",
      reviewHref: safeHref("/resenas-areneros/neakasa-m1-arenero-abierto/"),
      productKey: "NEAKASA_M1_OPEN",
    },
    {
      key: "compacto-smart",
      label: "Compacto Entrada Baja (Calidad/Precio)",
      drumLitres: 60,
      drawerDaysOneCat: 12,
      savingPct: 40,
      img: ambient("home-cero-olores", heroImg),
      alt: "Arenero inteligente compacto de entrada baja para pisos pequeños",
      idealFor:
        "Pisos pequeños, baños con poco espacio, gatos mayores con artrosis (umbral de 13.5 cm) y presupuestos ajustados.",
      reviewHref: safeHref("/resenas-areneros/meowant-mw-sc01-autolimpiable/"),
      productKey: "MEOWANT_MW_SC01",
    },
  ];

  const POPULAR_PATHS = [
    "/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/",
    "/comparativas/litter-robot-4-vs-petkit-pura-max-2/",
    "/resenas-areneros/neakasa-m1-arenero-abierto/",
    "/mejores-areneros/mejores-arenas-aglomerantes-para-arenero-automatico/",
    "/adaptacion-y-comportamiento/como-acostumbrar-gato-miedoso-arenero-inteligente/",
    "/configuracion-y-problemas/como-calibrar-bascula-sensor-peso-arenero/",
  ];
  const popular: Article[] = POPULAR_PATHS.map((p) => getByPath(p)).filter(
    Boolean
  ) as Article[];
  for (const a of all) {
    if (popular.length >= 6) break;
    if (!a.isPillar && !popular.includes(a)) popular.push(a);
  }

  const homeAmazon = getContextualAmazonProducts(
    "home",
    "mejores-areneros",
    "Mejores Areneros Inteligentes"
  );

  return (
    <>
      <ReadingProgress />
      <Header variant="dark" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: "Areneros Inteligentes Autolimpiables: Comparativas y Guías 2026",
              inLanguage: "es",
              isPartOf: { "@id": `${SITE_URL}/#website` },
              primaryImageOfPage: `${SITE_URL}${heroImg}`,
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main>
        {/* 1–2. Hero 3D Tilt + Partículas + Buscador */}
        <Hero heroImage={heroImg} />

        {/* 3. Doble Cinta Marquee en sentido opuesto */}
        <div className="relative border-b border-[var(--line)] bg-white py-5">
          <div className="marquee">
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track font-display text-lg font-bold text-fxink/80"
                aria-hidden={k === 1}
              >
                {CLAIMS.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-fxlime to-fxblue" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="marquee reverse mt-3" aria-hidden>
            {[0, 1].map((k) => (
              <div
                key={k}
                className="marquee-track text-sm font-semibold uppercase tracking-[0.14em] text-prune/75"
              >
                {CLAIMS_2.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-3 whitespace-nowrap"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-drinklight" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 4. ¿Qué es un Arenero Inteligente? + Mosaico Spotlight (.spot) */}
        <section id="que-es" className="wrap py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Por qué cambiar de bandeja a robot
              </span>
              <SplitHeading
                text="Higiene felina automatizada,"
                accent={{
                  text: "sin pala y con telemetría de salud",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Un <strong className="text-fxink">arenero inteligente autolimpiable</strong>{" "}
                detecta mediante sensores de gravedad y láser cada vez que tu
                gato utiliza la bandeja, espera el tiempo exacto para que la
                arena aglomere y criba el tambor automáticamente, aislando los
                residuos en un cajón inferior hermético y enviando el registro
                de peso a tu móvil.
              </p>
              <div
                className="mt-6 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-5"
                data-reveal
              >
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-800">
                  🐾 Los 4 cambios reales que notarás en la primera semana
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.95rem] text-fxink">
                  <li>
                    • <strong>Lecho limpio en cada visita:</strong> los gatos
                    detestan pisar restos anteriores; al tener arena limpia
                    siempre, desaparecen los accidentes fuera de la caja.
                  </li>
                  <li>
                    • <strong>Hasta un 45% menos de gasto en arena:</strong> el
                    tamiz calibrado retira exclusivamente el grumo solidificado.
                  </li>
                  <li>
                    • <strong>Detección temprana de cistitis:</strong> la App te
                    alerta si tu gato empieza a entrar demasiadas veces al día.
                  </li>
                  <li>
                    • <strong>Libertad para viajar:</strong> hasta 14–15 días de
                    capacidad en el cajón para un gato adulto.
                  </li>
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/"
                  className="btn btn-buy shine"
                  data-magnetic
                >
                  Ver los 7 mejores modelos 2026
                </Link>
                <Link
                  href="/comparativas/arenero-inteligente-cerrado-vs-abierto/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  ¿Arenero cerrado o abierto?
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div
                className="relative col-span-2 aspect-[16/8] overflow-hidden rounded-3xl shadow-[0_30px_60px_-35px_rgba(11,24,32,0.6)]"
                data-reveal
              >
                <Image
                  src={ambient("home-multicat", heroImg)}
                  alt="Hogar moderno con arenero inteligente autolimpiable y gatos"
                  fill
                  sizes="(max-width:1024px) 100vw, 600px"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fxink">
                  Estación Smart Pet en casa
                </span>
              </div>
              {[
                [
                  "🛡️",
                  "Frenado en 0.1 s",
                  "Sensores de radar mmWave, láser e infrarrojos que pausan el motor si el gato se asoma.",
                ],
                [
                  "🪨",
                  "Bentonita y Tofu",
                  "Rejillas compatibles con arenas aglomerantes rápidas libres de polvo.",
                ],
                [
                  "🔇",
                  "35 dB Silencioso",
                  "Motores brushless más silenciosos que un frigorífico moderno con modo sueño.",
                ],
                [
                  "📱",
                  "Control Multi-Gato",
                  "Identifica a cada gato por su curva de peso o reconocimiento facial IA.",
                ],
              ].map(([e, t, d], i) => (
                <div
                  key={t}
                  className="card spot p-5"
                  data-reveal
                  data-reveal-delay={String(i)}
                >
                  <p className="text-2xl" aria-hidden>
                    {e}
                  </p>
                  <p className="mt-2 font-display text-lg font-bold leading-tight">
                    {t}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ScrollStory: Las 4 fases del ciclo de autolimpieza */}
        <ScrollStory />

        {/* 6. Ingeniería de Sensores Anti-Atrapamiento (SensorSafetySvg) */}
        <section className="relative isolate overflow-hidden bg-[#0b1820] py-24 text-white">
          <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-fxblue/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-prune/40 blur-3xl" />
          <div className="hero-grid opacity-50" />
          <div className="wrap relative grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Prioridad #1: Seguridad Felina
              </span>
              <SplitHeading
                text="Cómo funciona el escudo"
                accent={{
                  text: "anti-atrapamiento xSecure",
                  className: "text-gradient",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-white/75" data-reveal>
                Un arenero inteligente seguro nunca depende de un solo sensor.
                Los equipos que recomendamos en{" "}
                <strong className="text-white">ArenerosInteligentes.com</strong>{" "}
                combinan{" "}
                <strong className="text-white">
                  radar Doppler de microondas (mmWave)
                </strong>{" "}
                en el exterior,{" "}
                <strong className="text-white">
                  cortina láser TOF / infrarroja
                </strong>{" "}
                en el umbral y{" "}
                <strong className="text-white">4 células de carga</strong> en la
                base, además de una arquitectura física donde la entrada jamás se
                cierra como guillotina.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3" data-reveal>
                {[
                  ["📡", "Radar Exterior"],
                  ["レーザー", "Cortina Láser"],
                  ["⚖️", "4 Sensores Peso"],
                ].map(([e, t], idx) => (
                  <div key={t} className="glass p-4 text-center">
                    <p className="text-2xl" aria-hidden>
                      {idx === 1 ? "🔦" : e}
                    </p>
                    <p className="mt-1 text-sm font-semibold">{t}</p>
                  </div>
                ))}
              </div>
              <div className="glass mt-6 p-5 text-sm text-white/75" data-reveal>
                <strong className="text-white">
                  Regla de oro para gatitos (&lt; 1.5 kg):
                </strong>{" "}
                Si tu gatito tiene menos de 4 meses o pesa menos de 1.5 kg,
                debes activar el <em>Modo Protección de Gatitos</em> (o dejar el
                arenero en limpieza manual desde la App) hasta que alcance el
                peso mínimo certificado por el fabricante.
              </div>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href={safeHref(
                    "/tecnologia-smart-pet/son-seguros-areneros-inteligentes-sensores-antiatrapamiento/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Auditoría de seguridad anti-atrapamiento
                </Link>
                <Link
                  href={safeHref(
                    "/adaptacion-y-comportamiento/peso-minimo-gatitos-arenero-automatico-modo-manual/"
                  )}
                  className="btn btn-glass"
                  data-magnetic
                >
                  Guía para gatitos menores de 1.5 kg
                </Link>
              </div>
            </div>
            <div data-reveal>
              <SensorSafetySvg />
            </div>
          </div>
        </section>

        {/* 7. Órbita interactiva de los 8 componentes técnicos */}
        <section className="wrap py-24">
          <TechOrbit items={orbit} center={heroImg} />
        </section>

        {/* 8. Contadores animados + Tabla comparativa de especificaciones reales */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#06324d] via-[#0b1820] to-[#3d0d20] py-24 text-white">
          <div className="hero-aurora opacity-40" />
          <div className="wrap relative grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow !text-fxlime" data-reveal>
                Ingeniería medida en laboratorio
              </span>
              <SplitHeading
                text="Las cifras reales que separan un buen robot"
                accent={{ text: "de una imitación", className: "text-gradient" }}
                className="section-title mt-3"
              />
              <p className="mt-4 max-w-xl text-white/70" data-reveal>
                Comparamos litros reales de tambor, capacidad del cajón de
                residuos, decibelios medidos a 1 metro de distancia y consumo
                eléctrico mensual.
              </p>
              <div className="mt-8">
                <MetricsCounters data={metrics} />
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/comparativas/litter-robot-4-vs-petkit-pura-max-2/"
                  className="btn btn-lime shine text-sm"
                  data-magnetic
                >
                  Litter-Robot 4 vs Petkit Pura Max 2
                </Link>
                <Link
                  href="/comparativas/neakasa-m1-vs-petkit-pura-max-2/"
                  className="btn btn-glass text-sm"
                  data-magnetic
                >
                  Neakasa M1 vs Petkit Pura Max 2
                </Link>
              </div>
            </div>

            <div
              className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 text-fxink shadow-2xl"
              data-reveal
            >
              <span className="inline-block rounded-full bg-fxsky px-3 py-1 text-xs font-extrabold text-fxbluedeep">
                📊 Tabla Oficial Comparativa Top 4
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold">
                Especificaciones cara a cara
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-fxsky text-fxink font-display">
                      <th className="p-2.5">Modelo</th>
                      <th className="p-2.5">Tambor / Cajón</th>
                      <th className="p-2.5">Ruido</th>
                      <th className="p-2.5">Tipo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    <tr>
                      <td className="p-2.5 font-bold">Petkit Pura Max 2</td>
                      <td className="p-2.5">76 L / 7 L</td>
                      <td className="p-2.5 text-emerald-700 font-bold">35 dB</td>
                      <td className="p-2.5">Domo Anti-fugas</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Neakasa M1</td>
                      <td className="p-2.5">Abierto XXL / 11.2 L</td>
                      <td className="p-2.5 text-emerald-700 font-bold">37 dB</td>
                      <td className="p-2.5">Open-Top</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Litter-Robot 4</td>
                      <td className="p-2.5">75 L / 10 L</td>
                      <td className="p-2.5 text-emerald-700 font-bold">34 dB</td>
                      <td className="p-2.5">Domo Láser</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">MeoWant SC01</td>
                      <td className="p-2.5">60 L / 6 L</td>
                      <td className="p-2.5 text-emerald-700 font-bold">36 dB</td>
                      <td className="p-2.5">Compacto 13.5 cm</td>
                    </tr>
                    <tr>
                      <td className="p-2.5 font-bold">Catlink Pro Ultra</td>
                      <td className="p-2.5">57 L / 13 L</td>
                      <td className="p-2.5 text-emerald-700 font-bold">38 dB</td>
                      <td className="p-2.5">Cajón XXL 13L</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[11px] text-[var(--muted)]">
                Todos los modelos listados cuentan con App WiFi y sensores de
                parada instantánea.
              </p>
            </div>
          </div>
        </section>

        {/* 9. Comparador interactivo Día ↔ Noche */}
        <section className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Convivencia 24/7 en tu hogar
              </span>
              <SplitHeading
                text="De día o de madrugada,"
                accent={{
                  text: "tu casa huele a limpio y duermes en silencio",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <p className="text-lg text-[var(--muted)]" data-reveal>
              Arrastra el control solar: durante el día el arenero tamiza y
              desodoriza automáticamente tras cada visita; por la noche activa
              el <strong className="text-fxink">Modo Sueño (&lt;35 dB)</strong> y
              apaga las luces del panel para no despertar a nadie.
            </p>
          </div>
          <div data-reveal>
            <DayNightSlider />
          </div>
        </section>

        {/* 10. MomentsCarousel 4:5 */}
        <section className="overflow-hidden bg-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Casos reales por tipo de gato y hogar
              </span>
              <SplitHeading
                text="Encuentra la guía exacta para"
                accent={{ text: "tu gato y tu piso", className: "text-fxbluedeep" }}
                className="section-title mt-3"
              />
            </div>
            <MomentsCarousel items={moments} />
          </div>
        </section>

        {/* 11. Calculadora de Ahorro de Arena y Recomendador Amazon */}
        <section id="calculadora" className="wrap py-24">
          <div className="mb-10 grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Simulador interactivo de ahorro
              </span>
              <SplitHeading
                text="Se amortiza solo ahorrando"
                accent={{
                  text: "hasta un 45% de arena aglomerante",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
            </div>
            <ul className="grid gap-2 text-[var(--muted)] text-sm" data-reveal>
              {[
                "Cribado milimétrico que conserva el 100% de la arena limpia",
                "Compatible con arenas de bentonita sódica y micro-pellets de tofu",
                "Enlaces directos a Amazon.es y Amazon.com con garantía oficial",
                "Asesor Felino IA en línea para ayudarte a elegir modelo",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fxlime/20 text-sm text-[#3b630c]">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <LitterCalculatorBlock options={calculatorOptions} />
          </div>

          {/* Vitrina Amazon Showcase en la Home */}
          <div className="mt-12" data-reveal>
            <AmazonAffiliateBox
              variant="showcase"
              sectionTitle={homeAmazon.sectionTitle}
              sectionSubtitle={homeAmazon.sectionSubtitle}
              products={homeAmazon.products}
              source="home"
            />
          </div>
        </section>

        {/* 12. Bento Grid de los 10 Silos + Las 6 Guías Más Consultadas */}
        <section className="bg-gradient-to-b from-white to-fxsky py-24">
          <div className="wrap">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow" data-reveal>
                Arquitectura de 10 Silos Temáticos · 250 Artículos
              </span>
              <SplitHeading
                text="Explora nuestras 250 guías"
                accent={{
                  text: "sin canibalización y al grano",
                  className: "text-fxbluedeep",
                }}
                className="section-title mt-3"
              />
            </div>
            <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
              {cats.map((c, i) => {
                const count = getArticlesIn(c.slug).length;
                const big = i === 0;
                const wide = i === 1 || i === 2;
                return (
                  <Link
                    key={c.slug}
                    href={`/${c.slug}/`}
                    className={`card spot group flex flex-col p-6 sm:p-7 ${
                      big
                        ? "spot-dark border-transparent bg-gradient-to-br from-fxblue via-[#0a4f7a] to-prune text-white md:col-span-2 lg:row-span-2"
                        : ""
                    } ${wide ? "lg:col-span-2" : ""}`}
                    data-reveal
                    data-reveal-delay={String(i % 4)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
                          big ? "bg-white/15" : "bg-fxsky"
                        }`}
                        aria-hidden
                      >
                        {ICONS[c.icon] || "🐱"}
                      </span>
                      <div className="flex items-center gap-2">
                        {c.isTransactional && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                              big
                                ? "bg-amber-400 text-slate-950"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            🛒 Transaccional Amazon
                          </span>
                        )}
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            big ? "text-fxlime" : "text-fxbluedeep"
                          }`}
                        >
                          {count} guías
                        </span>
                      </div>
                    </div>
                    <h3
                      className={`mt-5 font-display font-extrabold ${
                        big ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {c.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm ${
                        big ? "text-white/80" : "text-[var(--muted)]"
                      }`}
                    >
                      {c.description}
                    </p>
                    {big && (
                      <ul className="mt-6 space-y-2 text-sm text-white/85">
                        {getArticlesIn(c.slug)
                          .slice(0, 6)
                          .map((a) => (
                            <li key={a.path}>→ {a.title}</li>
                          ))}
                      </ul>
                    )}
                    <span
                      className={`mt-auto pt-5 text-sm font-semibold ${
                        big ? "text-fxlime" : "text-fxbluedeep"
                      }`}
                    >
                      Explorar silo completo →
                    </span>
                  </Link>
                );
              })}
            </div>

            {popular.length > 0 && (
              <div className="mt-16">
                <h3
                  className="font-display text-2xl font-extrabold sm:text-3xl"
                  data-reveal
                >
                  Las 6 guías y comparativas más leídas
                </h3>
                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {popular.slice(0, 6).map((a) => (
                    <div key={a.path} data-reveal>
                      <ArticleCard a={a} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 13. Criterio Editorial E-E-A-T de CARLOS LINGAN BORJA */}
        <section className="wrap py-24">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Rigor Técnico & Transparencia
              </span>
              <SplitHeading
                text="Pruebas de ingeniería real,"
                accent={{
                  text: "sin humo publicitario",
                  className: "text-prune",
                }}
                className="section-title mt-3"
              />
              <p className="mt-5 text-lg text-[var(--muted)]" data-reveal>
                Dirigido por <strong className="text-fxink">{LEGAL_OWNER}</strong>{" "}
                ({LEGAL_LOCATION} · <a href={`mailto:${LEGAL_EMAIL}`} className="text-fxblue underline">{LEGAL_EMAIL}</a>), en ArenerosInteligentes.com separamos las promesas de catálogo de los datos medibles: altura del umbral en cm, litros reales del tambor, tipo de sensores anti-atrapamiento y costo anual de bolsas y arenas.
              </p>
              <div className="mt-7 flex flex-wrap gap-3" data-reveal>
                <Link
                  href="/politica-editorial/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Nuestra metodología de pruebas
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="btn btn-ghost"
                  data-magnetic
                >
                  Sobre Carlos Eden Lingan Borja
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card spot p-6" data-reveal>
                <span className="inline-flex rounded-full bg-fxlime/20 px-3 py-1 text-xs font-bold text-[#3b630c]">
                  ✓ Lo que verificamos en cada modelo
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Redundancia de sensores (radar, láser y báscula)</li>
                  <li>• Estanqueidad del cilindro ante gatos que orinan de pie</li>
                  <li>• Compatibilidad real con bentonita sódica y tofu</li>
                  <li>• Facilidad para desmontar y lavar el tambor en la ducha</li>
                </ul>
              </div>
              <div
                className="card spot p-6"
                data-reveal
                data-reveal-delay="1"
              >
                <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                  ⚕ Compromiso con la salud felina
                </span>
                <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                  <li>• Protocolos de adaptación progresiva sin forzar al gato</li>
                  <li>• Advertencia de peso mínimo (1.5 kg) en gatitos</li>
                  <li>• Uso de la App como alerta temprana de cistitis</li>
                  <li>• Contenido informativo que {VET_DISCLAIMER}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 14. FAQ */}
        <section className="wrap pb-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <span className="eyebrow" data-reveal>
                Preguntas frecuentes
              </span>
              <SplitHeading
                text="Todo lo que debes saber antes de comprar"
                className="section-title mt-3"
              />
              <p className="mt-4 text-[var(--muted)]" data-reveal>
                ¿Dudas entre dos modelos o sobre el tamaño de tu gato? Nuestro
                Asesor Felino IA te responde al instante.
              </p>
              <div className="mt-6 flex flex-wrap gap-3" data-reveal>
                <OpenChatButton
                  label="Preguntar al Asesor Felino IA"
                  className="btn btn-buy"
                />
                <Link
                  href="/comparativas/"
                  className="btn btn-ghost"
                >
                  Ver todas las comparativas
                </Link>
              </div>
            </div>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="card card-static group p-5 open:shadow-lg"
                  data-reveal
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {f.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fxsky text-fxbluedeep transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[var(--muted)]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 15. CTA Aurora Final */}
        <section className="wrap pb-6">
          <div className="relative isolate overflow-hidden rounded-[36px] bg-gradient-to-br from-fxblue via-[#0a4f7a] to-prune px-6 py-14 text-white sm:px-14 sm:py-20">
            <Image
              src={heroImg}
              alt=""
              fill
              sizes="1200px"
              className="-z-[2] object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="hero-grid opacity-60" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-drinklight/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-fxlime/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
              <div className="text-center lg:text-left">
                <SplitHeading
                  text="Elige hoy el arenero inteligente ideal"
                  accent={{
                    text: "para tu gato y despídete de la pala",
                    className: "text-fxlime",
                  }}
                  className="text-4xl font-extrabold sm:text-5xl"
                />
                <p className="mt-4 text-lg text-white/85">
                  Revisa nuestro ranking actualizado con precios, ofertas y envío
                  rápido en Amazon España (<code>arenerosinteligentes-21</code>)
                  y Amazon USA/Global (<code>arenerosinteligentes-20</code>).
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <Link
                    href="/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/"
                    className="btn btn-lime shine text-base"
                    data-magnetic
                  >
                    🏆 Ver Ranking Top 7 en Amazon
                  </Link>
                  <OpenChatButton
                    label="Pedir recomendación al Asesor IA"
                    className="btn btn-glass text-base"
                    magnetic
                  />
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[340px]">
                <div className="absolute inset-[12%] rounded-full bg-white/20 blur-3xl" />
                <div className="float-y relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-white/25 shadow-2xl">
                  <Image
                    src={heroImg}
                    alt="Arenero inteligente autolimpiable recomendado"
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickySource="home-sticky" />
    </>
  );
}
