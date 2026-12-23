import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import ClientEffects from "@/components/ClientEffects";
import { SITE_URL, LEGAL_LOCATION } from "@/lib/content";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title:
    "Carlos Eden Lingan Borja (Charlie Lingan) | Propietario de ArenerosInteligentes.com",
  description:
    "Página oficial de propiedad, dirección editorial y contacto de arenerosinteligentes.com: CARLOS EDEN LINGAN BORJA (Charlie Lingan), trayectoria empresarial y transparencia E-E-A-T.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: PAGE_URL,
    title:
      "Carlos Eden Lingan Borja (Charlie Lingan) – Propietario de ArenerosInteligentes.com",
    description:
      "Identidad del propietario, dirección editorial y estándares de transparencia de arenerosinteligentes.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: PAGE_URL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) – Propietario de ArenerosInteligentes.com",
  inLanguage: "es",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle:
      "Fundador, Propietario y Director Editorial de ArenerosInteligentes.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <JsonLd data={profileSchema} />
      <Header variant="dark" />
      <main>
        {/* Cabecera editorial oscura acorde a la identidad visual del portal */}
        <section className="relative overflow-hidden bg-[#0b1820] pt-[104px] pb-16 text-white">
          <div className="pointer-events-none absolute -top-28 left-1/4 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-fxblue/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-96 rounded-full bg-prune/35 blur-3xl" />
          <div className="wrap relative">
            <div className="mb-6 text-white/75 [&_a]:text-white/75 [&_a:hover]:text-fxlime [&_span]:text-white/55">
              <Breadcrumbs
                items={[
                  {
                    name: "Carlos Eden Lingan Borja",
                    href: "/carlos-eden-lingan-borja/",
                  },
                ]}
              />
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-fxlime">
                  Titularidad Oficial · Dirección Editorial · E-E-A-T
                </span>
                <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  CARLOS EDEN LINGAN BORJA
                </h1>
                <p className="mt-3 text-lg text-white/80">
                  Más conocido como{" "}
                  <strong className="text-white">Charlie Lingan</strong> —
                  fundador, propietario legal y director editorial responsable
                  de{" "}
                  <strong className="text-fxlime">
                    arenerosinteligentes.com
                  </strong>
                  .
                </p>
              </div>
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-gradient-to-br from-fxblue to-prune font-display text-2xl font-extrabold text-white shadow-xl">
                CL
              </div>
            </div>
          </div>
        </section>

        {/* Contenido principal en diseño asimétrico de dos columnas (variante 2) */}
        <section className="wrap py-14">
          <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.85fr]">
            {/* Columna principal editorial */}
            <div className="space-y-8">
              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Identidad y Transparencia</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Propiedad legal y responsabilidad editorial
                </h2>
                <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-[#253b49]">
                  <p>
                    El portal <strong>arenerosinteligentes.com</strong> es
                    propiedad de{" "}
                    <strong>
                      CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan
                    </strong>
                    , quien asume de manera directa la titularidad legal, la
                    coordinación técnica y la supervisión editorial de cada
                    comparativa, ficha de producto y guía práctica publicada en
                    este dominio.
                  </p>
                  <p>
                    Esta página existe para ofrecer máxima claridad a nuestros
                    lectores, anunciantes y plataformas asociadas. Nuestra
                    estructura informativa y nuestras divulgaciones comerciales
                    están diseñadas en estricto cumplimiento de las políticas de{" "}
                    <strong>Google AdSense</strong>, el{" "}
                    <strong>
                      Acuerdo Operativo de Amazon Afiliados (Amazon Associates
                      Operating Agreement)
                    </strong>{" "}
                    y los principios de experiencia, conocimiento, autoridad y
                    confiabilidad (<strong>E-E-A-T</strong>) de Google.
                  </p>
                </div>
              </article>

              <article className="card card-static p-7 sm:p-9">
                <span className="eyebrow">Propósito del Portal</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-fxink sm:text-3xl">
                  Por qué nació ArenerosInteligentes.com
                </h2>
                <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-[#253b49]">
                  <p>
                    Elegir un arenero autolimpiable para gatos supone una
                    inversión importante que rara vez se explica bien en las
                    descripciones de catálogo. Muchas familias felinas descubren
                    tarde que un tambor resulta demasiado estrecho para un Maine
                    Coon, que la rejilla tamizadora se obstruye con ciertos
                    pellets de tofu o que la altura de entrada dificulta el uso
                    a un gato senior.
                  </p>
                  <p>
                    Creamos <strong>arenerosinteligentes.com</strong> para
                    responder esas preguntas concretas con criterios verificables
                    y útiles: comparamos sistemas de seguridad anti-atrapamiento
                    como sensores xSecure, radares mmWave y básculas de peso en
                    modelos de Petkit, Litter-Robot, Neakasa o Catlink;
                    analizamos arenas aglomerantes de bentonita y fibras
                    vegetales; y documentamos mantenimiento, control de olores y
                    costos reales de consumibles para que tomes una decisión
                    segura sin malgastar tiempo ni dinero.
                  </p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-[var(--line)] bg-fxsky/60 p-4">
                    <p className="font-display text-sm font-bold text-fxink">
                      Seguridad felina primero
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Verificamos geometría del cilindro, frenado de motor y
                      redundancia de sensores.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-fxsky/60 p-4">
                    <p className="font-display text-sm font-bold text-fxink">
                      Datos medibles reales
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Decibelios, litros útiles, tamaño de rejilla y compatibilidad
                      de bolsas estándar.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[var(--line)] bg-fxsky/60 p-4">
                    <p className="font-display text-sm font-bold text-fxink">
                      Criterio independiente
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Señalamos tanto ventajas como puntos débiles antes de
                      recomendar un equipo.
                    </p>
                  </div>
                </div>
              </article>

              <article className="card card-static border-fxblue/30 bg-gradient-to-br from-fxsky/70 via-white to-white p-7 sm:p-9">
                <span className="eyebrow">Perfil Oficial</span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-fxink">
                  Más proyectos digitales e información del fundador
                </h2>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-[#253b49]">
                  Además de dirigir la línea editorial de este portal dedicado a
                  la tecnología doméstica para mascotas, comparto mi trayectoria,
                  publicaciones digitales y proyectos independientes en el sitio
                  personal de{" "}
                  <a
                    href="https://charlielingan.com"
                    className="font-bold text-fxbluedeep underline decoration-fxblue/40 underline-offset-4 hover:text-fxblue"
                  >
                    Charlie Lingan
                  </a>
                  , donde puedes conocer en detalle mi trabajo como emprendedor y
                  creador de activos digitales orientados al consumidor.
                </p>
              </article>
            </div>

            {/* Columna lateral de credenciales empresariales y contacto */}
            <aside className="space-y-6 lg:sticky lg:top-24">
              <div className="card card-static overflow-hidden">
                <div className="bg-gradient-to-r from-[#0b1820] via-[#12232e] to-[#4a0f24] px-6 py-5 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-fxlime">
                    Trayectoria Empresarial
                  </p>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-white">
                    Emprendedor digital y creador de marcas
                  </h2>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    Como emprendedor enfocado en productos digitales, comercio
                    electrónico y proyectos de marca consolidados, Charlie
                    Lingan impulsa iniciativas diseñadas para resolver problemas
                    cotidianos con claridad técnica y visión de largo plazo.
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-fxink">
                    Referencias de trayectoria empresarial
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    <li className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-fxsky/50 px-4 py-2.5">
                      <span className="font-display font-bold text-fxink">
                        You Minox
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-fxbluedeep">
                        Marca consolidada
                      </span>
                    </li>
                    <li className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-fxsky/50 px-4 py-2.5">
                      <span className="font-display font-bold text-fxink">
                        Venzzio
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-fxbluedeep">
                        Marca consolidada
                      </span>
                    </li>
                    <li className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-fxsky/50 px-4 py-2.5">
                      <span className="font-display font-bold text-fxink">
                        Proflimsa
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-fxbluedeep">
                        Trayectoria comercial
                      </span>
                    </li>
                  </ul>
                  <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
                    Domicilio operativo del titular:{" "}
                    <strong className="text-fxink">{LEGAL_LOCATION}</strong>.
                  </p>
                </div>
              </div>

              <div className="card card-static p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-fxbluedeep">
                  Contacto Oficial Directo
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-fxink">
                  Escríbenos directamente
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Si tienes dudas sobre alguna comparativa, quieres sugerir un
                  modelo para analizar, reportar una corrección editorial o
                  plantear una consulta comercial o legal, escríbenos por correo
                  electrónico:
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="btn btn-buy mt-4 w-full text-sm"
                >
                  info@charlielingan.com
                </a>
                <p className="mt-3 text-xs text-[var(--muted)]">
                  Atendemos mensajes editoriales y administrativos directamente
                  desde la dirección oficial del titular.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-fxsky/40 p-5 text-xs text-[var(--muted)]">
                <p className="font-display font-bold text-fxink">
                  Documentación de transparencia
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  <li>
                    <Link
                      href="/politica-editorial/"
                      className="font-semibold text-fxbluedeep hover:underline"
                    >
                      Política editorial y metodología →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/divulgacion-de-afiliados/"
                      className="font-semibold text-fxbluedeep hover:underline"
                    >
                      Divulgación de afiliados de Amazon →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/aviso-legal/"
                      className="font-semibold text-fxbluedeep hover:underline"
                    >
                      Aviso legal y titularidad →
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contacto/"
                      className="font-semibold text-fxbluedeep hover:underline"
                    >
                      Página de contacto →
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <ClientEffects stickyBar={false} />
    </>
  );
}
