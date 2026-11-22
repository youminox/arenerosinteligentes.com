import type { Metadata } from "next";
import Link from "next/link";
import SimplePage from "@/components/SimplePage";
import {
  SITE_URL,
  LEGAL_OWNER,
  LEGAL_LOCATION,
  LEGAL_EMAIL,
  VET_DISCLAIMER,
} from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: "Aviso legal | arenerosinteligentes.com",
  description: `Aviso legal de arenerosinteligentes.com: titular ${LEGAL_OWNER}, domiciliado en ${LEGAL_LOCATION}, email ${LEGAL_EMAIL}, naturaleza del portal y afiliación Amazon.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function Page() {
  return (
    <SimplePage
      title="Aviso legal"
      crumb="Aviso legal"
      href="/aviso-legal/"
      intro="Última actualización: 22 de noviembre de 2026."
    >
      <h2>1. Titular del sitio web</h2>
      <p>
        En cumplimiento del deber de información y transparencia aplicable a los
        servicios de la sociedad de la información y comercio electrónico, se
        informa que el presente sitio web{" "}
        <strong>arenerosinteligentes.com</strong> (en adelante, «el sitio») es
        titularidad de:
      </p>
      <ul>
        <li>
          <strong>Titular responsable:</strong> {LEGAL_OWNER}
        </li>
        <li>
          <strong>Domicilio:</strong> {LEGAL_LOCATION}
        </li>
        <li>
          <strong>Correo electrónico de contacto:</strong>{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
        </li>
      </ul>

      <h2>2. Naturaleza del sitio y marcas de terceros</h2>
      <p>
        ArenerosInteligentes.com es un portal editorial independiente dedicado al
        análisis técnico, comparativas de ingeniería doméstica, etología felina
        y guías de mantenimiento de areneros autolimpiables y tecnología Smart
        Pet.{" "}
        <strong>
          No es el sitio web corporativo oficial de ningún fabricante
        </strong>
        . Todas las marcas comerciales mencionadas (incluyendo, entre otras,
        PETKIT®, Litter-Robot® / Whisker®, Neakasa®, CATLINK®, MeoWant®,
        PetSafe®, CatGenie®, Popur® y AIRROBO®) pertenecen a sus respectivos
        propietarios y se citan exclusivamente con fines descriptivos y
        comparativos.
      </p>

      <h2>3. Programa de Afiliados de Amazon y comisiones</h2>
      <p>
        En este sitio no se venden productos directamente ni se procesan pagos.
        Los botones y tarjetas de oferta redirigen a las plataformas oficiales
        de Amazon (<code>amazon.es</code> y <code>amazon.com</code>), donde el
        usuario realiza la compra bajo las condiciones, precios, garantías y
        políticas de devolución de Amazon.
      </p>
      <p>
        Conforme a la Ley N.º 29571 (Código de Protección y Defensa del
        Consumidor del Perú) y normativas internacionales de transparencia
        publicitaria (FTC / Directiva UE), te informamos expresamente que{" "}
        <strong>
          {LEGAL_OWNER} participa en el Programa de Afiliados de Amazon EU (ID:{" "}
          <code>{AMAZON_TAG_ES}</code>) y en el Programa de Afiliados de
          Amazon.com (ID: <code>{AMAZON_TAG_US}</code>)
        </strong>
        , percibiendo una comisión por las compras adscritas que cumplen los
        requisitos aplicables, sin que ello suponga ningún costo adicional para
        el comprador.
      </p>

      <h2>4. Exención de responsabilidad veterinaria</h2>
      <p>
        Los artículos sobre telemetría de peso, frecuencia de visitas al arenero
        y prevención urinaria tienen carácter estrictamente divulgativo y{" "}
        <strong>{VET_DISCLAIMER}</strong>. Si tu gato presenta signos de
        esfuerzo al orinar, sangre en la orina (hematuria), maullidos de dolor
        en la bandeja o ausencia de micción durante más de 24 horas, acude de
        inmediato a una clínica veterinaria de urgencias.
      </p>

      <h2>5. Propiedad intelectual</h2>
      <p>
        Los textos, tablas comparativas, código fuente, diseño gráfico e
        ilustraciones de ambiente generadas para ArenerosInteligentes.com son
        propiedad intelectual de <strong>{LEGAL_OWNER}</strong>. Queda prohibida
        su reproducción total o parcial sin autorización expresa por escrito a{" "}
        <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
      </p>

      <h2>6. Legislación aplicable y jurisdicción</h2>
      <p>
        Este Aviso Legal se rige por las leyes de la República del Perú. Para
        cualquier controversia derivada del acceso o uso del sitio, serán
        competentes los jueces y tribunales de <strong>Lima, Perú</strong>, sin
        perjuicio de los derechos irrenunciables que la legislación de consumo
        reconozca al usuario según su lugar de residencia.
      </p>
      <p>
        Consulta también nuestra{" "}
        <Link href="/politica-de-privacidad/">Política de privacidad</Link>, la{" "}
        <Link href="/politica-de-cookies/">Política de cookies</Link>, la{" "}
        <Link href="/divulgacion-de-afiliados/">Divulgación de afiliados</Link>{" "}
        y la <Link href="/politica-editorial/">Política editorial</Link>.
      </p>
    </SimplePage>
  );
}
