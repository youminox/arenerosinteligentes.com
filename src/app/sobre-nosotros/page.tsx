import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre nosotros | arenerosinteligentes.com",
  description: `Conoce a ${LEGAL_OWNER} (${LEGAL_LOCATION}) y el equipo detrás de ArenerosInteligentes.com, el portal técnico de referencia en areneros autolimpiables.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Sobre ArenerosInteligentes.com"
      crumb="Sobre nosotros"
      href="/sobre-nosotros/"
      intro="Ingeniería doméstica, seguridad felina y comparativas honestas para elegir el arenero automático perfecto."
    >
      <h2>Quién está detrás del proyecto</h2>
      <p>
        <strong>ArenerosInteligentes.com</strong> es un proyecto fundado y
        dirigido por <strong>{LEGAL_OWNER}</strong>, domiciliado en{" "}
        <strong>{LEGAL_LOCATION}</strong> (correo electrónico directo:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>).
      </p>
      <p>
        Nació tras comprobar que la mayoría de reseñas en español sobre areneros
        autolimpiables repetían folletos comerciales sin explicar lo que de
        verdad importa cuando convives con uno o varios gatos: qué pasa si tu
        gato orina de pie contra la pared del cilindro, qué arena de bentonita o
        tofu no forma barro en el tamiz, por qué la báscula marca mal si apoyas
        el robot sobre una alfombra o cómo adaptar a un gato miedoso sin
        causarle estrés.
      </p>

      <h2>Qué encontrarás en nuestras 250 guías</h2>
      <ul>
        <li>
          <strong>50 análisis transaccionales y comparativas directas:</strong>{" "}
          reseñas individuales de los 20 modelos más vendidos en Amazon, 15
          duelos cara a cara (<em>Litter-Robot 4 vs Petkit Pura Max 2</em>,{" "}
          <em>Neakasa M1 vs Petkit</em>) y 15 rankings segmentados por tipo de
          gato y presupuesto.
        </li>
        <li>
          <strong>200 guías técnicas y de etología felina:</strong>{" "}
          configuración de sensores, solución de códigos de error, granulometría
          de arenas, desinfección enzimática, control de olores y lectura de
          telemetría urinaria en la App.
        </li>
        <li>
          <strong>Asesor Felino IA en tiempo real:</strong> un asistente
          entrenado con nuestras 250 guías que te ayuda a elegir el modelo y la
          arena exactos según el peso y carácter de tus gatos.
        </li>
      </ul>

      <h2>Contacto directo</h2>
      <p>
        Para consultas editoriales, sugerencias de nuevos modelos a analizar o
        cuestiones legales, puedes escribir directamente a{" "}
        <strong>{LEGAL_OWNER}</strong> en{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> o visitar nuestra{" "}
        <Link href="/contacto/">página de contacto</Link>.
      </p>
    </SimplePage>
  );
}
