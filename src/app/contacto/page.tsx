import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import OpenChatButton from "@/components/OpenChatButton";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Contacto | arenerosinteligentes.com",
  description: `Contacta con ${LEGAL_OWNER} (${LEGAL_LOCATION}) en ${LEGAL_EMAIL} o utiliza nuestro Asesor Felino IA en línea.`,
  alternates: { canonical: `${SITE_URL}/contacto/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Contacto"
      crumb="Contacto"
      href="/contacto/"
      intro="¿Tienes dudas sobre qué arenero inteligente comprar en Amazon o cómo solucionar un error de sensores?"
    >
      <h2>1. Respuesta inmediata con nuestro Asesor Felino IA</h2>
      <p>
        Si necesitas saber qué modelo se adapta al peso de tu gato, qué arena
        aglomerante usar o cómo resolver un fallo de calibración, nuestro
        asistente virtual entrenado con las 250 guías del portal te responde en
        segundos:
      </p>
      <div className="my-6">
        <OpenChatButton
          label="Abrir el Asesor Felino IA ahora"
          className="btn btn-buy shine"
        />
      </div>

      <h2>2. Correo electrónico y datos del titular</h2>
      <p>
        Para consultas editoriales, colaboraciones, correcciones técnicas o
        ejercicio de derechos legales y de protección de datos, puedes escribir
        directamente al titular del sitio web:
      </p>
      <ul>
        <li>
          <strong>Titular:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Email directo:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>
      <p>
        Respondemos todos los correos electrónicos en un plazo habitual de 24 a
        48 horas hábiles.
      </p>
    </SimplePage>
  );
}
