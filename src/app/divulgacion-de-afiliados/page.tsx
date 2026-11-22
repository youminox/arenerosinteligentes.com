import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: "Divulgación de afiliados de Amazon | arenerosinteligentes.com",
  description: `Declaración de transparencia y participación en el Programa de Afiliados de Amazon de arenerosinteligentes.com (${LEGAL_OWNER}).`,
  alternates: { canonical: `${SITE_URL}/divulgacion-de-afiliados/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Divulgación de afiliados"
      crumb="Afiliados Amazon"
      href="/divulgacion-de-afiliados/"
      intro="Transparencia total sobre cómo se financia ArenerosInteligentes.com sin costo para nuestros lectores."
    >
      <h2>1. Participación en el Programa de Afiliados de Amazon</h2>
      <p>
        <strong>{LEGAL_OWNER}</strong> (domiciliado en {LEGAL_LOCATION} · correo
        electrónico: <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), como
        titular de <strong>arenerosinteligentes.com</strong>, participa en el{" "}
        <strong>Programa de Afiliados de Amazon EU</strong> con el identificador
        de seguimiento oficial <code>{AMAZON_TAG_ES}</code> y en el{" "}
        <strong>Programa de Afiliados de Amazon.com (Amazon Associates)</strong>{" "}
        con el identificador de seguimiento oficial <code>{AMAZON_TAG_US}</code>
        .
      </p>
      <p>
        En calidad de Afiliado de Amazon, ArenerosInteligentes.com obtiene
        ingresos por las compras adscritas que cumplen los requisitos
        aplicables.
      </p>

      <h2>2. ¿Cuesta más comprar a través de nuestros enlaces?</h2>
      <p>
        <strong>No, nunca.</strong> El precio que pagas en Amazon es exactamente
        el mismo (incluyendo ofertas Flash, cupones y envío Amazon Prime) tanto
        si accedes desde nuestras tarjetas comparativas como si entras
        directamente a Amazon. La pequeña comisión de referencia la abona Amazon
        de su propio margen comercial y nos permite mantener las 250 guías
        técnicas libres de publicidad intrusiva y financiar el servidor de
        nuestro Asesor Felino IA.
      </p>

      <h2>3. Independencia editorial</h2>
      <p>
        Ningún fabricante de areneros inteligentes paga por aparecer en el
        puesto #1 de nuestras comparativas. Si un modelo tiene un cilindro
        propenso a fugas de orina en gatos que orinan alto, un sensor de peso
        inestable sobre alfombras o requiere bolsas propietarias costosas, lo
        señalamos abiertamente en cada reseña junto con sus alternativas.
      </p>
    </SimplePage>
  );
}
