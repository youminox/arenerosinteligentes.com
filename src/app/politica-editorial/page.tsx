import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  VET_DISCLAIMER,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Política editorial y metodología | arenerosinteligentes.com",
  description: `Metodología de análisis de sensores, seguridad felina y pruebas de arenas en arenerosinteligentes.com, dirigido por ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/politica-editorial/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Política editorial y metodología"
      crumb="Política editorial"
      href="/politica-editorial/"
      intro="Cómo evaluamos la seguridad anti-atrapamiento, los decibelios, las arenas aglomerantes y la higiene de cada arenero inteligente."
    >
      <h2>1. Dirección y rigor técnico</h2>
      <p>
        El contenido de <strong>arenerosinteligentes.com</strong> está dirigido
        y supervisado por <strong>{LEGAL_OWNER}</strong> (domiciliado en{" "}
        {LEGAL_LOCATION} · contacto:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>). Nuestra misión es
        ofrecer la guía técnica más completa en habla hispana sobre areneros
        autolimpiables y tecnología Smart Pet.
      </p>

      <h2>2. Los 5 pilares de evaluación de un arenero inteligente</h2>
      <ol>
        <li>
          <strong>Seguridad anti-atrapamiento (Prioridad #1):</strong>{" "}
          Analizamos la arquitectura física del tambor (diseños sin guillotina o
          bandejas abiertas) y la redundancia de sensores (radares mmWave,
          cortinas láser TOF, sensores infrarrojos, células de carga y control
          de corriente antipellizco del motor).
        </li>
        <li>
          <strong>Ergonomía por tamaño y edad del gato:</strong> Medimos la
          altura del umbral de entrada en centímetros (clave para gatos senior
          con artrosis) y el volumen útil real del tambor en litros (crítico
          para razas grandes como Maine Coon o Ragdoll).
        </li>
        <li>
          <strong>Estanqueidad e higiene sin desmontaje complejo:</strong>{" "}
          Evaluamos si la unión entre el cilindro y la base puede filtrar orina
          y cuántos minutos toma desmontar el tambor para lavarlo bajo la ducha.
        </li>
        <li>
          <strong>Compatibilidad de arenas y costo de consumibles:</strong>{" "}
          Verificamos el ancho en milímetros de la rejilla tamizadora con
          bentonita sódica, pellets cortos de tofu, maíz y sílice, así como si
          admite bolsas de basura estándar.
        </li>
        <li>
          <strong>Telemetría en App y nivel de ruido (dB):</strong> Comprobamos
          la precisión de la báscula para distinguir varios gatos en casa y el
          ruido real en decibelios durante el ciclo nocturno.
        </li>
      </ol>

      <h2>3. Responsabilidad veterinaria</h2>
      <p>
        Toda guía del silo de salud e higiene felina advierte expresamente que
        los datos de la App del arenero son orientativos y{" "}
        <strong>{VET_DISCLAIMER}</strong>.
      </p>
    </SimplePage>
  );
}
