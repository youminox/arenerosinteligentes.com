import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de privacidad | arenerosinteligentes.com",
  description: `Política de privacidad de arenerosinteligentes.com. Responsable: ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION} (${LEGAL_EMAIL}).`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Política de privacidad"
      crumb="Privacidad"
      href="/politica-de-privacidad/"
      intro="Última actualización: 22 de noviembre de 2026."
    >
      <h2>1. Responsable del tratamiento de datos</h2>
      <ul>
        <li>
          <strong>Responsable:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico para privacidad y derechos ARCO:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>
      <p>
        Tratamos los datos personales conforme a la Ley N.º 29733 (Ley de
        Protección de Datos Personales del Perú), su reglamento vigente y los
        estándares internacionales del Reglamento General de Protección de Datos
        (RGPD) para visitantes europeos.
      </p>

      <h2>2. Qué datos recopilamos</h2>
      <ul>
        <li>
          <strong>Asesor Felino IA (chat en línea):</strong> los mensajes o
          consultas que escribes sobre tu gato o sobre areneros inteligentes, un
          identificador anónimo aleatorio generado en tu navegador (
          <code>ai_visitor</code>), la URL de la página desde la que consultas y
          el agente de navegador. No solicitamos nombre, DNI, teléfono ni datos
          personales en el chat.
        </li>
        <li>
          <strong>Medición anónima de clics:</strong> registramos qué guías o
          botones de oferta hacia Amazon reciben clics desde el sitio para
          mejorar nuestras recomendaciones técnicas.
        </li>
        <li>
          <strong>Comunicaciones por correo electrónico:</strong> si nos
          escribes voluntariamente a{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>, trataremos tu
          dirección de correo y el contenido de tu mensaje únicamente para
          responder tu consulta.
        </li>
      </ul>

      <h2>3. Finalidad y base legal del tratamiento</h2>
      <ul>
        <li>
          Responder en tiempo real tus dudas sobre areneros autolimpiables,
          arenas y accesorios mediante inteligencia artificial (base legal: tu
          consentimiento al iniciar el chat).
        </li>
        <li>
          Analizar de forma agregada y anónima qué modelos y guías interesan más
          a los lectores (base legal: interés legítimo).
        </li>
      </ul>

      <h2>4. Encargados de tratamiento y flujo transfronterizo</h2>
      <p>
        La infraestructura tecnológica del sitio se aloja en{" "}
        <strong>Vercel Inc.</strong> y <strong>Supabase Inc.</strong>, y el
        procesamiento de lenguaje natural del chat utiliza la API de{" "}
        <strong>OpenAI</strong>. Dichos proveedores actúan como encargados del
        tratamiento bajo estrictos acuerdos de confidencialidad y seguridad.
      </p>

      <h2>5. Plazo de conservación</h2>
      <p>
        Los registros anónimos de sesiones del chat se conservan por un máximo
        de 12 meses con fines de auditoría técnica y mejora editorial, o hasta
        que solicites su supresión.
      </p>

      <h2>6. Ejercicio de tus derechos (ARCO / RGPD)</h2>
      <p>
        Puedes ejercer en cualquier momento tus derechos de acceso,
        rectificación, cancelación, oposición, portabilidad y olvido enviando un
        correo electrónico a <strong>{LEGAL_OWNER}</strong> a la dirección{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> con el asunto
        «Protección de Datos – ArenerosInteligentes.com».
      </p>
    </SimplePage>
  );
}
