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
  title: "Política de cookies | arenerosinteligentes.com",
  description: `Política de cookies y almacenamiento local de arenerosinteligentes.com (${LEGAL_OWNER}, ${LEGAL_LOCATION}).`,
  alternates: { canonical: `${SITE_URL}/politica-de-cookies/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Política de cookies"
      crumb="Cookies"
      href="/politica-de-cookies/"
      intro="Última actualización: 22 de noviembre de 2026."
    >
      <p>
        El sitio web <strong>arenerosinteligentes.com</strong>, titularidad de{" "}
        <strong>{LEGAL_OWNER}</strong> (domiciliado en {LEGAL_LOCATION} · email:{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), utiliza
        únicamente almacenamiento local técnico indispensable para el
        funcionamiento de la interfaz. No instalamos cookies publicitarias de
        rastreo invasivo.
      </p>

      <h2>1. Almacenamiento local (localStorage y sessionStorage) que utilizamos</h2>
      <ul>
        <li>
          <code>ai_chat_messages</code>, <code>ai_chat_session</code> y{" "}
          <code>ai_visitor</code>: guardan en tu propio navegador el historial
          de tu conversación con el Asesor Felino IA para que no se borre al
          navegar de una guía a otra. Puedes vaciarlo en cualquier momento
          pulsando el botón «Reiniciar» dentro del chat.
        </li>
        <li>
          <code>ai_amazon_region</code>: recuerda si has seleccionado
          manualmente ver las ofertas en <code>Amazon.es</code> (España/Europa)
          o en <code>Amazon.com</code> (EE. UU./Latinoamérica).
        </li>
        <li>
          <code>ai_chat_teaser</code> (sessionStorage): recuerda que ya se mostró
          el globo de saludo del asistente durante tu sesión actual.
        </li>
      </ul>

      <h2>2. Cookies de terceros al visitar Amazon</h2>
      <p>
        Cuando haces clic en un botón de producto («Ver oferta en Amazon»), eres
        redirigido a <code>amazon.es</code> o <code>amazon.com</code>. Una vez
        en el dominio de Amazon, dicha plataforma aplica su propia política de
        cookies para atribuir la referencia de afiliado (
        <code>arenerosinteligentes-21</code> o{" "}
        <code>arenerosinteligentes-20</code>) y gestionar tu carrito de compras.
      </p>

      <h2>3. Cómo borrar o bloquear el almacenamiento local</h2>
      <p>
        Puedes eliminar las cookies y los datos de sitios web desde los ajustes
        de privacidad de tu navegador (Chrome, Safari, Firefox o Edge). Para
        cualquier duda, escríbenos a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a> o revisa nuestra{" "}
        <Link href="/politica-de-privacidad/">Política de privacidad</Link>.
      </p>
    </SimplePage>
  );
}
