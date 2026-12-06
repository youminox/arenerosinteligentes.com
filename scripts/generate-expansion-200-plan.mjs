#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const KW_MAP_PATH = path.join(ROOT, "src/data/keyword_map.json");
const CATS_PATH = path.join(ROOT, "src/data/categories.json");
const ARTICLES_DIR = path.join(ROOT, "src/content/articles");

fs.mkdirSync(DATA_DIR, { recursive: true });

const existingKwMap = JSON.parse(fs.readFileSync(KW_MAP_PATH, "utf8"));
const existingCats = JSON.parse(fs.readFileSync(CATS_PATH, "utf8"));
const existingSlugsSet = new Set(existingKwMap.map((k) => k.slug));

// 1. Extraer prompts existentes para data/used-image-prompts.json
const existingPrompts = [];
for (const file of fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  if (art?.image?.prompt) {
    existingPrompts.push({
      slug: art.slug,
      cluster: art.pillar,
      source: "existing",
      prompt: art.image.prompt,
      alt: art.image.alt || art.title,
    });
  }
}

fs.writeFileSync(
  path.join(DATA_DIR, "used-image-prompts.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      totalExistingPrompts: existingPrompts.length,
      totalExpansionPrompts: 0,
      prompts: existingPrompts,
    },
    null,
    2
  ) + "\n",
  "utf8"
);

// Helpers para links verificados
const pickLinks = (...slugs) => {
  const invalid = slugs.filter((x) => !existingSlugsSet.has(x));
  if (invalid.length > 0 || slugs.length < 2) {
    throw new Error(`Links inválidos o insuficientes: ${invalid.join(", ")}`);
  }
  return slugs;
};

const RAW_ARTICLES = [
  // =========================================================================
  // 1. resenas-areneros (15 transactional)
  // =========================================================================
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "petsnowy-snow-plus-resena",
    primaryKeyword: "PetSnowy Snow+ opiniones y reseña",
    searchIntentSummary: "Evaluar compra, sellado de bolsas y desodorización TiO2 del PetSnowy Snow+",
    title: "PetSnowy Snow+: Reseña, sistema de sellado automático y opiniones reales",
    linksToExistingSlugs: pickLinks("petkit-pura-max-2", "litter-robot-4-whisker", "como-eliminar-olor-amoniaco-arenero-inteligente"),
    amazonProductFocus: "PetSnowy Snow+ Self-Cleaning Cat Litter Box con sellado automático y luz TiO2",
    uniqueVisualBrief: "Primer plano de un arenero inteligente cúbico color crema en un salón minimalista con luz cálida de tarde y un gato siamés saliendo por la cortina magnética."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "petkit-purobot-max-pro-camara",
    primaryKeyword: "Petkit Purobot Max Pro reseña",
    searchIntentSummary: "Analizar la versión Pro con cámara gran angular y anillo xSecure del Petkit Purobot",
    title: "Petkit Purobot Max Pro: Análisis de su cámara IA 210° y cilindro anti-fugas",
    linksToExistingSlugs: pickLinks("petkit-purobot-ultra-camara-ia", "petkit-pura-max-2", "reconocimiento-facial-felino-por-inteligencia-artificial-como-funciona"),
    amazonProductFocus: "PETKIT Purobot Max Pro con cámara IA integrada y cilindro ShieldBase",
    uniqueVisualBrief: "Arenero inteligente moderno junto a una ventana luminosa con un gato europeo atigrado mirando hacia la cámara superior de monitoreo."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "litter-robot-3-connect-analisis",
    primaryKeyword: "Litter-Robot 3 Connect merece la pena",
    searchIntentSummary: "Decidir si comprar el Litter-Robot 3 Connect frente al 4 por diferencia de precio",
    title: "Litter-Robot 3 Connect en 2026: ¿Sigue mereciendo la pena frente al LR4?",
    linksToExistingSlugs: pickLinks("litter-robot-4-whisker", "mejores-areneros-inteligentes-calidad-precio", "son-seguros-areneros-inteligentes-sensores-antiatrapamiento"),
    amazonProductFocus: "Whisker Litter-Robot 3 Connect WiFi Reacondicionado o Nuevo en Amazon",
    uniqueVisualBrief: "Arenero esférico gris oscuro clásico sobre suelo de tarima clara con un gato negro sentado al lado esperando el ciclo."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "ubpet-c20-arenero-compacto",
    primaryKeyword: "Ubpet C20 arenero inteligente opiniones",
    searchIntentSummary: "Valorar el Ubpet C20 de diseño bajo y tambor integrado para pisos pequeños",
    title: "Ubpet C20: Reseña del arenero autolimpiable ultracompacto con puerta amplia",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-compactos-pisos-pequenos", "meowant-mw-sc01-autolimpiable", "catlink-baymax-compacto"),
    amazonProductFocus: "UBPET C20 Self-Cleaning Cat Litter Box compacto",
    uniqueVisualBrief: "Arenero automático compacto blanco y gris en un baño pequeño bien iluminado con toallas dobladas y un gato joven curioso."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "leos-loo-too-casa-leo-resena",
    primaryKeyword: "Leo's Loo Too Casa Leo opiniones",
    searchIntentSummary: "Análisis del modelo colorido de diseño estadounidense con luz UV y control por voz",
    title: "Leo's Loo Too de Casa Leo: Reseña, colores, esterilización UV y control Alexa",
    linksToExistingSlugs: pickLinks("como-integrar-tu-arenero-inteligente-con-alexa-o-google-home", "luz-uv-c-germicida-en-el-cajon-del-arenero-como-actua", "petkit-pura-x-autolimpiable"),
    amazonProductFocus: "Casa Leo Leo's Loo Too Automatic Litter Box",
    uniqueVisualBrief: "Arenero inteligente en tono azul pastel en un estudio moderno con estanterías de madera y un gato blanco descansando encima de una manta."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "furoomate-f8-abierto-resena",
    primaryKeyword: "Furoomate F8 arenero abierto reseña",
    searchIntentSummary: "Evaluar alternativa abierta económica al Neakasa M1 para gatos grandes",
    title: "Furoomate F8 Open-Top: Análisis de este arenero automático abierto económico",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "mejores-areneros-inteligentes-abiertos-sin-techo", "popur-x5-bandeja-abierta"),
    amazonProductFocus: "Furoomate F8 Open Top Self Cleaning Cat Litter Box",
    uniqueVisualBrief: "Arenero automático de bandeja abierta sin cúpula sobre suelo porcelánico claro mientras un gato Maine Coon entra sin agacharse."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "hholove-ipet-arenero-wifi",
    primaryKeyword: "HHOLOVE iPet arenero automatico opiniones",
    searchIntentSummary: "Revisar prestaciones, capacidad de 60L y App del HHOLOVE iPet en Amazon",
    title: "HHOLOVE iPet Arenero Inteligente: Opiniones, sensores y compatibilidad de arena",
    linksToExistingSlugs: pickLinks("airrobo-arenero-autolimpiable", "tonepie-t1-pro-autolimpiable", "granulometria-ideal-arena-arenero-automatico"),
    amazonProductFocus: "HHOLOVE iPet Self-Cleaning Cat Litter Box 60L WiFi",
    uniqueVisualBrief: "Arenero cilíndrico blanco mate en una esquina luminosa del salón junto a una maceta segura para gatos y un gato bicolor."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "petcove-purrtek-autolimpiable",
    primaryKeyword: "Petcove PurrTek arenero inteligente reseña",
    searchIntentSummary: "Analizar seguridad, capacidad y ruido del modelo Petcove PurrTek",
    title: "Petcove PurrTek: Reseña completa, nivel de ruido y rendimiento con 2 gatos",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-para-varios-gatos", "nivel-de-ruido-real-en-decibelios-se-puede-dormir-con-el-arenero", "mejores-bolsas-recambio-compatibles-arenero-inteligente"),
    amazonProductFocus: "Petcove PurrTek Self Cleaning Cat Litter Box",
    uniqueVisualBrief: "Dos gatos domésticos observando un arenero automático blanco sobre alfombrilla gris en un pasillo amplio con luz natural."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "littermaid-3-edicion-rastrillo",
    primaryKeyword: "LitterMaid 3rd Edition opiniones",
    searchIntentSummary: "Analizar el clásico arenero de rastrillo económico LitterMaid 3.ª edición",
    title: "LitterMaid 3.ª Edición (Multi-Cat): Reseña del rastrillo automático clásico",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-cristales", "mejores-areneros-autolimpiables-baratos-economicos", "arenero-autolimpiable-automatico-vs-semiautomatico"),
    amazonProductFocus: "LitterMaid Single & Multi-Cat Self-Cleaning Litter Box",
    uniqueVisualBrief: "Bandeja rectangular abierta con rastrillo automático y cubierta alta lateral colocada en un lavadero luminoso junto a un gato gris."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "petsafe-simply-clean-continuo",
    primaryKeyword: "PetSafe Simply Clean opiniones",
    searchIntentSummary: "Evaluar el sistema de cinta transportadora lenta continua de PetSafe Simply Clean",
    title: "PetSafe Simply Clean: Análisis del arenero giratorio lento sin sensores WiFi",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-smartspin", "mejores-areneros-autolimpiables-baratos-economicos", "por-que-mi-gato-se-queda-mirando-girar-el-arenero-inteligente"),
    amazonProductFocus: "PetSafe Simply Clean Continuous Self-Cleaning Litter Box",
    uniqueVisualBrief: "Arenero circular abierto de rotación continua muy lenta en un rincón tranquilo con suelo de madera y un gato naranja descansando."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "mova-lr10-prime-arenero-ia",
    primaryKeyword: "Mova LR10 Prime arenero opiniones",
    searchIntentSummary: "Reseña del lanzamiento Mova LR10 Prime (ecosistema Dreame) con desodorización",
    title: "Mova LR10 Prime: Análisis del arenero inteligente con filtro biológico y App",
    linksToExistingSlugs: pickLinks("petkit-pura-max-2", "catlink-scooper-pro-ultra", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app"),
    amazonProductFocus: "MOVA LR10 Prime Self-Cleaning Cat Litter Box",
    uniqueVisualBrief: "Arenero inteligente de estética futurista blanca y gris perla en un salón moderno con sofá claro y un gato británico de pelo corto."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "uahpet-arenero-bateria-inalambrico",
    primaryKeyword: "Uahpet arenero automatico bateria opiniones",
    searchIntentSummary: "Evaluar arenero automático recargable sin cables en el suelo (protección mordeduras)",
    title: "Uahpet Arenero Automático Recargable: ¿Funciona bien sin cable fijo?",
    linksToExistingSlugs: pickLinks("como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde", "baterias-de-respaldo-y-powerstations-para-areneros-inteligentes", "mejores-areneros-inteligentes-compactos-pisos-pequenos"),
    amazonProductFocus: "Uahpet Self Cleaning Cat Litter Box inalámbrico o accesorios",
    uniqueVisualBrief: "Arenero limpio sin cables visibles apoyado en el suelo de un baño minimalista con un gato curioso olfateando el borde."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "pawspik-acero-inoxidable-automatico",
    primaryKeyword: "PawsPik arenero automatico acero inoxidable",
    searchIntentSummary: "Analizar la ventaja higiénica del tambor o cubeta en acero inoxidable anti-olores",
    title: "PawsPik Arenero Automático de Acero Inoxidable: Reseña anti-olores e higiene",
    linksToExistingSlugs: pickLinks("como-eliminar-olor-amoniaco-arenero-inteligente", "como-desmontar-y-lavar-el-tambor-sin-mojar-la-base", "neakasa-m1-arenero-abierto"),
    amazonProductFocus: "PawsPik Stainless Steel Self-Cleaning Cat Litter Box",
    uniqueVisualBrief: "Primer plano de una bandeja sanitaria automática con cubeta interior de acero inoxidable cepillado reluciente en una cocina-lavadero moderna."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "cumrige-arenero-wifi-65l",
    primaryKeyword: "Cumrige arenero autolimpiable opiniones",
    searchIntentSummary: "Revisar el modelo económico Cumrige 65L de Amazon y su App Tuya",
    title: "Cumrige 65L WiFi: Reseña del arenero autolimpiable económico con luz ambiental",
    linksToExistingSlugs: pickLinks("tonepie-t1-pro-autolimpiable", "airrobo-arenero-autolimpiable", "mejores-areneros-autolimpiables-baratos-economicos"),
    amazonProductFocus: "Cumrige Self Cleaning Cat Litter Box 65L WiFi",
    uniqueVisualBrief: "Arenero cilíndrico blanco con suave luz LED ambiental en un dormitorio moderno al anochecer con un gato atigrado dormitando."
  },
  {
    type: "transactional",
    cluster: "resenas-areneros",
    isNewCluster: false,
    slug: "amztoy-arenero-inteligente-resena",
    primaryKeyword: "Amztoy arenero automatico opiniones",
    searchIntentSummary: "Evaluar prestaciones reales, tamaño de tambor y ruido del Amztoy en Amazon",
    title: "Amztoy Arenero Automático: Opiniones, capacidad real y compatibilidad de arenas",
    linksToExistingSlugs: pickLinks("els-pet-arenero-inteligente-uv", "meowant-mw-sc02-entrada-baja", "granulometria-ideal-arena-arenero-automatico"),
    amazonProductFocus: "Amztoy Automatic Self Cleaning Cat Litter Box",
    uniqueVisualBrief: "Arenero automático compacto sobre suelo laminado claro junto a una ventana con plantas y un gato joven mirando hacia fuera."
  },

  // =========================================================================
  // 2. comparativas (15 transactional)
  // =========================================================================
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "petsnowy-snow-plus-vs-petkit-pura-max-2",
    primaryKeyword: "PetSnowy Snow+ vs Petkit Pura Max 2",
    searchIntentSummary: "Comparar el sellado de bolsa automático del PetSnowy frente al cilindro 76L de Petkit",
    title: "PetSnowy Snow+ vs Petkit Pura Max 2: Duelo de sellado de olores y capacidad",
    linksToExistingSlugs: pickLinks("petkit-pura-max-2", "litter-robot-4-vs-petkit-pura-max-2", "como-eliminar-olor-amoniaco-arenero-inteligente"),
    amazonProductFocus: "PetSnowy Snow+ vs PETKIT Pura Max 2 en Amazon",
    uniqueVisualBrief: "Dos areneros inteligentes modernos (uno cúbico crema y otro cilíndrico blanco) enfrentados sobre una alfombra gris con un gato observando."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "petsnowy-snow-plus-vs-litter-robot-4",
    primaryKeyword: "PetSnowy Snow+ vs Litter-Robot 4",
    searchIntentSummary: "Comparativa de gama alta entre diseño cerrado con cortina y globo láser abierto",
    title: "PetSnowy Snow+ vs Litter-Robot 4: ¿Diseño cerrado o globo panorámico?",
    linksToExistingSlugs: pickLinks("litter-robot-4-whisker", "petkit-purobot-ultra-vs-litter-robot-4", "arenero-inteligente-cerrado-vs-abierto"),
    amazonProductFocus: "PetSnowy Snow+ vs Whisker Litter-Robot 4",
    uniqueVisualBrief: "Comparativa visual de un arenero cúbico con cortina frontal frente a un arenero esférico de gran apertura en salón luminoso."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "litter-robot-4-vs-litter-robot-3-connect",
    primaryKeyword: "Litter-Robot 4 vs Litter-Robot 3 Connect",
    searchIntentSummary: "Diferencias de ruido, láser OmniSense y tamaño de cajón entre LR4 y LR3",
    title: "Litter-Robot 4 vs Litter-Robot 3 Connect: ¿Merece la pena pagar la diferencia?",
    linksToExistingSlugs: pickLinks("litter-robot-4-whisker", "como-limpiar-el-litter-robot-4-y-su-globo-interior", "sensores-laser-tof-time-of-flight-vs-infrarrojos-ir-en-areneros"),
    amazonProductFocus: "Litter-Robot 4 vs Litter-Robot 3 Connect",
    uniqueVisualBrief: "Dos generaciones de arenero esférico blanco y gris oscuro en un estudio moderno con luz natural lateral."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "petkit-purobot-max-pro-vs-pura-max-2",
    primaryKeyword: "diferencias Purobot Max Pro frente a Pura Max 2",
    searchIntentSummary: "Decidir si pagar extra por la cámara IA integrada del Max Pro frente al Pura Max 2",
    title: "Petkit Purobot Max Pro vs Pura Max 2: ¿Necesitas la cámara IA integrada?",
    linksToExistingSlugs: pickLinks("petkit-pura-max-2", "petkit-purobot-ultra-camara-ia", "consumo-de-datos-wifi-y-privacidad-de-la-camara-del-arenero"),
    amazonProductFocus: "PETKIT Purobot Max Pro vs PETKIT Pura Max 2",
    uniqueVisualBrief: "Dos areneros Petkit blancos en un apartamento luminoso mientras un gato naranja se acerca a inspeccionar la entrada."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "neakasa-m1-vs-litter-robot-4",
    primaryKeyword: "Neakasa M1 vs Litter-Robot 4",
    searchIntentSummary: "Comparar el mejor arenero abierto (Neakasa) contra el referente cerrado (LR4)",
    title: "Neakasa M1 vs Litter-Robot 4: Duelo definitivo para gatos grandes y exigentes",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "litter-robot-4-whisker", "mejores-areneros-automaticos-gatos-grandes-maine-coon"),
    amazonProductFocus: "Neakasa M1 Open-Top vs Whisker Litter-Robot 4",
    uniqueVisualBrief: "Un gato Maine Coon grande frente a un arenero abierto superior a la izquierda y un domo esférico amplio a la derecha."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "neakasa-m1-vs-catlink-scooper-pro",
    primaryKeyword: "Neakasa M1 vs Catlink Scooper Pro",
    searchIntentSummary: "Comparar bandeja abierta con cajón 11.2 L frente a cabina multi-gato de 13 L",
    title: "Neakasa M1 vs Catlink Scooper Pro Ultra: Abierto XXL vs Cajón de 13 litros",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "catlink-scooper-pro-ultra", "mejores-areneros-inteligentes-para-varios-gatos"),
    amazonProductFocus: "Neakasa M1 vs CATLINK Scooper Pro Ultra",
    uniqueVisualBrief: "Dos gatos adultos en un salón moderno con dos estaciones sanitarias automáticas distintas en luz de mañana."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "ubpet-c20-vs-meowant-sc01",
    primaryKeyword: "Ubpet C20 vs MeoWant SC01",
    searchIntentSummary: "Comparativa de los dos mejores areneros compactos de entrada baja para pisos pequeños",
    title: "Ubpet C20 vs MeoWant MW-SC01: ¿Cuál es el mejor arenero compacto económico?",
    linksToExistingSlugs: pickLinks("meowant-mw-sc01-autolimpiable", "meowant-sc01-vs-catlink-baymax", "mejores-areneros-inteligentes-compactos-pisos-pequenos"),
    amazonProductFocus: "UBPET C20 vs MeoWant MW-SC01",
    uniqueVisualBrief: "Dos areneros inteligentes compactos colocados en un baño moderno de apartamento urbano con azulejos claros."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "petsafe-smartspin-vs-petkit-pura-max-2",
    primaryKeyword: "PetSafe SmartSpin vs Petkit Pura Max 2",
    searchIntentSummary: "Enfrentar el nuevo tambor rotatorio de PetSafe con el líder Petkit Pura Max 2",
    title: "PetSafe SmartSpin vs Petkit Pura Max 2: ¿Cuál controla mejor el olor?",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-smartspin", "petkit-pura-max-2", "desodorizador-petkit-n50-vs-purificador-smart-spray"),
    amazonProductFocus: "PetSafe ScoopFree SmartSpin vs PETKIT Pura Max 2",
    uniqueVisualBrief: "Comparativa fotográfica limpia de dos tambores rotatorios blancos sobre tarima de roble con luz diurna suave."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "furoomate-f8-vs-neakasa-m1",
    primaryKeyword: "Furoomate F8 vs Neakasa M1",
    searchIntentSummary: "Comparar dos areneros abiertos automáticos: opción económica frente al referente Pull & Wrap",
    title: "Furoomate F8 vs Neakasa M1: Duelo de areneros automáticos abiertos sin techo",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "neakasa-m1-vs-popur-x5", "mejores-areneros-inteligentes-abiertos-sin-techo"),
    amazonProductFocus: "Furoomate F8 vs Neakasa M1 Open-Top",
    uniqueVisualBrief: "Dos areneros abiertos por arriba en una habitación luminosa mientras un gato Ragdoll camina entre ambos."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "popur-x5-vs-petkit-pura-max-2",
    primaryKeyword: "Popur X5 vs Petkit Pura Max 2",
    searchIntentSummary: "Comparar bandeja basculante de cajón trasero externo frente a cilindro rotatorio cerrado",
    title: "Popur X5 vs Petkit Pura Max 2: Bandeja basculante trasera vs Cilindro 360°",
    linksToExistingSlugs: pickLinks("popur-x5-bandeja-abierta", "petkit-pura-max-2", "arquitectura-open-top-vs-rotacion-axial-vs-rotacion-vertical"),
    amazonProductFocus: "Popur X5 vs PETKIT Pura Max 2",
    uniqueVisualBrief: "Comparativa de un arenero de bandeja basculante con cofre trasero frente a un cilindro rotatorio blanco en salón moderno."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "arena-mandioca-vs-arena-maiz-arenero",
    primaryKeyword: "comparativa aglomeracion arena tapioca frente a grano vegetal",
    searchIntentSummary: "Comparar aglomeración, polvo y resistencia a la humedad entre mandioca y maíz",
    title: "Arena de Mandioca (Yuca) vs Arena de Maíz en Arenero Automático: ¿Cuál aglomera mejor?",
    linksToExistingSlugs: pickLinks("arena-de-maiz-y-mandioca-en-areneros-autolimpiables", "arena-bentonita-vs-arena-tofu-en-arenero-automatico", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Arena vegetal aglomerante de mandioca y maíz sin polvo en Amazon",
    uniqueVisualBrief: "Dos recipientes de cerámica con gránulos vegetales finos de color crema claro y amarillo pálido sobre mesa de madera junto a un gato."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "fuente-acero-inoxidable-vs-ceramica-gatos",
    primaryKeyword: "fuente acero inoxidable vs ceramica gatos",
    searchIntentSummary: "Comparativa transaccional para elegir fuente de agua complementaria al arenero inteligente",
    title: "Fuente de Agua de Acero Inoxidable vs Cerámica para Gatos: Higiene, ruido y acné felino",
    linksToExistingSlugs: pickLinks("importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "que-es-el-acne-felino-y-como-influye-la-higiene-de-su-entorno", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app"),
    amazonProductFocus: "Fuente de agua automática acero inoxidable 304 vs fuente de cerámica para gatos",
    uniqueVisualBrief: "Un gato bebiendo de una fuente de acero inoxidable junto a otra fuente de cerámica blanca sobre suelo limpio de cocina."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "comedero-automatico-con-camara-vs-sin-camara",
    primaryKeyword: "comedero automatico con camara vs sin camara",
    searchIntentSummary: "Ayudar a elegir comedero WiFi conectado a la misma App del arenero inteligente",
    title: "Comedero Automático con Cámara IA vs Sin Cámara: ¿Cuál complementa mejor tu arenero?",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "mejores-areneros-inteligentes-con-camara-y-app-wifi", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana"),
    amazonProductFocus: "PETKIT YumShare Dual Hopper con cámara vs comedero WiFi estándar",
    uniqueVisualBrief: "Comedero automático inteligente con cámara frontal sirviendo croquetas junto a un gato atento en cocina moderna."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "purificador-hepa-vs-ionizador-junto-arenero",
    primaryKeyword: "purificador hepa vs ionizador olor arenero",
    searchIntentSummary: "Comparar purificador HEPA H13 con carbón frente a desodorizador iónico/ozono",
    title: "Purificador HEPA H13 vs Ionizador junto al Arenero: ¿Cuál elimina más olor y pelo?",
    linksToExistingSlugs: pickLinks("purificador-de-aire-hepa-junto-al-arenero-inteligente-funciona", "carbon-activado-vs-ozono-vs-spray-en-areneros", "beneficios-higienicos-del-arenero-inteligente-para-personas-alergicas"),
    amazonProductFocus: "Purificador de aire HEPA H13 con filtro de carbón para mascotas vs ionizador USB",
    uniqueVisualBrief: "Purificador de aire cilíndrico compacto encendido al lado de un arenero inteligente en un estudio moderno libre de polvo."
  },
  {
    type: "transactional",
    cluster: "comparativas",
    isNewCluster: false,
    slug: "bolsas-con-cordon-vs-rollo-continuo-arenero",
    primaryKeyword: "bolsas cordon vs rollo continuo arenero inteligente",
    searchIntentSummary: "Comparar costo por cambio y sellado entre bolsas individuales y anillos continuos",
    title: "Bolsas Individuales con Cordón vs Rollo Continuo Termosellado en Areneros Inteligentes",
    linksToExistingSlugs: pickLinks("mejores-bolsas-recambio-compatibles-arenero-inteligente", "se-pueden-usar-bolsas-de-basura-normales-en-arenero-automatico", "como-funciona-el-sistema-auto-packing-de-sellado-termico-de-bolsas"),
    amazonProductFocus: "Bolsas de recambio con cordón vs cartuchos de película continua para areneros",
    uniqueVisualBrief: "Comparativa ordenada de bolsas reforzadas con cordón y un cartucho de película plástica junto al cajón de un arenero."
  },

  // =========================================================================
  // 3. mejores-areneros (15 transactional)
  // =========================================================================
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-espana-amazon",
    primaryKeyword: "mejores areneros inteligentes en España",
    searchIntentSummary: "Guía de compra localizada a Amazon.es con enchufe europeo 230V y envío en España",
    title: "Los 7 Mejores Areneros Inteligentes en España (2026): Modelos con envío en Amazon.es",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-calidad-precio", "compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "petkit-pura-max-2"),
    amazonProductFocus: "Top areneros autolimpiables disponibles con Prime en Amazon.es",
    uniqueVisualBrief: "Salón de apartamento luminoso en Madrid con arenero inteligente blanco sobre tarima y un gato europeo descansando al sol."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-mexico-amazon",
    primaryKeyword: "mejores areneros inteligentes en México",
    searchIntentSummary: "Guía de compra para México (Amazon.com.mx / Amazon.com 120V) y disponibilidad de arenas",
    title: "Los 6 Mejores Areneros Inteligentes en México: Precios, voltaje 120V y envío",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-calidad-precio", "compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "neakasa-m1-arenero-abierto"),
    amazonProductFocus: "Areneros inteligentes 110-120V disponibles en Amazon México y USA",
    uniqueVisualBrief: "Apartamento contemporáneo cálido con muebles de madera, planta interior segura y arenero automático blanco con gato atigrado."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-estados-unidos",
    primaryKeyword: "mejores areneros inteligentes en Estados Unidos",
    searchIntentSummary: "Guía de compra en español para hispanos en EE. UU. (Amazon.com) con servicio técnico local",
    title: "Los 6 Mejores Areneros Inteligentes en Estados Unidos (Amazon.com 2026)",
    linksToExistingSlugs: pickLinks("litter-robot-4-whisker", "neakasa-m1-arenero-abierto", "petkit-pura-max-2"),
    amazonProductFocus: "Whisker Litter-Robot 4, Neakasa M1 y PETKIT Pura Max 2 en Amazon.com",
    uniqueVisualBrief: "Casa amplia estadounidense con suelo de madera noble, arenero automático premium y dos gatos sanos caminando."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-automaticos-sin-wifi-sin-app",
    primaryKeyword: "areneros automaticos sin wifi ni app",
    searchIntentSummary: "Para usuarios que prefieren botones físicos sin depender de router, App ni nube",
    title: "Los 5 Mejores Areneros Automáticos Sin WiFi ni App (Plug & Play por Botones)",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-cristales", "arenero-autolimpiable-automatico-vs-semiautomatico", "por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz"),
    amazonProductFocus: "PetSafe ScoopFree Clásico, ChillX AutoEgg y Omega Paw Roll 'n Clean",
    uniqueVisualBrief: "Arenero automático minimalista con panel físico de un solo botón funcionando sin necesidad de móvil en una sala luminosa."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-gatos-orinan-de-pie",
    primaryKeyword: "mejores areneros para gatos que orinan de pie",
    searchIntentSummary: "Modelos herméticos de una sola pieza que evitan fugas cuando el gato orina alto",
    title: "Los 5 Mejores Areneros Inteligentes para Gatos que Orinan de Pie (Cero Fugas)",
    linksToExistingSlugs: pickLinks("mi-gato-orina-de-pie-contra-la-pared-del-arenero-solucion", "filtracion-de-orina-debajo-del-tambor-causas-y-solucion", "petkit-pura-max-2"),
    amazonProductFocus: "PETKIT Pura Max 2 (cilindro ShieldBase 360°) y Neakasa M1",
    uniqueVisualBrief: "Detalle de la entrada de un arenero inteligente con junta impermeable sin costuras mientras un gato alto entra cómodamente."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-gatos-pelo-largo",
    primaryKeyword: "mejores areneros inteligentes gatos pelo largo",
    searchIntentSummary: "Modelos y arenas para Persa, Ragdoll o Bosque de Noruega que evitan enredos en patas",
    title: "Los 5 Mejores Areneros Inteligentes para Gatos de Pelo Largo (Persa y Ragdoll)",
    linksToExistingSlugs: pickLinks("higiene-en-gatos-de-pelo-largo-como-evitar-que-se-manche-al-salir", "gatos-braquicefalos-persas-y-exoticos-en-areneros-inteligentes", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Neakasa M1 Open-Top, Litter-Robot 4 y arena de tofu 1.5 mm anti-arrastre",
    uniqueVisualBrief: "Gato Persa blanco de pelo largo saliendo limpio de un arenero automático amplio sobre una alfombrilla panal."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-inteligentes-gatos-miedosos",
    primaryKeyword: "areneros silenciosos ideales para felinos asustadizos",
    searchIntentSummary: "Guía de compra enfocada en modelos abiertos, silenciosos y con baja vibración",
    title: "Los 5 Mejores Areneros Inteligentes para Gatos Miedosos o Asustadizos",
    linksToExistingSlugs: pickLinks("como-acostumbrar-gato-miedoso-arenero-inteligente", "mejores-areneros-inteligentes-abiertos-sin-techo", "feromonas-feliway-y-catnip-para-aceptar-el-arenero-automatico"),
    amazonProductFocus: "Neakasa M1 Open-Top + Popur X5 + Difusor Feliway Classic",
    uniqueVisualBrief: "Gato tímido atigrado acercándose confiado a un arenero abierto bajo en un rincón tranquilo con luz cálida."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-para-gatos-con-heces-blandas",
    primaryKeyword: "arenero inteligente para gatos con diarrea",
    searchIntentSummary: "Qué modelos y ajustes permiten manejar gatos con IBD o heces blandas sin manchar la rejilla",
    title: "Los 4 Mejores Areneros Inteligentes si tu Gato Tiene Heces Blandas o IBD",
    linksToExistingSlugs: pickLinks("olor-a-heces-blandas-o-diarrea-en-arenero-automatico-que-hacer", "gatos-con-enfermedad-inflamatoria-intestinal-ibd-y-registro-en-app", "tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos"),
    amazonProductFocus: "Neakasa M1, Petkit Pura Max 2 (temporizador 15-20 min) y bentonita ultra rápida",
    uniqueVisualBrief: "Arenero inteligente fácil de desmontar colocado cerca de un cuarto de lavado impecable con productos de limpieza enzimática."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-rampas-y-escalones-para-arenero",
    primaryKeyword: "mejores rampas y escalones para arenero",
    searchIntentSummary: "Comparativa de compra de rampas universales y escalones recolectores de arena",
    title: "Las 6 Mejores Rampas y Escalones Antideslizantes para Areneros Inteligentes",
    linksToExistingSlugs: pickLinks("alfombrilla-panal-doble-capa-vs-rampa-recolectora", "adaptacion-gatos-senior-mayores-con-artrosis-al-arenero-automatico", "mejores-areneros-entrada-baja-gatos-mayores-senior"),
    amazonProductFocus: "Rampa escalón universal para Litter-Robot, Petkit y Neakasa con rejilla atrapa-arena",
    uniqueVisualBrief: "Gato mayor subiendo cómodamente por una rampa escalonada con rejilla colocada frente a un arenero inteligente."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-limpiadores-enzimaticos-arenero-gatos",
    primaryKeyword: "mejores limpiadores enzimaticos para arenero",
    searchIntentSummary: "Ranking de sprays enzimáticos seguros para lona de silicona y plásticos ABS",
    title: "Los 6 Mejores Limpiadores Enzimáticos Seguros para Areneros Inteligentes",
    linksToExistingSlugs: pickLinks("como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero", "por-que-nunca-usar-lejia-ni-amoniaco-para-limpiar-el-arenero", "que-toallitas-usar-para-la-limpieza-rapida-semanal-del-arenero"),
    amazonProductFocus: "Limpiadores enzimáticos bio-activos sin lejía ni aceites esenciales en Amazon",
    uniqueVisualBrief: "Botella pulverizadora de limpiador enzimático ecológico junto a un paño de microfibra y un tambor de arenero recién lavado."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-purificadores-hepa-olor-arenero",
    primaryKeyword: "mejores purificadores de aire para arenero gatos",
    searchIntentSummary: "Guía de compra de purificadores HEPA + carbón activado dedicados a caspa y amoníaco",
    title: "Los 5 Mejores Purificadores de Aire HEPA para Colocar Junto al Arenero del Gato",
    linksToExistingSlugs: pickLinks("purificador-de-aire-hepa-junto-al-arenero-inteligente-funciona", "purificador-de-aire-hepa-junto-al-arenero-inteligente-funciona", "beneficios-higienicos-del-arenero-inteligente-para-personas-alergicas"),
    amazonProductFocus: "Levoit / Coway / Xiaomi Purificador HEPA H13 con filtro de carbón para mascotas",
    uniqueVisualBrief: "Purificador de aire moderno blanco funcionando silenciosamente a medio metro de un arenero inteligente en salón minimalista."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-filtros-carbon-activado-universales",
    primaryKeyword: "mejores filtros carbon activado arenero",
    searchIntentSummary: "Comparativa de recambios recortables y cartuchos de carbón activado para cualquier marca",
    title: "Los 6 Mejores Filtros de Carbón Activado Universales y Recortables para Areneros",
    linksToExistingSlugs: pickLinks("mejores-desodorizadores-y-filtros-carbon-arenero", "carbon-activado-vs-ozono-vs-spray-en-areneros", "bicarbonato-o-carbon-activado-en-arena-de-arenero-automatico"),
    amazonProductFocus: "Pack de filtros de carbón activado recortables y cartuchos compatibles Amazon",
    uniqueVisualBrief: "Filtros negros de esponja de carbón activado dispuestos ordenadamente junto a la gaveta abierta de un arenero inteligente."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-arenas-tofu-micro-pellets-arenero",
    primaryKeyword: "top marcas sustrato vegetal tofu micro-pellets",
    searchIntentSummary: "Ranking específico de arenas de tofu de grano fino/triturado (1.5 mm) que pasan el tamiz",
    title: "Las 6 Mejores Arenas de Tofu (Micro-Pellets 1.5 mm) para Areneros Automáticos",
    linksToExistingSlugs: pickLinks("como-usar-arena-de-tofu-en-petkit-y-catlink", "arena-bentonita-vs-arena-tofu-en-arenero-automatico", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Arena vegetal de tofu triturado y micro-pellets 1.5 mm PIDAN / PETKIT",
    uniqueVisualBrief: "Primer plano de pellets finos y cortos de arena de tofu natural formando un grumo firme dentro de un tamiz de arenero."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-kits-limpieza-sensores-arenero",
    primaryKeyword: "kit limpieza sensores arenero inteligente",
    searchIntentSummary: "Guía de compra de aire comprimido sin residuos, gamuzas antiestáticas y fundas de cable",
    title: "Los 5 Accesorios de Mantenimiento para Sensores, Lona y Cables de tu Arenero",
    linksToExistingSlugs: pickLinks("como-limpiar-las-lentes-de-los-sensores-sin-rayarlas", "kit-de-limpieza-mensual-para-tu-arenero-inteligente", "como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde"),
    amazonProductFocus: "Kit de limpieza de lentes, soplador de aire manual, fundas anti-mordeduras y enchufe WiFi",
    uniqueVisualBrief: "Mesa de madera con soplador de aire, paños de microfibra y funda trenzada protectora junto a la base de un arenero inteligente."
  },
  {
    type: "transactional",
    cluster: "mejores-areneros",
    isNewCluster: false,
    slug: "mejores-areneros-automaticos-segundas-residencias",
    primaryKeyword: "arenero automatico para segunda residencia",
    searchIntentSummary: "Qué modelos son mejores para casas de fin de semana (sin WiFi o con batería/enchufe remoto)",
    title: "Los 5 Mejores Areneros Automáticos para Segundas Residencias y Casas de Campo",
    linksToExistingSlugs: pickLinks("como-transportar-el-arenero-inteligente-en-el-maletero-del-coche", "como-usar-un-enchufe-inteligente-wifi-como-respaldo-del-arenero", "arenero-autolimpiable-automatico-vs-semiautomatico"),
    amazonProductFocus: "Omega Paw Roll 'n Clean, MeoWant SC01 y enchufe inteligente WiFi",
    uniqueVisualBrief: "Casa luminosa de fin de semana con suelo rústico y un arenero compacto listo junto a un transportín de viaje."
  },

  // =========================================================================
  // 4. configuracion-y-problemas (20 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "solucion-error-luces-litter-robot-4",
    primaryKeyword: "errores luces Litter-Robot 4 solucion",
    searchIntentSummary: "Decodificar cada patrón de barra LED azul/roja/amarilla/blanca en el Litter-Robot 4",
    title: "Códigos de Luces del Litter-Robot 4: Qué significa cada color y cómo solucionarlo",
    linksToExistingSlugs: pickLinks("litter-robot-4-whisker", "luz-roja-azul-o-amarilla-parpadeante-en-arenero-significado", "como-limpiar-el-litter-robot-4-y-su-globo-interior"),
    amazonProductFocus: "Litter-Robot 4 y kits de filtros/bolsas compatibles",
    uniqueVisualBrief: "Detalle de la barra LED frontal de un arenero esférico iluminada en azul y amarillo en una habitación luminosa."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "petkit-pura-max-2-error-cilindro-bloqueado",
    primaryKeyword: "Petkit Pura Max 2 error cilindro bloqueado",
    searchIntentSummary: "Solucionar fallos de motor, imán de posición o bloqueo de cilindro en Pura Max / Max 2",
    title: "Petkit Pura Max 2: Cómo solucionar error de cilindro bloqueado o giro interrumpido",
    linksToExistingSlugs: pickLinks("petkit-pura-max-2", "error-tapa-o-cilindro-no-instalado-sensor-magnetico", "tambor-del-arenero-detenido-a-mitad-de-giro-que-hacer"),
    amazonProductFocus: "PETKIT Pura Max 2 y recambio de lona ShieldBase / desodorizador N50",
    uniqueVisualBrief: "Vista superior del cilindro desmontable de un arenero blanco alineándose sobre los rodillos de la base."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "neakasa-m1-error-calibracion-y-bolsa",
    primaryKeyword: "Neakasa M1 errores frecuentes solucion",
    searchIntentSummary: "Resolver errores de detección de bandeja, bolsa abierta o falsas pausas IR en Neakasa M1",
    title: "Neakasa M1: Solución a errores de sensores infrarrojos, cajón abierto y calibración",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "como-limpiar-un-arenero-abierto-neakasa-m1-paso-a-paso", "como-calibrar-bascula-sensor-peso-arenero"),
    amazonProductFocus: "Neakasa M1 Open-Top y bolsas Pull & Wrap de recambio",
    uniqueVisualBrief: "Cajón inferior semiabierto de un arenero abierto moderno mostrando los sensores laterales impecables."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "catlink-scooper-error-radar-y-desconexion",
    primaryKeyword: "Catlink Scooper error radar y wifi",
    searchIntentSummary: "Resolver fallos de radar de microondas y desconexiones en la App CATLINK",
    title: "Catlink Scooper Pro y BayMax: Solución a errores de radar, peso y WiFi",
    linksToExistingSlugs: pickLinks("catlink-scooper-pro-ultra", "catlink-baymax-compacto", "por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz"),
    amazonProductFocus: "CATLINK Scooper Pro Ultra y filtros de carbón compatibles",
    uniqueVisualBrief: "Panel frontal de un arenero Catlink junto a un smartphone mostrando la pantalla de calibración de la App."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "meowant-sc01-error-app-airpet-y-sensores",
    primaryKeyword: "MeoWant error app Airpet y sensores",
    searchIntentSummary: "Cómo emparejar la App AIRPET y limpiar el radar frontal en MeoWant SC01/SC02",
    title: "MeoWant SC01 y SC02: Solución a fallos de la App AIRPET, radar y reinicio",
    linksToExistingSlugs: pickLinks("meowant-mw-sc01-autolimpiable", "meowant-mw-sc02-entrada-baja", "como-resetear-de-fabrica-un-arenero-inteligente"),
    amazonProductFocus: "MeoWant MW-SC01 / MW-SC02 y recambios compatibles",
    uniqueVisualBrief: "Arenero compacto blanco apoyado en un suelo de baño luminoso junto a un teléfono móvil conectado."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "petsafe-scoopfree-rastrillo-atascado-solucion",
    primaryKeyword: "PetSafe ScoopFree rastrillo atascado solucion",
    searchIntentSummary: "Solucionar atascos del rastrillo metálico por exceso de sílice o heces adheridas",
    title: "PetSafe ScoopFree: Qué hacer si el rastrillo se atasca o no completa el barrido",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-cristales", "se-puede-usar-arena-de-silice-en-arenero-tambor", "tambor-del-arenero-detenido-a-mitad-de-giro-que-hacer"),
    amazonProductFocus: "PetSafe ScoopFree Crystal Pro y bandejas de repuesto de sílice",
    uniqueVisualBrief: "Primer plano del rastrillo metálico limpio de una bandeja automática con cristales de sílice blancos y azules."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "catgenie-codigos-error-pitidos-desague",
    primaryKeyword: "CatGenie codigos de error y pitidos",
    searchIntentSummary: "Diagnosticar pitidos de sensor de agua (Eye), bomba de drenaje y cartucho SaniSolution",
    title: "CatGenie A.I.: Guía de códigos de error, pitidos del sensor óptico y atascos",
    linksToExistingSlugs: pickLinks("catgenie-ai-lavable-desague", "instalacion-del-catgenie-en-el-bano- o-lavadero-toma-de-agua", "catgenie-lavable-vs-arenero-con-bolsas"),
    amazonProductFocus: "CatGenie A.I. y cartuchos SaniSolution / gránulos lavables",
    uniqueVisualBrief: "Unidad CatGenie conectada a la toma de agua en un cuarto de baño luminoso con luz de estado verde encendida."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "conectar-arenero-inteligente-router-wifi-6-mesh",
    primaryKeyword: "conectar arenero inteligente a router WiFi 6 Mesh",
    searchIntentSummary: "Trucos de red (band steering, AP aislado, WPA2) para emparejar areneros en Mesh modernos",
    title: "Cómo Conectar un Arenero Inteligente a un Router WiFi 6, Mesh o Starlink",
    linksToExistingSlugs: pickLinks("por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz", "protocolos-wifi-y-bluetooth-ble-en-el-emparejamiento-del-arenero", "como-usar-un-enchufe-inteligente-wifi-como-respaldo-del-arenero"),
    amazonProductFocus: "Areneros WiFi + Enchufe Smart 2.4 GHz compatible con redes Mesh",
    uniqueVisualBrief: "Router WiFi moderno sobre estantería y arenero inteligente en la misma habitación con icono de conexión estable en móvil."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "calibrar-arenero-inteligente-en-suelos-irregulares",
    primaryKeyword: "calibrar arenero en suelo irregular baldosas",
    searchIntentSummary: "Evitar errores de báscula cuando una pata cae en la llaga de una baldosa o suelo inclinado",
    title: "Cómo Nivelar y Calibrar un Arenero Inteligente en Suelos Irregulares o Baldosas",
    linksToExistingSlugs: pickLinks("como-calibrar-bascula-sensor-peso-arenero", "se-puede-poner-un-arenero-inteligente-sobre-alfombra-o-moqueta", "por-que-el-arenero-marca-peso-incorrecto-del-gato"),
    amazonProductFocus: "Base rígida niveladora y alfombrilla panal EVA antideslizante",
    uniqueVisualBrief: "Nivel de burbuja sobre una tabla base rígida colocada bajo las patas de un arenero inteligente en suelo rústico."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "arenero-desconectado-offline-app-cada-pocos-dias",
    primaryKeyword: "arenero inteligente aparece offline en app",
    searchIntentSummary: "Solucionar desconexiones intermitentes por ahorro de energía del router o IP dinámica",
    title: "Por Qué tu Arenero Inteligente Aparece 'Offline' en la App y Cómo Fijar la IP",
    linksToExistingSlugs: pickLinks("por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz", "solucion-si-la-app-no-envia-notificaciones-al-movil", "como-usar-un-enchufe-inteligente-wifi-como-respaldo-del-arenero"),
    amazonProductFocus: "Enchufe inteligente WiFi y areneros con reconexión automática",
    uniqueVisualBrief: "Smartphone mostrando el estado conectado en verde junto a un arenero inteligente en salón minimalista."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "reiniciar-contador-cajon-lleno-todas-marcas",
    primaryKeyword: "reiniciar contador cajon lleno arenero",
    searchIntentSummary: "Cómo resetear manualmente el porcentaje de llenado del cajón tras cambiar la bolsa",
    title: "Cómo Reiniciar el Contador de Cajón Lleno tras Cambiar la Bolsa (Todas las Marcas)",
    linksToExistingSlugs: pickLinks("error-cajon-de-residuos-lleno-cuando-esta-vacio", "como-colocar-bolsa-cajon-arenero-sin-bloquear-sensor-lleno", "mejores-bolsas-recambio-compatibles-arenero-inteligente"),
    amazonProductFocus: "Bolsas de recambio con cordón compatibles con sensores ópticos",
    uniqueVisualBrief: "Mano colocando una bolsa limpia estirada dentro del cajón de residuos de un arenero inteligente."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "error-sensor-torque-o-inclinacion-tambor",
    primaryKeyword: "error sensor inclinacion o torque arenero",
    searchIntentSummary: "Qué significa el fallo de par motor / inclinación por arena apelmazada en un lateral",
    title: "Error de Par Motor o Inclinación del Tambor: Por Qué Ocurre y Cómo Corregirlo",
    linksToExistingSlugs: pickLinks("fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico", "linea-max-de-llenado-de-arena-que-pasa-si-pones-demasiada", "motores-brushless-dc-y-control-de-corriente-antipellizco"),
    amazonProductFocus: "Arena aglomerante ligera de tofu 1.5 mm y bentonita fina",
    uniqueVisualBrief: "Interior de un cilindro de arenero mostrando la arena nivelada uniformemente debajo de la línea máxima."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "por-que-el-arenero-no-detecta-al-gato-al-entrar",
    primaryKeyword: "arenero inteligente no detecta al gato",
    searchIntentSummary: "Diagnosticar por qué el robot no dispara la limpieza tras una visita (peso bajo o pelo oscuro)",
    title: "Por Qué el Arenero Inteligente No Detecta Cuando Entra tu Gato (4 Causas)",
    linksToExistingSlugs: pickLinks("peso-minimo-gatitos-arenero-automatico-modo-manual", "sensores-laser-tof-time-of-flight-vs-infrarrojos-ir-en-areneros", "como-calibrar-bascula-sensor-peso-arenero"),
    amazonProductFocus: "Areneros con doble detección (báscula + radar mmWave) como Petkit Pura Max 2",
    uniqueVisualBrief: "Gato negro esbelto entrando en un arenero automático con sensor láser superior iluminado."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "como-cambiar-de-cuenta-o-vender-arenero-desvincular",
    primaryKeyword: "desvincular arenero inteligente de la cuenta",
    searchIntentSummary: "Cómo borrar datos y desvincular el dispositivo de la nube antes de regalarlo o venderlo",
    title: "Cómo Desvincular tu Arenero Inteligente de tu Cuenta Antes de Venderlo o Regalarlo",
    linksToExistingSlugs: pickLinks("como-resetear-de-fabrica-un-arenero-inteligente", "como-compartir-el-arenero-inteligente-con-otro-movil-de-la-familia", "como-desmontar-y-lavar-el-tambor-sin-mojar-la-base"),
    amazonProductFocus: "Areneros inteligentes nuevos y accesorios de reacondicionamiento",
    uniqueVisualBrief: "Arenero inteligente limpio embalado junto a su caja y teléfono mostrando la opción de desvincular dispositivo."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "arenero-gira-al-reves-y-vacia-toda-la-arena",
    primaryKeyword: "arenero automatico tira toda la arena al girar",
    searchIntentSummary: "Corregir fallos de imán Hall invertido o pulsación accidental del modo vaciado",
    title: "Mi Arenero Gira en Sentido Contrario y Tira Toda la Arena Limpia: Solución",
    linksToExistingSlugs: pickLinks("diferencia-entre-boton-clean-y-boton-empty-cuidado-al-pulsarlo", "sensores-hall-magneticos-como-sabe-el-arenero-la-posicion-del-tambor", "como-bloquear-los-botones-fisicos-del-arenero-bloqueo-infantil"),
    amazonProductFocus: "Recambios de rejilla tamizadora y arena aglomerante de alta densidad",
    uniqueVisualBrief: "Tambor de arenero siendo encajado correctamente sobre los carriles de la base electrónica."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "configurar-limpieza-programada-por-horas-vs-automatica",
    primaryKeyword: "limpieza programada vs automatica arenero",
    searchIntentSummary: "Cuándo conviene usar ciclos horarios fijos frente a limpieza tras cada visita",
    title: "Modo Automático tras Cada Visita vs Limpieza Programada por Horas: Cuál Elegir",
    linksToExistingSlugs: pickLinks("como-configurar-el-modo-no-molestar-y-horario-nocturno", "tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos", "como-acostumbrar-gato-miedoso-arenero-inteligente"),
    amazonProductFocus: "Areneros inteligentes con programación horaria avanzada en App",
    uniqueVisualBrief: "Reloj digital moderno y smartphone sobre una mesa junto a un arenero inteligente en un salón tranquilo."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "error-humedad-alta-en-sensores-opticos-bano",
    primaryKeyword: "condensacion en sensores arenero inteligente",
    searchIntentSummary: "Solucionar lecturas falsas provocadas por vaho en el cristal del sensor infrarrojo",
    title: "Vaho y Condensación en los Sensores del Arenero: Cómo Evitar Falsas Detecciones",
    linksToExistingSlugs: pickLinks("poner-el-arenero-inteligente-en-el-bano-humedad-del-vapor", "como-limpiar-las-lentes-de-los-sensores-sin-rayarlas", "humedad-y-condensacion-dentro-del-cajon-de-residuos-solucion"),
    amazonProductFocus: "Gamuza de microfibra óptica y deshumidificador compacto para baño",
    uniqueVisualBrief: "Baño luminoso con ventana abierta y un arenero inteligente seco lejos de la mampara de ducha."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "actualizar-hora-y-zona-horaria-en-app-arenero",
    primaryKeyword: "cambiar zona horaria app arenero inteligente",
    searchIntentSummary: "Corregir el desfase de horas en el Modo Noche por cambio de horario o zona horaria",
    title: "El Modo Noche Se Activa a Otra Hora: Cómo Sincronizar la Zona Horaria en la App",
    linksToExistingSlugs: pickLinks("como-configurar-el-modo-no-molestar-y-horario-nocturno", "como-revisar-el-historial-de-errores-en-la-app-del-arenero", "como-actualizar-el-firmware-ota-del-arenero-sin-errores"),
    amazonProductFocus: "Areneros inteligentes con sincronización automática NTP",
    uniqueVisualBrief: "Pantalla de smartphone ajustando horarios diurnos y nocturnos con un gato durmiendo al fondo."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "como-comprobar-si-el-motor-del-arenero-funciona-bien",
    primaryKeyword: "comprobar motor arenero automatico falla",
    searchIntentSummary: "Prueba manual sin arena para distinguir un atasco de arena de un motor averiado",
    title: "Prueba en Vacío: Cómo Saber si Falla el Motor del Arenero o Es Solo Exceso de Arena",
    linksToExistingSlugs: pickLinks("fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico", "motores-brushless-dc-y-control-de-corriente-antipellizco", "como-limpiar-los-engranajes-y-rodillos-de-apoyo-del-tambor"),
    amazonProductFocus: "Motores de repuesto 12V y areneros con motor brushless silencioso",
    uniqueVisualBrief: "Base del arenero vacía y limpia mostrando el engranaje impulsor central en perfecto estado."
  },
  {
    type: "informational",
    cluster: "configuracion-y-problemas",
    isNewCluster: false,
    slug: "notificaciones-falsas-de-peso-por-gato-apoyado-fuera",
    primaryKeyword: "peso falso gato apoyado borde arenero",
    searchIntentSummary: "Explicar por qué la App marca 1.2 kg cuando el gato solo apoya las patas delanteras",
    title: "Por Qué la App Registra '1.2 kg' Cuando tu Gato Solo Mira Dentro del Arenero",
    linksToExistingSlugs: pickLinks("por-que-el-arenero-marca-peso-incorrecto-del-gato", "como-distingue-la-app-a-dos-gatos-que-pesan-casi-lo-mismo", "como-funcionan-las-4-celulas-de-carga-strain-gauge-de-la-bascula"),
    amazonProductFocus: "Areneros con filtrado inteligente de pesaje como Petkit Pura Max 2 y Litter-Robot 4",
    uniqueVisualBrief: "Gato curioso apoyando solo sus dos patas delanteras en el escalón de entrada de un arenero inteligente."
  },

  // =========================================================================
  // 5. arenas-y-consumibles (15 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-cascara-de-nuez-en-arenero-automatico",
    primaryKeyword: "arena cascara de nuez arenero automatico",
    searchIntentSummary: "Evaluar sostenibilidad, polvo oscuro y rendimiento en tamiz de la arena de cáscara de nuez",
    title: "Arena de Cáscara de Nuez en Areneros Inteligentes: ¿Funciona o Ensucia los Sensores?",
    linksToExistingSlugs: pickLinks("granulometria-ideal-arena-arenero-automatico", "peligro-polvo-arena-en-sensores-laser-infrarrojos", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Arenas vegetales aglomerantes sin polvo para arenero automático",
    uniqueVisualBrief: "Cuenco de cerámica con arena marrón natural granulada fina junto a un tambor de arenero limpio."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-de-trigo-aglomerante-en-arenero-robot",
    primaryKeyword: "uso de sustrato de trigo triturado en tambores rotatorios",
    searchIntentSummary: "Analizar la aglomeración, olor a cereal y riesgo de humedad de la arena de trigo",
    title: "Arena de Trigo Aglomerante en Areneros Automáticos: Pros, contras y humedad",
    linksToExistingSlugs: pickLinks("arena-de-maiz-y-mandioca-en-areneros-autolimpiables", "como-conservar-sacos-de-arena-aglomerante-sin-que-cojan-humedad", "por-que-arena-aglomerante-se-pega-al-tambor"),
    amazonProductFocus: "Arenas vegetales aglomerantes rápidas para gatos",
    uniqueVisualBrief: "Espigas secas decorativas junto a un cuenco de arena vegetal clara de grano fino en mesa de madera."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-de-papel-reciclado-aglomerante-compatibilidad",
    primaryKeyword: "arena de papel en arenero automatico",
    searchIntentSummary: "Explicar qué formatos de papel comprimido sirven (solo micro-gránulos) y cuáles atascan",
    title: "¿Sirve la Arena de Papel Reciclado para un Arenero Inteligente Autolimpiable?",
    linksToExistingSlugs: pickLinks("por-que-nunca-usar-pellets-de-madera-pino-en-tambor", "como-elegir-tamiz-rejilla-fina-o-gruesa-en-arenero-inteligente", "gatas-esterilizadas-o-recien-operadas-pueden-usar-arenero-automatico"),
    amazonProductFocus: "Arenas suaves libres de polvo para recuperación postoperatoria",
    uniqueVisualBrief: "Comparativa visual entre pellets largos incompatibles y microgránulos finos compatibles con rejilla de arenero."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-de-hierba-grass-litter-en-areneros",
    primaryKeyword: "arena de hierba grass litter arenero",
    searchIntentSummary: "Evaluar la ligereza y aglomeración rápida de la arena de semilla de hierba en robots",
    title: "Arena de Hierba (Grass Litter) en Areneros Inteligentes: Prueba de aglomeración",
    linksToExistingSlugs: pickLinks("peso-especifico-de-la-arena-por-que-4-litros-no-son-4-kilos", "arenas-hipoalergenicas-para-gatos-con-asma-en-arenero-automatico", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Arenas ligeras de origen vegetal sin polvo de sílice",
    uniqueVisualBrief: "Gránulos vegetales suaves de color beige verdoso en una pala medidora sobre encimera luminosa."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-tofu-te-verde-vs-carbon-activado",
    primaryKeyword: "arena tofu te verde vs carbon activado",
    searchIntentSummary: "Comparar variantes aromáticas suaves de tofu (té verde vs carbón) en domos cerrados",
    title: "Arena de Tofu de Té Verde vs Tofu con Carbón Activado en Areneros Cerrados",
    linksToExistingSlugs: pickLinks("arena-perfumada-vs-arena-sin-aroma-en-areneros-cerrados", "como-usar-arena-de-tofu-en-petkit-y-catlink", "como-usar-arena-de-tofu-en-petkit-y-catlink"),
    amazonProductFocus: "Arena de tofu micro-pellets 1.5 mm con carbón activado o té verde",
    uniqueVisualBrief: "Dos muestras de micro-pellets de tofu (uno blanco-verdoso y otro gris carbón) sobre plato de cerámica blanca."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arenas-de-supermercado-compatibles-mercadona-lidl-costco",
    primaryKeyword: "arena supermercado compatible arenero automatico",
    searchIntentSummary: "Qué criterios debe cumplir una arena de supermercado (Mercadona, Lidl, Costco, Walmart) para no atascar",
    title: "Arenas de Supermercado en Areneros Inteligentes: Qué Mirar en el Saco Antes de Comprar",
    linksToExistingSlugs: pickLinks("por-que-la-arena-de-bentonita-barata-forma-barro-gris", "granulometria-ideal-arena-arenero-automatico", "peligro-polvo-arena-en-sensores-laser-infrarrojos"),
    amazonProductFocus: "Arena de bentonita sódica profesional 99.9% libre de polvo en Amazon",
    uniqueVisualBrief: "Saco genérico sin marca junto a un tamiz metálico mostrando la diferencia entre grano fino limpio y polvo excesivo."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "prueba-de-aglomeracion-3-segundos-en-casa",
    primaryKeyword: "como probar si una arena aglomera bien",
    searchIntentSummary: "Test casero con 30 ml de agua tibia para comprobar si una arena es apta antes de llenar el robot",
    title: "El Test de los 30 ml: Cómo Probar si una Arena Es Apta Antes de Echarla al Robot",
    linksToExistingSlugs: pickLinks("por-que-arena-aglomerante-se-pega-al-tambor", "tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos", "por-que-la-arena-de-bentonita-barata-forma-barro-gris"),
    amazonProductFocus: "Bentonita sódica de aglomeración instantánea",
    uniqueVisualBrief: "Vaso medidor vertiendo agua sobre arena aglomerante en un recipiente de prueba formando una bola compacta seca."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "peso-real-bolsa-llena-cajon-arenero-inteligente",
    primaryKeyword: "cuanto pesa bolsa llena arenero automatico",
    searchIntentSummary: "Calcular cuánto pesa la bolsa al sacarla según arena (bentonita vs tofu) y evitar roturas",
    title: "Cuánto Pesa la Bolsa Llena del Cajón del Arenero (Bentonita vs Tofu) y Cómo Evitar Roturas",
    linksToExistingSlugs: pickLinks("peso-especifico-de-la-arena-por-que-4-litros-no-son-4-kilos", "mejores-bolsas-recambio-compatibles-arenero-inteligente", "bolsas-perfumadas-vs-bolsas-sin-olor-para-el-cajon-del-arenero"),
    amazonProductFocus: "Bolsas de recambio de alto micraje anti-desgarros con cordón",
    uniqueVisualBrief: "Báscula digital de equipaje pesando una bolsa cerrada con cordón junto al cajón abierto de un arenero."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "elegir-arena-segun-humedad-clima-ciudad-costera",
    primaryKeyword: "mejor arena arenero automatico clima humedo",
    searchIntentSummary: "Por qué en climas costeros (>70% humedad) el tofu pierde firmeza y conviene bentonita o mixta",
    title: "Qué Arena Usar en tu Arenero Inteligente si Vives en Ciudad Costera o Clima Húmedo",
    linksToExistingSlugs: pickLinks("como-mezclar-bentonita-y-tofu-proporcion-70-30", "humedad-y-condensacion-dentro-del-cajon-de-residuos-solucion", "como-conservar-sacos-de-arena-aglomerante-sin-que-cojan-humedad"),
    amazonProductFocus: "Bentonita sódica con carbón activado y bolsas desecantes de sílice",
    uniqueVisualBrief: "Apartamento luminoso frente al mar con ventana ventilada y un arenero inteligente funcionando en ambiente seco."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "como-almacenar-bloques-n50-y-filtros-sin-caducar",
    primaryKeyword: "como guardar recambios n50 y filtros carbon",
    searchIntentSummary: "Conservar herméticamente los paquetes de repuesto para que no absorban olores antes de usarlos",
    title: "Cómo Guardar los Recambios N50 y Filtros de Carbón para que No Pierdan Eficacia",
    linksToExistingSlugs: pickLinks("cuanto-dura-un-recambio-desodorizante-n50-y-como-saber-si-caduco", "mejores-desodorizadores-y-filtros-carbon-arenero", "como-organizar-los-recambios-bolsas-y-pala-junto-al-arenero"),
    amazonProductFocus: "Pack de recambios Petkit N50 sellados al vacío y contenedores herméticos",
    uniqueVisualBrief: "Estantería organizada con botes herméticos transparentes guardando bloques desodorizantes sellados y rollos de bolsas."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-micro-cristales-silice-vs-bentonita-en-petsafe",
    primaryKeyword: "cristales silice vs micro silice en PetSafe",
    searchIntentSummary: "Diferenciar sílice estándar, sílice fina y aglomerante en bandejas de rastrillo",
    title: "Cristales de Sílice Estándar vs Micro-Sílice en Areneros de Rastrillo (PetSafe)",
    linksToExistingSlugs: pickLinks("petsafe-scoopfree-cristales", "petsafe-scoopfree-vs-tambor-rotatorio", "se-puede-usar-arena-de-silice-en-arenero-tambor"),
    amazonProductFocus: "Recambios de cristales de sílice azul/blanco compatibles con PetSafe ScoopFree",
    uniqueVisualBrief: "Primer plano de cristales translúcidos de gel de sílice limpios en una bandeja rectangular de prueba."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "cuanto-dura-saco-10-kg-arena-en-arenero-inteligente",
    primaryKeyword: "cuanto dura saco 10 kg arena arenero automatico",
    searchIntentSummary: "Calculadora práctica de duración en semanas de un saco estándar de 10 kg o 12 L",
    title: "Cuánto Dura un Saco de 10 kg de Arena en un Arenero Inteligente (Tabla 1 a 3 Gatos)",
    linksToExistingSlugs: pickLinks("cuantos-kilos-de-arena-gasta-un-arenero-inteligente-al-mes", "comparativa-costo-anual-consumibles-petkit-vs-litter-robot-vs-neakasa", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Sacos ahorro de bentonita sódica 10-15 kg en Amazon",
    uniqueVisualBrief: "Saco grande de arena para gatos junto a una jarra medidora y un arenero blanco en lavadero ordenado."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "por-que-los-grumos-se-rompen-en-pedazos-pequenos",
    primaryKeyword: "grumos se rompen al girar arenero automatico",
    searchIntentSummary: "Diagnosticar rotura de grumos por arena vieja, poca profundidad o giro prematuro",
    title: "Por Qué los Grumos Se Deshacen al Girar el Tambor y Dejan Olor en la Arena Limpia",
    linksToExistingSlugs: pickLinks("tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos", "por-que-arena-aglomerante-se-pega-al-tambor", "cada-cuanto-cambiar-toda-la-arena-del-tambor-vaciado-total"),
    amazonProductFocus: "Bentonita sódica de alta cohesión anti-rotura",
    uniqueVisualBrief: "Tamiz de arenero inspeccionando un grumo sólido compacto frente a arena limpia suelta."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "como-rellenar-arena-sin-levantar-nube-de-polvo",
    primaryKeyword: "rellenar arena sin polvo en arenero cerrado",
    searchIntentSummary: "Técnica de vertido lento a ras de lecho y pausa previa para proteger sensores y pulmones",
    title: "Cómo Rellenar el Arenero Inteligente sin Levantar Polvo ni Descalibrar la Báscula",
    linksToExistingSlugs: pickLinks("calibracion-de-nivel-de-arena-en-la-app-tras-rellenar", "impacto-del-polvo-de-silice-cristalina-en-los-pulmones-del-gato", "linea-max-de-llenado-de-arena-que-pasa-si-pones-demasiada"),
    amazonProductFocus: "Pala dosificadora de arena y arena 99.9% libre de polvo",
    uniqueVisualBrief: "Cuchara dosificadora vertiendo suavemente arena limpia dentro de la boca de un arenero inteligente."
  },
  {
    type: "informational",
    cluster: "arenas-y-consumibles",
    isNewCluster: false,
    slug: "arena-biodegradable-compostable-en-areneros-automaticos",
    primaryKeyword: "arena biodegradable compostable arenero automatico",
    searchIntentSummary: "Diferenciar arena compostable vegetal de uso en jardín (no apta para huertos) vs basura",
    title: "Arenas Biodegradables en Areneros Inteligentes: Qué Se Puede Compostar y Qué No",
    linksToExistingSlugs: pickLinks("que-hacer-con-los-grumos-de-arena-de-tofu-inodoro-o-basura", "como-reciclar-y-desechar-las-bolsas-del-arenero-inteligente", "toxoplasmosis-y-embarazo-por-que-el-arenero-inteligente-es-el-mejor-aliado"),
    amazonProductFocus: "Bolsas biodegradables reforzadas y arena vegetal de tofu",
    uniqueVisualBrief: "Bolsa ecológica mate junto a pellets naturales de tofu en un hogar luminoso con plantas verdes."
  },

  // =========================================================================
  // 6. limpieza-y-olores (15 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-limpiar-petsnowy-snow-plus-paso-a-paso",
    primaryKeyword: "como limpiar PetSnowy Snow+ paso a paso",
    searchIntentSummary: "Guía de desmontaje de cortina magnética, globo interior y bandeja TiO2 del PetSnowy",
    title: "Cómo Desmontar y Limpiar el PetSnowy Snow+ Paso a Paso (Cortina y Tambor)",
    linksToExistingSlugs: pickLinks("como-desmontar-y-lavar-el-tambor-sin-mojar-la-base", "como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero", "como-secar-el-tambor-rapido-despues-de-lavarlo"),
    amazonProductFocus: "Limpiador enzimático seguro y bolsas oficiales compatibles PetSnowy",
    uniqueVisualBrief: "Tambor desmontado sobre una alfombrilla de baño siendo enjuagado con ducha de mano y agua tibia."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-limpiar-catlink-scooper-pro-y-baymax",
    primaryKeyword: "como limpiar Catlink Scooper Pro y BayMax",
    searchIntentSummary: "Instrucciones exactas para extraer el globo y limpiar las rejillas del filtro de carbón Catlink",
    title: "Cómo Limpiar el Catlink Scooper Pro y BayMax sin Mojar el Radar ni la Base",
    linksToExistingSlugs: pickLinks("catlink-scooper-pro-ultra", "catlink-baymax-compacto", "como-limpiar-las-lentes-de-los-sensores-sin-rayarlas"),
    amazonProductFocus: "Filtros de carbón activado Catlink y toallitas veterinarias sin alcohol",
    uniqueVisualBrief: "Globo desmontado de arenero blanco secándose al aire libre junto a una toalla de microfibra limpia."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-limpiar-meowant-sc01-y-sc02-tambor",
    primaryKeyword: "como limpiar arenero MeoWant SC01",
    searchIntentSummary: "Tutorial de lavado del tambor de 3 segundos y limpieza del filtro de gel del MeoWant",
    title: "Cómo Lavar el MeoWant MW-SC01 y SC02 en 5 Minutos (Tambor y Filtro)",
    linksToExistingSlugs: pickLinks("meowant-mw-sc01-autolimpiable", "meowant-mw-sc02-entrada-baja", "comparativa-facilidad-de-limpieza-que-arenero-se-lava-mas-rapido"),
    amazonProductFocus: "MeoWant MW-SC01 y packs de gel desodorizante compatible",
    uniqueVisualBrief: "Carcasa superior abierta revelando el tambor compacto listo para extraer sin herramientas."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-limpiar-popur-x5-y-airrobo-t1",
    primaryKeyword: "como limpiar Popur X5 y AirRobo",
    searchIntentSummary: "Limpieza del brazo volcador y tapa del cofre trasero en Popur X5 y tambor AirRobo",
    title: "Mantenimiento y Limpieza del Popur X5 y AirRobo: Bandeja, Brazo y Cofre",
    linksToExistingSlugs: pickLinks("popur-x5-bandeja-abierta", "airrobo-arenero-autolimpiable", "como-evitar-que-la-compuerta-del-cajon-se-atasque-con-arena"),
    amazonProductFocus: "Spray enzimático y toallitas desinfectantes sin alcohol",
    uniqueVisualBrief: "Bandeja basculante abierta limpia brillando bajo luz natural junto a su cofre trasero cerrado."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "se-puede-limpiar-arenero-inteligente-con-vaporeta",
    primaryKeyword: "limpiar arenero automatico con vaporeta vapor",
    searchIntentSummary: "Advertencia técnica sobre deformación de plásticos ABS y pegamento de lonas con vapor a 100 °C",
    title: "¿Se Puede Usar Vaporeta o Vapor Caliente para Desinfectar un Arenero Inteligente?",
    linksToExistingSlugs: pickLinks("como-desmontar-y-lavar-el-tambor-sin-mojar-la-base", "desinfeccion-del-arenero-inteligente-si-tu-gato-tuvo-giardia-o-paralisis", "como-eliminar-manchas-blancas-de-cal-o-polvo-en-el-interior-negro"),
    amazonProductFocus: "Limpiador enzimático bio-seguro y esponja suave no abrasiva",
    uniqueVisualBrief: "Comparativa de agua tibia con jabón neutro frente a señal de precaución sobre piezas plásticas ABS."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "quitar-olor-orina-incrustado-plastico-abs-viejo",
    primaryKeyword: "quitar olor pis incrustado plastico arenero",
    searchIntentSummary: "Cómo recuperar un cilindro o cajón de plástico rayado que ha absorbido olor a amoníaco",
    title: "Cómo Eliminar el Olor a Orina Incrustado en el Plástico Viejo del Arenero",
    linksToExistingSlugs: pickLinks("como-eliminar-olor-amoniaco-arenero-inteligente", "como-cambiar-la-lona-o-alfombrilla-interior-del-tambor", "como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero"),
    amazonProductFocus: "Limpiador enzimático concentrado y recambios de lona interior",
    uniqueVisualBrief: "Tambor plástico limpio en proceso de remojo con solución enzimática transparente en bañera luminosa."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-lavar-cortinas-magneticas-y-puertas-arenero",
    primaryKeyword: "limpiar cortina puerta arenero automatico",
    searchIntentSummary: "Limpieza e higiene de puertas abatibles y cortinas de entrada donde rozan patas y cola",
    title: "Cómo Lavar y Desinfectar las Cortinas Magnéticas y Puertas de Entrada del Arenero",
    linksToExistingSlugs: pickLinks("els-pet-arenero-inteligente-uv", "cada-cuanto-hacer-limpieza-profunda-del-arenero-inteligente", "que-toallitas-usar-para-la-limpieza-rapida-semanal-del-arenero"),
    amazonProductFocus: "Toallitas desinfectantes sin perfume para mascotas",
    uniqueVisualBrief: "Paño de microfibra limpiando suavemente el marco de entrada y la cortina de tela lavable de un arenero."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "desinfectar-arenero-inteligente-hongos-tina-calicivirus",
    primaryKeyword: "desinfectar arenero tina hongos calicivirus",
    searchIntentSummary: "Protocolo veterinario con desinfectantes seguros frente a esporas de tiña y virus felinos",
    title: "Desinfección Profunda del Arenero ante Tiña (Hongos), Panleucopenia o Calicivirus",
    linksToExistingSlugs: pickLinks("desinfeccion-del-arenero-inteligente-si-tu-gato-tuvo-giardia-o-paralisis", "aceites-esenciales-peligrosos-para-gatos-nunca-en-el-arenero", "por-que-nunca-usar-lejia-ni-amoniaco-para-limpiar-el-arenero"),
    amazonProductFocus: "Desinfectante veterinario de amplio espectro seguro tras enjuague",
    uniqueVisualBrief: "Guantes limpios desinfectando un tambor desmontado en zona ventilada siguiendo protocolo clínico."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "limpiar-manchas-de-arena-humeda-en-alfombra-o-sofa",
    primaryKeyword: "quitar manchas arena bentonita de alfombra",
    searchIntentSummary: "Truco para quitar pasta seca de bentonita o huellas de arena de alfombras y tapicerías",
    title: "Cómo Quitar Manchas de Arena de Bentonita Húmeda de Alfombras, Sofás y Suelos",
    linksToExistingSlugs: pickLinks("como-evitar-que-la-arena-salga-disparada-al-saltar-el-gato", "como-limpiar-la-alfombrilla-panal-de-doble-capa-paso-a-paso", "mejores-alfombrillas-y-rampas-antidesperdicio-arena"),
    amazonProductFocus: "Alfombrilla panal XXL y aspirador de mano para mascotas",
    uniqueVisualBrief: "Aspiradora de mano limpiando granos secos de arena sobre una alfombra gris de pelo corto."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-eliminar-olor-patas-del-gato-tras-usar-arenero",
    primaryKeyword: "olor en patas del gato despues del arenero",
    searchIntentSummary: "Evitar que el gato pise orina fresca ajustando profundidad del lecho y tiempo de espera",
    title: "Por Qué Huelen las Patas de tu Gato al Salir del Arenero y Cómo Evitarlo",
    linksToExistingSlugs: pickLinks("tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos", "por-que-arena-aglomerante-se-pega-al-tambor", "como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero"),
    amazonProductFocus: "Toallitas limpiadoras de patas hipoalergénicas y arena de aglomeración rápida",
    uniqueVisualBrief: "Primer plano de las almohadillas limpias de un gato blanco descansando sobre una manta clara."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-desatascar-rejilla-tamiz-arena-pegada",
    primaryKeyword: "como limpiar rejilla tamiz arena pegada",
    searchIntentSummary: "Cómo soltar costras de arena adheridas en las ranuras del tamiz sin rayar el plástico",
    title: "Cómo Desatascar y Dejar Como Nueva la Rejilla del Tamiz Cuando Se Pega Arena",
    linksToExistingSlugs: pickLinks("como-limpiar-el-petkit-pura-max-2-y-su-tamiz-magnetico", "spray-antiadherente-silicona-alimentaria-para-lona-tambor", "como-elegir-tamiz-rejilla-fina-o-gruesa-en-arenero-inteligente"),
    amazonProductFocus: "Recambio de rejilla tamizadora y cepillo suave de cerdas de silicona",
    uniqueVisualBrief: "Mano sujetando un tamiz de arenero limpio bajo el chorro de agua tibia del grifo."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "como-limpiar-junta-de-goma-inferior-del-cajon",
    primaryKeyword: "limpiar goma sellado cajon arenero",
    searchIntentSummary: "Mantenimiento de las juntas de goma que sellan el olor en el cajón inferior",
    title: "Limpieza e Hidratación de las Juntas de Silicona del Cajón para un Sellado Hermético",
    linksToExistingSlugs: pickLinks("mantenimiento-de-las-tiras-de-sellado-y-felpa-antifugas", "como-evitar-que-la-compuerta-del-cajon-se-atasque-con-arena", "olor-al-abrir-la-compuerta-durante-el-giro-como-reducirlo"),
    amazonProductFocus: "Tiras de sellado de repuesto y toallitas neutras",
    uniqueVisualBrief: "Detalle de la junta perimetral de silicona gris limpia en el borde de un cajón de residuos."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "control-olores-arenero-en-verano-ola-de-calor",
    primaryKeyword: "controlar olor arenero automatico en verano",
    searchIntentSummary: "Medidas de verano (vaciar cada 4 días, doble bloque N50, evitar sol directo)",
    title: "Olas de Calor (>30 °C): Cómo Evitar Malos Olores en el Arenero Inteligente en Verano",
    linksToExistingSlugs: pickLinks("como-evitar-moscas-de-la-fruta-o-mosquitos-en-el-cajon-del-arenero", "cuanto-dura-un-recambio-desodorizante-n50-y-como-saber-si-caduco", "humedad-y-condensacion-dentro-del-cajon-de-residuos-solucion"),
    amazonProductFocus: "Pack de bloques desodorizantes N50 y bolsas gruesas de verano",
    uniqueVisualBrief: "Salón fresco con persianas entornadas en día soleado de verano y un arenero inteligente en zona de sombra."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "limpiar-sensor-laser-superior-sin-rayar-acrilico",
    primaryKeyword: "limpiar ventana laser sensor arenero",
    searchIntentSummary: "Qué líquidos nunca usar sobre el policarbonato/acrílico de los sensores TOF",
    title: "Cómo Limpiar el Cristal de los Sensores Láser sin Opacar el Policarbonato",
    linksToExistingSlugs: pickLinks("como-limpiar-las-lentes-de-los-sensores-sin-rayarlas", "sensores-laser-tof-time-of-flight-vs-infrarrojos-ir-en-areneros", "error-de-radar-o-cortina-laser-bloqueada-por-pelo-de-gato"),
    amazonProductFocus: "Kit de gamuzas ópticas sin pelusa y pera de aire",
    uniqueVisualBrief: "Pera de aire manual soplando suavemente polvo fino de una ventana óptica superior de arenero."
  },
  {
    type: "informational",
    cluster: "limpieza-y-olores",
    isNewCluster: false,
    slug: "por-que-huele-mas-al-principio-cuando-cambias-a-robot",
    primaryKeyword: "olor al empezar a usar arenero automatico",
    searchIntentSummary: "Explicar por qué al pasar de bandeja abierta a cajón concentrado puede notarse al abrir la bolsa",
    title: "Por Qué Al Principio Notas Olor al Abrir el Cajón del Arenero (y Cómo Neutralizarlo)",
    linksToExistingSlugs: pickLinks("como-quitar-el-olor-a-plastico-nuevo-al-desembalar-el-arenero", "como-eliminar-olor-amoniaco-arenero-inteligente", "bolsas-perfumadas-vs-bolsas-sin-olor-para-el-cajon-del-arenero"),
    amazonProductFocus: "Purificador USB de cajón y recambios de carbón activado",
    uniqueVisualBrief: "Persona cerrando con cordón una bolsa de residuos sin contacto directo junto a un cajón limpio."
  },

  // =========================================================================
  // 7. adaptacion-y-comportamiento (15 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "adaptar-gatos-activos-bengali-y-abisinio-al-robot",
    primaryKeyword: "arenero inteligente para gato bengali o abisinio",
    searchIntentSummary: "Manejar la alta curiosidad y energía de razas activas que interrumpen cada giro",
    title: "Gatos Bengalí, Abisinio y Orientales en Areneros Inteligentes: Cómo Evitar Juegos en el Giro",
    linksToExistingSlugs: pickLinks("por-que-mi-gato-se-queda-mirando-girar-el-arenero-inteligente", "mi-gato-saca-la-arena-con-las-patas-por-juego", "razas-de-gatos-grandes-tabla-de-medidas-de-tambor-necesarias"),
    amazonProductFocus: "Areneros con cubierta alta o bloqueo de giro por juego y juguetes interactivos",
    uniqueVisualBrief: "Gato Bengalí de manchas atigradas observando curioso desde un rascador cercano hacia un arenero automático."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "gatos-sin-pelo-sphynx-en-areneros-inteligentes",
    primaryKeyword: "arenero inteligente para gato sphynx sin pelo",
    searchIntentSummary: "Cuidados de piel sensible (sin polvo ni bordes ásperos) y manchas de grasa en plástico",
    title: "Gatos Sphynx (Sin Pelo) y Areneros Automáticos: Piel sensible, limpieza y arena ideal",
    linksToExistingSlugs: pickLinks("arenas-hipoalergenicas-para-gatos-con-asma-en-arenero-automatico", "alergias-y-dermatitis-en-las-almohadillas-del-gato-por-la-arena", "como-desmontar-y-lavar-el-tambor-sin-mojar-la-base"),
    amazonProductFocus: "Arena vegetal de tofu suave sin polvo y limpiador suave neutro",
    uniqueVisualBrief: "Gato Sphynx elegante sentado sobre una manta térmica suave junto a un arenero blanco limpio."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "llegada-de-un-segundo-gato-nuevo-protocolo-arenero",
    primaryKeyword: "presentar nuevo gato con arenero inteligente",
    searchIntentSummary: "Cómo gestionar la cuarentena inicial del gato nuevo y evitar conflictos territoriales en el robot",
    title: "Llega un Segundo Gato a Casa: Cómo Compartir el Arenero Inteligente Sin Territorialidad",
    linksToExistingSlugs: pickLinks("como-enseñar-a-varios-gatos-a-compartir-el-mismo-arenero-inteligente", "como-evitar-que-un-gato-bloquee-a-otro-en-el-arenero-multicat", "cuantos-areneros-inteligentes-necesito-para-2-3-o-4-gatos"),
    amazonProductFocus: "Difusor Feliway Friends y arenero adicional o modelo abierto Neakasa M1",
    uniqueVisualBrief: "Dos gatos de distinto color olfateándose tranquilos en el umbral de puertas abiertas cerca de su estación sanitaria."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "gato-rasca-o-muerde-la-lona-interior-del-tambor",
    primaryKeyword: "gato rasca lona interior arenero petkit",
    searchIntentSummary: "Por qué algunos gatos muerden o arañan la lona flexible al tapar y cómo protegerla",
    title: "Mi Gato Rasca con Fuerza o Muerde la Lona del Tambor: Causas y Soluciones",
    linksToExistingSlugs: pickLinks("escarbar-en-las-paredes-de-plastico-del-arenero-sin-tapar", "tecnologia-shieldbase-y-lonas-hidrofobicas-en-tambores-rotatorios", "como-cambiar-la-lona-o-alfombrilla-interior-del-tambor"),
    amazonProductFocus: "Lona de repuesto reforzada y arena de grano fino más profunda",
    uniqueVisualBrief: "Primer plano de las patas de un gato cubriendo suavemente arena profunda dentro de un cilindro limpio."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "zoomies-despues-de-usar-el-arenero-inteligente",
    primaryKeyword: "gato corre como loco tras usar arenero",
    searchIntentSummary: "Explicar los 'poophoria zoomies' y cómo evitar que tiren arena fuera al salir corriendo",
    title: "Por Qué tu Gato Sale Corriendo Como Loco ('Zoomies') del Arenero Inteligente",
    linksToExistingSlugs: pickLinks("como-evitar-que-la-arena-salga-disparada-al-saltar-el-gato", "mejores-alfombrillas-y-rampas-antidesperdicio-arena", "como-acostumbrar-gato-miedoso-arenero-inteligente"),
    amazonProductFocus: "Alfombrilla panal XXL de 90×60 cm antideslizante",
    uniqueVisualBrief: "Gato juguetón saltando ágilmente desde un arenero inteligente sobre una alfombrilla atrapa-arena larga."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "gatos-ancianos-con-demencia-felina-y-arenero",
    primaryKeyword: "disfuncion cognitiva felina y transicion a caja robot",
    searchIntentSummary: "Adaptaciones para síndrome de disfunción cognitiva felina: luz, ubicación fija y entrada baja",
    title: "Gatos Ancianos con Disfunción Cognitiva (Demencia) y Areneros Inteligentes: Guía de Ayuda",
    linksToExistingSlugs: pickLinks("adaptacion-gatos-senior-mayores-con-artrosis-al-arenero-automatico", "iluminacion-nocturna-para-que-tu-gato-encuentre-el-arenero", "mejores-areneros-entrada-baja-gatos-mayores-senior"),
    amazonProductFocus: "MeoWant MW-SC01 (entrada 13.5 cm), rampa suave y luz nocturna LED",
    uniqueVisualBrief: "Gato senior tranquilo acercándose a un arenero de entrada muy baja iluminado suavemente por la noche."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "transicion-cachorro-de-4-a-6-meses-a-modo-automatico",
    primaryKeyword: "cuando pasar cachorro a arenero automatico",
    searchIntentSummary: "Calendario seguro según peso real en báscula (de 1.5 kg en adelante) para activar el giro",
    title: "Transición del Cachorro de 4 a 6 Meses: Cuándo Activar el Modo Automático sin Riesgos",
    linksToExistingSlugs: pickLinks("peso-minimo-gatitos-arenero-automatico-modo-manual", "como-activar-el-modo-proteccion-de-gatitos-en-la-app", "checklist-de-los-primeros-14-dias-con-tu-arenero-inteligente"),
    amazonProductFocus: "Areneros con Kitten Mode en App y báscula de precisión",
    uniqueVisualBrief: "Gatito de 5 meses curioso sentado junto a un arenero moderno mientras el dueño consulta su peso en el móvil."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "miedo-al-sonido-del-motor-vs-caida-de-arena",
    primaryKeyword: "gato tiene miedo al ruido del arenero automatico",
    searchIntentSummary: "Desensibilización progresiva al ruido de arena cayendo por el tamiz (el sonido que más asusta)",
    title: "Miedo al Sonido del Motor vs Caída de Arena: Cómo Desensibilizar a tu Gato",
    linksToExistingSlugs: pickLinks("que-hacer-si-el-arenero-giro-y-asusto-a-mi-gato", "nivel-de-ruido-real-en-decibelios-se-puede-dormir-con-el-arenero", "uso-de-premios-y-refuerzo-positivo-en-el-arenero-inteligente"),
    amazonProductFocus: "Areneros ultra silenciosos (<35 dB) como Litter-Robot 4 y Petkit Pura Max 2",
    uniqueVisualBrief: "Persona ofreciendo un premio líquido cremoso a un gato tranquilo cerca de un arenero en marcha."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "por-que-el-gato-hace-pis-en-la-alfombrilla-del-arenero",
    primaryKeyword: "gato orina en la alfombrilla del arenero",
    searchIntentSummary: "Solucionar el hábito de orinar en la alfombrilla EVA (textura de goma o aversión al olor anterior)",
    title: "Por Qué tu Gato Orina Encima de la Alfombrilla del Arenero y Cómo Corregirlo",
    linksToExistingSlugs: pickLinks("como-limpiar-la-alfombrilla-panal-de-doble-capa-paso-a-paso", "diferencia-entre-marcaje-con-orina-y-eliminacion-inadecuada", "mi-gato-entra-al-arenero-con-la-cabeza-hacia-adentro-y-orina-fuera"),
    amazonProductFocus: "Limpiador enzimático para goma EVA y alfombrilla de tejido plano alternativo",
    uniqueVisualBrief: "Alfombrilla atrapa-arena limpia junto a un arenero abierto sin techo y difusor calmante."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "gatos-de-dos-hogares-o-custodia-compartida-arenero",
    primaryKeyword: "gato cambia de casa y usa arenero inteligente",
    searchIntentSummary: "Consejos para gatos que viajan regularmente entre dos casas con distinto tipo de arenero",
    title: "Gatos que Alternan Entre Dos Viviendas: Cómo Mantener el Hábito en el Arenero Inteligente",
    linksToExistingSlugs: pickLinks("como-afecta-una-mudanza-al-uso-del-arenero-inteligente", "como-transportar-el-arenero-inteligente-en-el-maletero-del-coche", "guia-de-transicion-para-cambiar-de-marca-de-arena-en-arenero-inteligente"),
    amazonProductFocus: "Misma marca de arena aglomerante y feromonas portátiles en spray",
    uniqueVisualBrief: "Gato relajado saliendo de un transportín suave frente a un arenero idéntico al de su casa habitual."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "por-que-mi-gato-entierra-comida-o-juguetes-en-el-arenero",
    primaryKeyword: "gato mete juguetes en el arenero automatico",
    searchIntentSummary: "Instinto de ocultación de presas y cómo evitar que un ratón de peluche atasque el tamiz",
    title: "Por Qué tu Gato Mete Juguetes en el Arenero Inteligente (y Riesgo para el Tamiz)",
    linksToExistingSlugs: pickLinks("mi-gato-duerme-o-juega-dentro-del-arenero-inteligente", "tambor-del-arenero-detenido-a-mitad-de-giro-que-hacer", "como-elegir-tamiz-rejilla-fina-o-gruesa-en-arenero-inteligente"),
    amazonProductFocus: "Juguetes grandes que no caben por la rejilla y cajas organizadoras",
    uniqueVisualBrief: "Gato jugando con una pelota ligera a distancia segura de un arenero inteligente cerrado."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "adaptar-gato-con-cola-larga-o-amputada-al-tambor",
    primaryKeyword: "seguridad cola larga en arenero automatico",
    searchIntentSummary: "Verificar que el ángulo de apertura nunca pellizque la cola si el gato queda fuera mirando",
    title: "Gatos de Cola Muy Larga en Areneros Automáticos: Seguridad de Bordes y Sensores",
    linksToExistingSlugs: pickLinks("son-seguros-areneros-inteligentes-sensores-antiatrapamiento", "gatos-de-tres-patas-o-con-movilidad-reducida-en-areneros-automaticos", "neakasa-m1-arenero-abierto"),
    amazonProductFocus: "Neakasa M1 Open-Top y Petkit Pura Max 2 con parada en 0.1 s",
    uniqueVisualBrief: "Gato de cola larga esponjosa saliendo tranquilo de un arenero amplio sin puertas abatibles."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "cuando-no-poner-tapa-ni-cortina-frontal-al-arenero",
    primaryKeyword: "quitar puerta cortina arenero inteligente",
    searchIntentSummary: "Por qué los etólogos recomiendan retirar siempre las puertas batientes en gatos inseguros",
    title: "Por Qué Retirar la Cortina o Puerta Frontal Mejora la Aceptación del Arenero",
    linksToExistingSlugs: pickLinks("arenero-inteligente-cerrado-vs-abierto", "como-evitar-que-un-gato-bloquee-a-otro-en-el-arenero-multicat", "arena-perfumada-vs-arena-sin-aroma-en-areneros-cerrados"),
    amazonProductFocus: "Areneros con entrada 100% abierta como Litter-Robot 4, Petkit Pura Max 2 y Neakasa M1",
    uniqueVisualBrief: "Entrada abierta despejada de un arenero cilíndrico permitiendo buena ventilación y visibilidad al gato."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "el-mito-de-poner-comida-cerca-del-arenero-para-atraerlo",
    primaryKeyword: "poner comida cerca del arenero para acostumbrar",
    searchIntentSummary: "Desmentir el error frecuente de acercar premios/pienso dentro del arenero (genera rechazo)",
    title: "Error Común: Por Qué Nunca Debes Poner el Comedero Cerca del Arenero para Atraerlo",
    linksToExistingSlugs: pickLinks("distancia-entre-el-arenero-inteligente-y-el-comedero-del-gato", "uso-de-premios-y-refuerzo-positivo-en-el-arenero-inteligente", "donde-poner-el-arenero-viejo-durante-la-transicion-al-automatico"),
    amazonProductFocus: "Comedero y fuente en zona separada del salón y arenero inteligente en su rincón",
    uniqueVisualBrief: "Salón amplio mostrando claramente el comedero en una esquina opuesta y el arenero inteligente en la otra."
  },
  {
    type: "informational",
    cluster: "adaptacion-y-comportamiento",
    isNewCluster: false,
    slug: "como-reaccionan-los-gatos-al-spray-desodorizante",
    primaryKeyword: "gato asustado por spray desodorizante arenero",
    searchIntentSummary: "Configurar el retardo del pulverizador automático (tipo Pura X) para que no suene con el gato cerca",
    title: "Si tu Gato Se Asusta con el Nebulizador Automático: Cómo Retrasarlo o Usar Bloque Sólido",
    linksToExistingSlugs: pickLinks("petkit-pura-x-autolimpiable", "desodorizador-petkit-n50-vs-purificador-smart-spray", "que-es-el-liquido-purificador-de-petkit-y-es-seguro-para-gatos"),
    amazonProductFocus: "Bloques sólidos silenciosos Petkit N50 como alternativa sin ruido al spray",
    uniqueVisualBrief: "Gato tranquilo sentado fuera de un arenero que utiliza desodorización pasiva silenciosa en el cajón."
  },

  // =========================================================================
  // 8. salud-e-higiene-felina (20 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "cristales-estruvita-vs-oxalato-calcio-en-orina-gato",
    primaryKeyword: "cristales estruvita vs oxalato en gatos arenero",
    searchIntentSummary: "Cómo ayudan los registros de frecuencia del arenero y la hidratación a vigilar urolitiasis",
    title: "Cristales de Estruvita vs Oxalato de Calcio en Gatos: Qué Vigilar en la App del Arenero",
    linksToExistingSlugs: pickLinks("como-detectar-cistitis-felina-con-arenero-inteligente", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "arena-con-indicador-de-ph-cambio-de-color-en-areneros-automaticos"),
    amazonProductFocus: "Fuente de agua acero inoxidable 304 + arena con monitoreo y arenero inteligente",
    uniqueVisualBrief: "Gato bebiendo abundante agua en una fuente filtrada mientras el gráfico de la App muestra visitas normales."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "hipertiroidismo-felino-peso-y-deposiciones-en-app",
    primaryKeyword: "hipertiroidismo en gatos sintomas en arenero",
    searchIntentSummary: "Detectar la combinación típica de bajada de peso con aumento de heces y orina en mayores de 10 años",
    title: "Hipertiroidismo Felino: La Doble Señal en la App (Baja de Peso + Más Visitas)",
    linksToExistingSlugs: pickLinks("control-de-peso-felino-como-detectar-perdida-de-peso-silenciosa", "como-exportar-o-ensenar-los-graficos-de-la-app-a-tu-veterinario", "cuantas-veces-al-dia-orina-y-defeca-un-gato-sano-tabla"),
    amazonProductFocus: "Arenero inteligente con báscula de precisión ±10 g (Litter-Robot 4 / Petkit)",
    uniqueVisualBrief: "Gato senior delgado sobre la báscula de un arenero inteligente con pantalla mostrando curva descendente de peso."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "artritis-felina-y-reduccion-de-visitas-nocturnas",
    primaryKeyword: "artritis gato evita entrar al arenero",
    searchIntentSummary: "Cómo detectar dolor articular cuando el gato reduce sus visitas o ensucia justo delante del escalón",
    title: "Artritis en Gatos y Patrón en el Arenero: Señales de Dolor al Subir el Escalón",
    linksToExistingSlugs: pickLinks("adaptacion-gatos-senior-mayores-con-artrosis-al-arenero-automatico", "mejores-areneros-entrada-baja-gatos-mayores-senior", "mejores-alfombrillas-y-rampas-antidesperdicio-arena"),
    amazonProductFocus: "MeoWant MW-SC01 entrada 13.5 cm y rampa antideslizante suave",
    uniqueVisualBrief: "Gato mayor caminando despacio por una rampa acolchada inclinada hacia un arenero de entrada muy baja."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "efecto-de-antibioticos-y-probioticos-en-el-arenero",
    primaryKeyword: "cambios en arenero tras antibioticos gato",
    searchIntentSummary: "Vigilar la consistencia fecal y duración de visitas durante tratamientos antibióticos",
    title: "Antibióticos y Probióticos en Gatos: Cómo Vigilar la Recuperación en la App del Arenero",
    linksToExistingSlugs: pickLinks("reconocimiento-visual-de-heces-por-camara-ia-escala-fecal", "olor-a-heces-blandas-o-diarrea-en-arenero-automatico-que-hacer", "gatos-con-enfermedad-inflamatoria-intestinal-ibd-y-registro-en-app"),
    amazonProductFocus: "Arenero con cámara IA Purobot Ultra y probióticos veterinarios",
    uniqueVisualBrief: "Imagen limpia y serena de un gato descansando junto a su estación sanitaria inteligente tras visita al veterinario."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "cuanta-agua-debe-beber-un-gato-ml-por-kilo",
    primaryKeyword: "cuanta agua debe beber un gato al dia ml",
    searchIntentSummary: "Fórmula veterinaria (45–60 ml/kg/día) y relación directa con el tamaño de los grumos de orina",
    title: "Cuánta Agua Debe Beber tu Gato (ml/kg) y Cómo Comprobarlo en los Grumos del Arenero",
    linksToExistingSlugs: pickLinks("importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "como-afecta-el-cambio-de-pienso-seco-a-comida-humeda-en-el-arenero", "por-que-la-hidratacion-en-invierno-baja-y-como-vigilarla-en-la-app"),
    amazonProductFocus: "Fuente de agua inteligente con medición de consumo en App",
    uniqueVisualBrief: "Gato bebiendo en una fuente de agua inteligente de acero inoxidable junto a un vaso medidor conceptual."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "megacolon-en-gatos-y-seguimiento-del-estrenimiento",
    primaryKeyword: "megacolon en gatos seguimiento en arenero",
    searchIntentSummary: "Monitorizar intervalos sin defecación (>48h) y tiempo dentro de la bandeja",
    title: "Megacolon y Estreñimiento Crónico en Gatos: Alertas de Intervalos Largos en la App",
    linksToExistingSlugs: pickLinks("como-saber-si-tu-gato-tiene-estrenimiento-con-el-arenero-inteligente", "que-significa-que-un-gato-pase-mas-de-3-minutos-dentro-del-arenero", "como-exportar-o-ensenar-los-graficos-de-la-app-a-tu-veterinario"),
    amazonProductFocus: "Petkit Purobot Ultra con cámara IA y fuente de agua silenciosa",
    uniqueVisualBrief: "Pantalla de aplicación mostrando calendario semanal de deposiciones junto a un gato doméstico sano."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "sindrome-de-pandora-estres-y-cistitis-en-gatos",
    primaryKeyword: "sindrome de pandora gatos arenero",
    searchIntentSummary: "Relación entre estrés ambiental, limpieza constante del arenero y brotes de cistitis idiopática",
    title: "Síndrome de Pandora en Gatos: Por Qué la Higiene Impecable del Arenero Reduce Brotes",
    linksToExistingSlugs: pickLinks("impacto-del-estres-felino-en-las-visitas-al-arenero", "como-detectar-cistitis-felina-con-arenero-inteligente", "feromonas-feliway-y-catnip-para-aceptar-el-arenero-automatico"),
    amazonProductFocus: "Difusor de feromonas Feliway Optimum y arenero silencioso sin olores",
    uniqueVisualBrief: "Gato relajado estirándose al sol en un salón calmado con difusor de feromonas y arenero limpio al fondo."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "monitoreo-postoperatorio-del-gato-en-el-arenero",
    primaryKeyword: "visitas arenero gato recien operado",
    searchIntentSummary: "Qué vigilar tras anestesia o cirugía (primera micción en 12-24h, uso sin collar que choque)",
    title: "Postoperatorio Felino y Arenero Inteligente: Qué Vigilar las Primeras 48 Horas",
    linksToExistingSlugs: pickLinks("gatas-esterilizadas-o-recien-operadas-pueden-usar-arenero-automatico", "neakasa-m1-arenero-abierto", "cuantas-veces-al-dia-orina-y-defeca-un-gato-sano-tabla"),
    amazonProductFocus: "Arenero abierto Neakasa M1 y arena de papel suave libre de polvo",
    uniqueVisualBrief: "Gato tranquilo en recuperación postoperatoria acercándose sin obstáculos a un arenero abierto de entrada baja."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "relacion-perdida-apetito-y-descenso-de-visitas-arenero",
    primaryKeyword: "gato come menos y va menos al arenero",
    searchIntentSummary: "Cruzar la falta de apetito en el comedero WiFi con la caída de deposiciones en el arenero",
    title: "Cuando tu Gato Come Menos y Reduce Visitas al Arenero: Señal de Alerta Combinada",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "guia-de-signos-de-emergencia-urinaria-felina-cuando-ir-a-urgencias", "control-de-peso-felino-como-detectar-perdida-de-peso-silenciosa"),
    amazonProductFocus: "Ecosistema Smart Pet conectado (comedero + arenero + fuente)",
    uniqueVisualBrief: "Estación Smart Pet completa en el hogar con gráfico unificado de comida, agua y arenero."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "seguimiento-enfermedad-renal-cronica-estadios-iris",
    primaryKeyword: "gato insuficiencia renal seguimiento arenero",
    searchIntentSummary: "Cómo ayudar al veterinario monitorizando poliuria y estabilidad del peso en estadios IRIS 1-4",
    title: "Gatos con Enfermedad Renal Crónica (ERC): Cómo Usar el Arenero Inteligente como Aliado",
    linksToExistingSlugs: pickLinks("insuficiencia-renal-cronica-y-aumento-del-volumen-de-orina-poliuria", "como-exportar-o-ensenar-los-graficos-de-la-app-a-tu-veterinario", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua"),
    amazonProductFocus: "Arenero con registro de peso en gramos + fuente de acero inoxidable",
    uniqueVisualBrief: "Gato maduro sereno junto a su fuente de agua corriente y su arenero inteligente en sala luminosa."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "diarrea-por-cambio-de-pienso-registro-en-app",
    primaryKeyword: "diarrea por cambio de comida gato arenero",
    searchIntentSummary: "Cómo ajustar el tiempo de aglomeración durante una transición alimentaria si hay heces blandas",
    title: "Cambio de Pienso y Heces Blandas: Cómo Ajustar tu Arenero Inteligente Durante la Transición",
    linksToExistingSlugs: pickLinks("olor-a-heces-blandas-o-diarrea-en-arenero-automatico-que-hacer", "tiempo-de-espera-aglomeracion-3-5-7-o-15-minutos", "como-afecta-el-cambio-de-pienso-seco-a-comida-humeda-en-el-arenero"),
    amazonProductFocus: "Bentonita de secado rápido y temporizador de 15 min en App",
    uniqueVisualBrief: "Cuenco de comida y arenero inteligente en zonas separadas mientras el propietario ajusta el temporizador en el móvil."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "olor-muy-fuerte-en-la-orina-del-gato-causas",
    primaryKeyword: "orina de gato huele muy fuerte causas",
    searchIntentSummary: "Diferenciar orina concentrada por poca agua, gato sin esterilizar o infección bacteriana",
    title: "Por Qué la Orina de tu Gato Huele de Repente Más Fuerte en el Arenero (5 Causas)",
    linksToExistingSlugs: pickLinks("como-eliminar-olor-amoniaco-arenero-inteligente", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "como-detectar-cistitis-felina-con-arenero-inteligente"),
    amazonProductFocus: "Fuente de agua filtrada + bloques desodorizantes N50",
    uniqueVisualBrief: "Primer plano de un gato saludable bebiendo agua fresca cerca de una ventana luminosa."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "color-de-la-orina-y-heces-que-indica-en-arena-clara",
    primaryKeyword: "color orina y heces gato en arena blanca",
    searchIntentSummary: "Ventaja diagnóstica visual de usar arenas claras (tofu blanco o sílice) para detectar anomalías",
    title: "Por Qué Usar Arena Clara (Tofu Blanco) Facilita Detectar Cambios de Color en Orina y Heces",
    linksToExistingSlugs: pickLinks("sangre-en-la-orina-del-gato-hematuria-como-detectarla-en-el-arenero", "como-usar-arena-de-tofu-en-petkit-y-catlink", "reconocimiento-visual-de-heces-por-camara-ia-escala-fecal"),
    amazonProductFocus: "Arena vegetal de tofu blanco natural de alto contraste",
    uniqueVisualBrief: "Arena de tofu color blanco crema limpio dentro de un tambor iluminado con LED interior."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "bolas-de-pelo-y-estrenimiento-en-primavera-otono",
    primaryKeyword: "bolas de pelo afectan visitas al arenero",
    searchIntentSummary: "Cómo la época de muda ralentiza el tránsito intestinal y se refleja en las visitas al robot",
    title: "Época de Muda y Bolas de Pelo: Por Qué Cambian las Visitas al Arenero en Primavera y Otoño",
    linksToExistingSlugs: pickLinks("como-saber-si-tu-gato-tiene-estrenimiento-con-el-arenero-inteligente", "higiene-en-gatos-de-pelo-largo-como-evitar-que-se-manche-al-salir", "cuantas-veces-al-dia-orina-y-defeca-un-gato-sano-tabla"),
    amazonProductFocus: "Cepillo deslanador suave, malta sin azúcar y fuente de hidratación",
    uniqueVisualBrief: "Gato de pelo semilargo siendo cepillado suavemente junto a un arenero inteligente limpio."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "gatos-diabeticos-cuidado-de-patas-y-cajon-grande",
    primaryKeyword: "arenero inteligente para gato diabetico",
    searchIntentSummary: "Recomendaciones específicas por alto volumen de orina (poliuria): cajón ≥10L y arena rápida",
    title: "Gatos Diabéticos: Cómo Configurar el Arenero Inteligente ante el Alto Volumen de Orina",
    linksToExistingSlugs: pickLinks("diabetes-felina-y-frecuencia-de-uso-del-arenero-inteligente", "catlink-scooper-pro-ultra", "por-que-arena-aglomerante-se-pega-al-tambor"),
    amazonProductFocus: "Catlink Scooper Pro Ultra (cajón 13 L) y bentonita de secado rápido",
    uniqueVisualBrief: "Arenero de gran cajón inferior en salón soleado con gato adulto descansando tranquilo."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "incontinencia-o-goteo-urinario-en-gatos-senior",
    primaryKeyword: "goteo urinario gato senior en arenero",
    searchIntentSummary: "Manejo higiénico con rampas impermeables y limpieza frecuente en gatos muy mayores",
    title: "Goteo Urinario en Gatos Muy Mayores: Higiene del Entorno y Accesibilidad del Arenero",
    linksToExistingSlugs: pickLinks("adaptacion-gatos-senior-mayores-con-artrosis-al-arenero-automatico", "como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero", "mejores-alfombrillas-y-rampas-antidesperdicio-arena"),
    amazonProductFocus: "Alfombrilla impermeable EVA XXL y limpiador enzimático suave",
    uniqueVisualBrief: "Gato senior descansando sobre una alfombrilla limpia e impermeable junto a un arenero de acceso muy bajo."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "diferencia-entre-poliuria-y-polaquiuria-en-la-app",
    primaryKeyword: "poliuria vs polaquiuria gato en app arenero",
    searchIntentSummary: "Explicar con claridad la diferencia clínica entre orinar mucha cantidad vs ir muchas veces pocas gotas",
    title: "Poliuria vs Polaquiuria en la App del Arenero: Dos Síntomas Muy Distintos",
    linksToExistingSlugs: pickLinks("insuficiencia-renal-cronica-y-aumento-del-volumen-de-orina-poliuria", "obstruccion-uretral-en-gatos-macho-la-alerta-vital-de-la-app", "como-detectar-cistitis-felina-con-arenero-inteligente"),
    amazonProductFocus: "Arenero con cámara IA y telemetría de duración de visita",
    uniqueVisualBrief: "Infografía fotográfica limpia de smartphone con dos patrones gráficos distintos junto a un gato atento."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "uso-de-perlas-hidrofobicas-kit4cat-en-arenero-robot",
    primaryKeyword: "perlas kit4cat en arenero automatico",
    searchIntentSummary: "Cómo preparar el tambor en Modo Manual para tomar una muestra de orina sin contaminar",
    title: "Cómo Usar Perlas Hidrofóbicas (Kit4Cat) Dentro de un Arenero Inteligente para Análisis",
    linksToExistingSlugs: pickLinks("como-recoger-una-muestra-de-orina-de-tu-gato-si-usas-arenero-automatico", "como-activar-el-modo-proteccion-de-gatitos-en-la-app", "como-desmontar-y-lavar-el-tambor-sin-mojar-la-base"),
    amazonProductFocus: "Kit de recogida de muestra de orina no absorbente para gatos en Amazon",
    uniqueVisualBrief: "Bandeja limpia con perlas transparentes no absorbentes y pipeta estéril de muestra veterinaria."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "como-vigilar-el-peso-de-gatos-castrados-en-el-arenero",
    primaryKeyword: "controlar aumento de peso gato castrado arenero",
    searchIntentSummary: "Prevención del sobrepeso post-esterilización usando la báscula automática diaria",
    title: "Gatos Recién Esterilizados: Cómo Vigilar el Aumento de Peso Diario en el Arenero",
    linksToExistingSlugs: pickLinks("gatos-con-sobrepeso-y-obesidad-seguimiento-de-dieta-en-la-app", "gatas-esterilizadas-o-recien-operadas-pueden-usar-arenero-automatico", "como-calibrar-bascula-sensor-peso-arenero"),
    amazonProductFocus: "Arenero con báscula precisa y comedero automático dosificador por gramos",
    uniqueVisualBrief: "Gato joven sano saliendo de un arenero inteligente sobre suelo claro con comedero inteligente al fondo."
  },
  {
    type: "informational",
    cluster: "salud-e-higiene-felina",
    isNewCluster: false,
    slug: "calidad-del-aire-en-casa-y-asma-en-personas-y-gatos",
    primaryKeyword: "arenero inteligente reduce alergenos y polvo",
    searchIntentSummary: "Beneficios respiratorios combinados de eliminar el paleo diario y usar arena 99.9% sin polvo",
    title: "Menos Polvo y Alérgenos Fel d 1: Impacto del Arenero Inteligente en Hogares con Asma",
    linksToExistingSlugs: pickLinks("beneficios-higienicos-del-arenero-inteligente-para-personas-alergicas", "impacto-del-polvo-de-silice-cristalina-en-los-pulmones-del-gato", "purificador-de-aire-hepa-junto-al-arenero-inteligente-funciona"),
    amazonProductFocus: "Arenero cerrado sellado + purificador HEPA H13 + arena sin polvo",
    uniqueVisualBrief: "Salón aireado y luminoso con ventana abierta, purificador HEPA y arenero inteligente junto a un sofá blanco."
  },

  // =========================================================================
  // 9. ecosistema-smart-pet (NEW CLUSTER — 25: 10 transactional + 15 informational)
  // =========================================================================
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-fuentes-agua-inteligentes-gatos-amazon",
    primaryKeyword: "mejores fuentes de agua inteligentes para gatos",
    searchIntentSummary: "Ranking transaccional de fuentes inalámbricas y de acero inoxidable para hidratación felina",
    title: "Las 6 Mejores Fuentes de Agua Inteligentes para Gatos (Acero Inox y Bomba Inalámbrica)",
    linksToExistingSlugs: pickLinks("importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua"),
    amazonProductFocus: "PETKIT Eversweet Max / Solo 2 y fuentes de acero inoxidable 304 inalámbricas",
    uniqueVisualBrief: "Fuente de agua moderna de acero inoxidable con flujo laminar suave y un gato bebiendo en cocina luminosa."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-comederos-automaticos-wifi-gatos-amazon",
    primaryKeyword: "mejores comederos automaticos wifi para gatos",
    searchIntentSummary: "Guía de compra de comederos programables compatibles con ecosistemas Petkit y Catlink",
    title: "Los 6 Mejores Comederos Automáticos WiFi para Gatos (Control por App y Anti-Atascos)",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app"),
    amazonProductFocus: "PETKIT YumShare / Fresh Element Solo y comederos WiFi con bol de acero",
    uniqueVisualBrief: "Comedero automático blanco minimalista con cuenco de acero inoxidable sirviendo ración medida a un gato."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-comederos-con-microchip-para-varios-gatos",
    primaryKeyword: "mejores comederos con microchip para gatos",
    searchIntentSummary: "Soluciones transaccionales para dietas médicas distintas en hogares multi-gato",
    title: "Los 4 Mejores Comederos con Lector de Microchip para Casas con Varios Gatos",
    linksToExistingSlugs: pickLinks("collares-rfid-y-microchip-para-identificar-gatos-en-areneros-y-comederos", "gatos-con-enfermedad-inflamatoria-intestinal-ibd-y-registro-en-app", "mejores-areneros-inteligentes-para-varios-gatos"),
    amazonProductFocus: "SureFeed Microchip Pet Feeder y comederos selectivos RFID en Amazon",
    uniqueVisualBrief: "Dos comederos inteligentes con tapa selectiva funcionando en una cocina con dos gatos de diferentes tamaños."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-camaras-vigilancia-gatos-360-wifi",
    primaryKeyword: "mejores camaras para vigilar gatos en casa",
    searchIntentSummary: "Cámaras WiFi 2K con visión nocturna para supervisar el arenero y al gato en vacaciones",
    title: "Las 5 Mejores Cámaras WiFi 360° para Vigilar a tu Gato y el Arenero Desde el Móvil",
    linksToExistingSlugs: pickLinks("vision-nocturna-infrarroja-ir-940nm-en-camaras-de-areneros", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana", "mejores-areneros-inteligentes-con-camara-y-app-wifi"),
    amazonProductFocus: "Cámaras de interior WiFi 360° con seguimiento de mascotas (Tapo / Eufy / Furbo)",
    uniqueVisualBrief: "Cámara compacta blanca de interior sobre una estantería enfocando hacia el salón donde juega un gato."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "petkit-eversweet-max-fuente-resena",
    primaryKeyword: "Petkit Eversweet Max fuente opiniones",
    searchIntentSummary: "Reseña de la fuente inalámbrica de batería de 3 L que se sincroniza con la App PETKIT",
    title: "PETKIT Eversweet Max (Inalámbrica 3L): Reseña, autonomía de batería y App",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "petkit-pura-max-2"),
    amazonProductFocus: "PETKIT Eversweet Max Wireless Cat Water Fountain 3L",
    uniqueVisualBrief: "Fuente de agua inalámbrica cilíndrica blanca con bandeja de acero inoxidable y gato bebiendo sin cables alrededor."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "petkit-yumshare-dual-hopper-comedero-resena",
    primaryKeyword: "Petkit YumShare Dual Hopper opiniones",
    searchIntentSummary: "Reseña del comedero doble tolva con cámara IA para combinar con Pura Max 2 / Purobot",
    title: "PETKIT YumShare Dual Hopper con Cámara IA: Análisis del comedero de doble tolva",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "petkit-purobot-ultra-camara-ia", "control-de-peso-felino-como-detectar-perdida-de-peso-silenciosa"),
    amazonProductFocus: "PETKIT YumShare Dual-Hopper Automatic Cat Feeder with Camera",
    uniqueVisualBrief: "Comedero inteligente de doble compartimento con cámara frontal sobre soporte elevado junto a un gato atento."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-enchufes-inteligentes-con-medidor-para-mascotas",
    primaryKeyword: "enchufes medidores de consumo electrico para mascotas",
    searchIntentSummary: "Guía de compra de enchufes WiFi fiables para reinicio remoto y control de consumo eléctrico",
    title: "Los 5 Mejores Enchufes Inteligentes WiFi para Reiniciar tu Arenero a Distancia",
    linksToExistingSlugs: pickLinks("como-usar-un-enchufe-inteligente-wifi-como-respaldo-del-arenero", "cuanto-consume-de-luz-un-arenero-inteligente-al-mes-kwh", "por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz"),
    amazonProductFocus: "TP-Link Tapo P110 / P115 Enchufe Inteligente WiFi con monitor de energía",
    uniqueVisualBrief: "Enchufe inteligente compacto en toma de pared blanca con luz verde junto al adaptador de un arenero."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-gateras-inteligentes-puerta-microchip",
    primaryKeyword: "mejores gateras con microchip para puertas",
    searchIntentSummary: "Puertas selectivas con lector de microchip para restringir acceso a la habitación del arenero",
    title: "Las 4 Mejores Gateras con Microchip para Dejar Entrar Solo a tu Gato al Arenero",
    linksToExistingSlugs: pickLinks("como-evitar-que-el-perro-coma-del-arenero-del-gato", "collares-rfid-y-microchip-para-identificar-gatos-en-areneros-y-comederos", "ventilacion-en-armarios-y-lavaderos-cerrados-con-arenero-automatico"),
    amazonProductFocus: "SureFlap Gatera con Microchip para puertas y paredes",
    uniqueVisualBrief: "Gato cruzando una puerta interior blanca a través de una gatera electrónica moderna con lector superior."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-comederos-refrigerados-comida-humeda",
    primaryKeyword: "mejores comederos automaticos comida humeda gatos",
    searchIntentSummary: "Comederos con refrigeración Peltier o bolsas frías para fomentar hidratación urinaria",
    title: "Los 4 Mejores Comederos Refrigerados para Comida Húmeda (Salud Urinaria Felina)",
    linksToExistingSlugs: pickLinks("como-afecta-el-cambio-de-pienso-seco-a-comida-humeda-en-el-arenero", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua"),
    amazonProductFocus: "Comederos automáticos refrigerados para comida húmeda en Amazon",
    uniqueVisualBrief: "Comedero giratorio refrigerado blanco sirviendo comida húmeda fresca a un gato en cocina luminosa."
  },
  {
    type: "transactional",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "mejores-mini-sai-ups-para-arenero-y-router",
    primaryKeyword: "mejor mini ups sai para arenero inteligente",
    searchIntentSummary: "Guía de compra de mini SAI 12V y estaciones portátiles para evitar cortes de energía",
    title: "Los 4 Mejores Mini SAI / UPS para Proteger tu Arenero Inteligente y Router ante Apagones",
    linksToExistingSlugs: pickLinks("baterias-de-respaldo-y-powerstations-para-areneros-inteligentes", "que-pasa-si-se-corta-la-luz-con-el-arenero-inteligente", "seguridad-electrica-en-casa-con-mascotas-enchufes-y-regletas"),
    amazonProductFocus: "Mini UPS 12V DC y regletas SAI compactas en Amazon",
    uniqueVisualBrief: "Mini batería SAI compacta negra conectada limpiamente entre la pared y un arenero inteligente."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "como-sincronizar-app-petkit-arenero-fuente-comedero",
    primaryKeyword: "sincronizar app Petkit dispositivos",
    searchIntentSummary: "Guía paso a paso para agrupar dispositivos PETKIT en una sola cuenta y tarjeta de mascota",
    title: "Cómo Vincular tu Arenero, Fuente y Comedero en la App PETKIT Bajo el Mismo Gato",
    linksToExistingSlugs: pickLinks("ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app", "petkit-pura-max-2", "como-compartir-el-arenero-inteligente-con-otro-movil-de-la-familia"),
    amazonProductFocus: "Ecosistema PETKIT (Pura Max 2 + Eversweet + YumShare)",
    uniqueVisualBrief: "Pantalla de smartphone mostrando tres iconos de dispositivos para gatos vinculados en armonía."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "como-limpiar-bomba-inalambrica-fuente-de-agua-gatos",
    primaryKeyword: "limpiar bomba inalambrica fuente gatos",
    searchIntentSummary: "Mantenimiento del rotor magnético e impeler de fuentes de agua para evitar biofilm",
    title: "Cómo Limpiar la Bomba Inalámbrica de tu Fuente de Agua para Gatos y Evitar Biofilm",
    linksToExistingSlugs: pickLinks("importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "que-es-el-acne-felino-y-como-influye-la-higiene-de-su-entorno", "como-desmontar-y-lavar-el-tambor-sin-mojar-la-base"),
    amazonProductFocus: "Cepillos finos de limpieza de bomba y filtros de repuesto para fuente",
    uniqueVisualBrief: "Mano limpiando el pequeño rotor magnético de una bomba de fuente de agua bajo el grifo."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "automatizaciones-alexa-home-assistant-con-arenero",
    primaryKeyword: "automatizaciones home assistant arenero inteligente",
    searchIntentSummary: "Ideas prácticas de domótica: encender extractor o purificador 3 minutos tras salir el gato",
    title: "Domótica Felina: 5 Automatizaciones Útiles con Home Assistant, Alexa y tu Arenero",
    linksToExistingSlugs: pickLinks("como-integrar-tu-arenero-inteligente-con-alexa-o-google-home", "purificador-de-aire-hepa-junto-al-arenero-inteligente-funciona", "sensores-de-amoníaco-y-cov-calidad-del-aire-en-areneros-inteligentes"),
    amazonProductFocus: "Enchufe inteligente WiFi y altavoz Echo compatible",
    uniqueVisualBrief: "Panel domótico elegante en tablet de pared controlando la ventilación automática de la zona del gato."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "cada-cuanto-cambiar-filtro-carbon-fuente-de-agua",
    primaryKeyword: "cada cuanto cambiar filtro fuente agua gatos",
    searchIntentSummary: "Calendario de recambio de filtros de resina y carbón según dureza del agua local",
    title: "Cada Cuánto Cambiar el Filtro de la Fuente de Agua de tu Gato según la Dureza del Agua",
    linksToExistingSlugs: pickLinks("importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua", "cada-cuanto-hacer-limpieza-profunda-del-arenero-inteligente"),
    amazonProductFocus: "Pack anual de filtros de triple capa para fuentes PETKIT / Catit",
    uniqueVisualBrief: "Filtros blancos rectangulares de carbón y resina dispuestos junto a una fuente de acero inoxidable limpia."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "donde-colocar-camara-vigilancia-respecto-al-arenero",
    primaryKeyword: "donde poner camara vigilar arenero gato",
    searchIntentSummary: "Ángulo ideal sin invadir con luz infrarroja de 850 nm los ojos sensibles del gato",
    title: "Dónde Colocar una Cámara Exterior para Vigilar el Arenero sin Molestar al Gato",
    linksToExistingSlugs: pickLinks("vision-nocturna-infrarroja-ir-940nm-en-camaras-de-areneros", "consumo-de-datos-wifi-y-privacidad-de-la-camara-del-arenero", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana"),
    amazonProductFocus: "Cámara WiFi de interior con visión nocturna discreta",
    uniqueVisualBrief: "Cámara discreta en esquina alta de estantería enfocando en ángulo amplio la entrada del arenero inteligente."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "comedero-elevado-ergonomia-y-digestion-felina",
    primaryKeyword: "altura ideal comedero elevado gatos",
    searchIntentSummary: "Por qué elevar el comedero 8-12 cm mejora la deglución y reduce vómitos en gatos senior",
    title: "Comederos Elevados Inteligentes: Cómo Reducen Vómitos y Protegen Cervicales en Gatos",
    linksToExistingSlugs: pickLinks("adaptacion-gatos-senior-mayores-con-artrosis-al-arenero-automatico", "distancia-entre-el-arenero-inteligente-y-el-comedero-del-gato", "gatos-con-enfermedad-inflamatoria-intestinal-ibd-y-registro-en-app"),
    amazonProductFocus: "Boles de cerámica elevados inclinados 15° y soportes para comedero WiFi",
    uniqueVisualBrief: "Gato comiendo cómodamente con el cuello recto en un bol de cerámica elevado sobre base de bambú."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "seguridad-de-los-datos-en-la-nube-smart-pet",
    primaryKeyword: "seguridad y privacidad dispositivos smart pet",
    searchIntentSummary: "Buenas prácticas de red (VLAN IoT o red de invitados) para dispositivos Smart Pet WiFi",
    title: "Seguridad en Casa: Cómo Aislar tu Arenero y Cámara Smart Pet en una Red WiFi de Invitados",
    linksToExistingSlugs: pickLinks("consumo-de-datos-wifi-y-privacidad-de-la-camara-del-arenero", "por-que-el-arenero-inteligente-no-se-conecta-al-wifi-2-4-ghz", "protocolos-wifi-y-bluetooth-ble-en-el-emparejamiento-del-arenero"),
    amazonProductFocus: "Routers Mesh con red IoT dedicada de 2.4 GHz",
    uniqueVisualBrief: "Esquema visual limpio de hogar conectado con smartphone gestionando red WiFi segura para mascotas."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "calibrar-porciones-en-comedero-wifi-segun-peso-arenero",
    primaryKeyword: "ajustar raciones comedero segun peso arenero",
    searchIntentSummary: "Usar el peso real diario medido por el arenero para recalcular gramos de comida en el comedero",
    title: "Cómo Ajustar los Gramos de tu Comedero WiFi Usando la Báscula del Arenero Inteligente",
    linksToExistingSlugs: pickLinks("gatos-con-sobrepeso-y-obesidad-seguimiento-de-dieta-en-la-app", "control-de-peso-felino-como-detectar-perdida-de-peso-silenciosa", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app"),
    amazonProductFocus: "Comedero dosificador de precisión por porciones de 5 g",
    uniqueVisualBrief: "Báscula de cocina y smartphone comparando ración de croquetas con el peso del gato en la App."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "evitar-hormigas-en-el-comedero-y-fuente-de-mascotas",
    primaryKeyword: "evitar hormigas en comedero automatico gatos",
    searchIntentSummary: "Truco de bandeja con foso de agua o base de silicona anti-hormigas sin insecticidas",
    title: "Cómo Evitar Hormigas en el Comedero Automático sin Usar Venenos Tóxicos para tu Gato",
    linksToExistingSlugs: pickLinks("aceites-esenciales-peligrosos-para-gatos-nunca-en-el-arenero", "como-evitar-moscas-de-la-fruta-o-mosquitos-en-el-cajon-del-arenero", "distancia-entre-el-arenero-inteligente-y-el-comedero-del-gato"),
    amazonProductFocus: "Alfombrillas de silicona con borde elevado para comedero y fuente",
    uniqueVisualBrief: "Comedero automático limpio apoyado sobre una bandeja impermeable de silicona gris en cocina impecable."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "fuente-de-agua-con-bateria-vs-enchufe-seguridad",
    primaryKeyword: "fuente agua gatos bateria vs cable usb",
    searchIntentSummary: "Ventajas de autonomía y seguridad frente a mordeduras de cables en fuentes de batería",
    title: "Fuentes de Agua con Batería Recargable vs Cable USB 5V: Autonomía y Seguridad",
    linksToExistingSlugs: pickLinks("como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde", "seguridad-electrica-en-casa-con-mascotas-enchufes-y-regletas", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua"),
    amazonProductFocus: "Fuentes de agua inalámbricas recargables por USB-C en Amazon",
    uniqueVisualBrief: "Fuente inalámbrica moderna funcionando lejos de enchufes en el centro de un salón luminoso."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "collares-gps-para-gatos-que-salen-al-jardin",
    primaryKeyword: "collar gps gato que sale al jardin",
    searchIntentSummary: "Cuándo complementar el monitoreo indoor del arenero con un localizador GPS ligero",
    title: "Gatos con Acceso a Jardín: Cómo Combinar Localizador GPS y Registro en el Arenero",
    linksToExistingSlugs: pickLinks("se-puede-poner-el-arenero-inteligente-en-balcon-cerrado-o-terraza", "collares-rfid-y-microchip-para-identificar-gatos-en-areneros-y-comederos", "parasitos-intestinales-en-gatos-de-interior-calendario-y-limpieza"),
    amazonProductFocus: "Localizadores GPS ligeros para gatos (Tractive Cat Mini)",
    uniqueVisualBrief: "Gato con collar ligero de seguridad mirando desde una terraza acristalada hacia un jardín soleado."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "desecante-en-comederos-automaticos-cada-cuanto-cambiar",
    primaryKeyword: "bolsa desecante comedero automatico gatos",
    searchIntentSummary: "Mantener seco el pienso dentro de la tolva del comedero automático cada 30 días",
    title: "Cada Cuánto Cambiar la Bolsa Desecante del Comedero WiFi para que No Se Humedezca el Pienso",
    linksToExistingSlugs: pickLinks("como-conservar-sacos-de-arena-aglomerante-sin-que-cojan-humedad", "cuanto-dura-un-recambio-desodorizante-n50-y-como-saber-si-caduco", "ecosistema-smart-pet-sincronizar-arenero-comedero-y-fuente-en-una-app"),
    amazonProductFocus: "Bolsitas desecantes de gel de sílice compatibles con comederos automáticos",
    uniqueVisualBrief: "Tapa superior abierta de un comedero automático mostrando el compartimento blanco del desecante."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "como-crear-estacion-felina-todo-en-uno-en-piso",
    primaryKeyword: "organizar rincon smart pet en piso pequeno",
    searchIntentSummary: "Distribución práctica de arenero, fuente y comedero respetando distancias higiénicas en pocos m²",
    title: "Cómo Distribuir Arenero, Fuente y Comedero Smart Pet en un Piso de 50 m²",
    linksToExistingSlugs: pickLinks("mudarse-a-un-estudio-pequeno-convivir-con-un-arenero-en-35-m2", "distancia-entre-el-arenero-inteligente-y-el-comedero-del-gato", "donde-colocar-el-arenero-inteligente-en-casa-reglas-de-oro"),
    amazonProductFocus: "Arenero compacto, fuente inalámbrica y comedero WiFi de huella reducida",
    uniqueVisualBrief: "Plano limpio de apartamento luminoso mostrando el arenero en el baño y la fuente y comedero en la cocina."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "luces-uv-en-fuentes-de-agua-y-areneros-mitos",
    primaryKeyword: "esterilizacion uvc en fuentes de gatos funciona",
    searchIntentSummary: "Evaluación objetiva de la eficacia y seguridad de la luz UV-C en bombas de agua y cajones",
    title: "Luz UV-C en Fuentes de Agua y Areneros Inteligentes: Qué Desinfecta de Verdad",
    linksToExistingSlugs: pickLinks("luz-uv-c-germicida-en-el-cajon-del-arenero-como-actua", "carbon-activado-vs-ozono-vs-spray-en-areneros", "importancia-de-combinar-arenero-inteligente-y-fuente-de-agua"),
    amazonProductFocus: "Fuentes con bomba UV-C y purificadores de aire seguros",
    uniqueVisualBrief: "Fuente de agua limpia con suave iluminación azul interior sobre encimera moderna."
  },
  {
    type: "informational",
    cluster: "ecosistema-smart-pet",
    isNewCluster: true,
    slug: "como-preparar-cuidadores-y-familia-con-app-smart-pet",
    primaryKeyword: "compartir app mascotas con cuidador vacaciones",
    searchIntentSummary: "Dar acceso temporal de invitado al cat-sitter para que reciba alertas de cajón lleno",
    title: "Cómo Dar Acceso Temporal al Cuidador de tus Gatos en las Apps de Arenero y Comedero",
    linksToExistingSlugs: pickLinks("como-compartir-el-arenero-inteligente-con-otro-movil-de-la-familia", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana", "checklist-de-autonomia-cuantos-dias-puede-funcionar-solo-el-arenero"),
    amazonProductFocus: "Cámara WiFi de interior + enchufe inteligente + bolsas extra",
    uniqueVisualBrief: "Dos personas revisando juntas la aplicación de mascotas en un smartphone junto a un gato tranquilo."
  },

  // =========================================================================
  // 10. repuestos-y-reparacion-diy (NEW CLUSTER — 25: 5 transactional + 20 informational)
  // =========================================================================
  {
    type: "transactional",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "mejores-repuestos-lona-y-rejillas-arenero-amazon",
    primaryKeyword: "repuestos lona y rejilla arenero inteligente",
    searchIntentSummary: "Guía de compra de lonas impermeables, tamices y gomas de repuesto en Amazon",
    title: "Dónde Comprar Repuestos de Lona, Rejillas y Gomas para Areneros Inteligentes en Amazon",
    linksToExistingSlugs: pickLinks("como-cambiar-la-lona-o-alfombrilla-interior-del-tambor", "como-elegir-tamiz-rejilla-fina-o-gruesa-en-arenero-inteligente", "mantenimiento-de-las-tiras-de-sellado-y-felpa-antifugas"),
    amazonProductFocus: "Recambios originales PETKIT, Whisker Litter-Robot y Neakasa en Amazon",
    uniqueVisualBrief: "Piezas de recambio nuevas (lona impermeable, rejilla tamizadora y juntas) ordenadas sobre una mesa blanca."
  },
  {
    type: "transactional",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "mejores-adaptadores-corriente-12v-repuesto-arenero",
    primaryKeyword: "cargador adaptador 12v repuesto arenero automatico",
    searchIntentSummary: "Especificaciones de amperaje (12V 1.5A / 2A) y conector 5.5x2.1 mm para reponer un cable mordido",
    title: "Adaptadores de Corriente 12V de Repuesto para Areneros Inteligentes: Guía de Compra",
    linksToExistingSlugs: pickLinks("como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde", "compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "seguridad-electrica-en-casa-con-mascotas-enchufes-y-regletas"),
    amazonProductFocus: "Fuente alimentación 12V 2A con cable trenzado anti-mordeduras",
    uniqueVisualBrief: "Adaptador de corriente 12V nuevo con conector cilíndrico y funda trenzada protectora sobre escritorio."
  },
  {
    type: "transactional",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "mejores-fundas-protectoras-cable-anti-gatos",
    primaryKeyword: "funda protectora cables anti mordeduras gatos",
    searchIntentSummary: "Comparativa de compra de mangueras espirales y fundas trenzadas para proteger cables de 12V",
    title: "Las 5 Mejores Fundas Protectoras de Cables Anti-Mordeduras para Gatos (100% Seguras)",
    linksToExistingSlugs: pickLinks("como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde", "seguridad-electrica-en-casa-con-mascotas-enchufes-y-regletas", "higiene-en-gatos-de-pelo-largo-como-evitar-que-se-manche-al-salir"),
    amazonProductFocus: "Funda trenzada y tubo corrugado protector de cables para mascotas en Amazon",
    uniqueVisualBrief: "Cable de alimentación limpio envuelto en funda trenzada negra ordenada detrás de un arenero inteligente."
  },
  {
    type: "transactional",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "repuestos-filtros-y-tiras-sellado-litter-robot-petkit",
    primaryKeyword: "tiras sellado repuesto litter robot petkit",
    searchIntentSummary: "Guía de compra de tiras de felpa/silicona y escobillas de sellado del tambor",
    title: "Kits de Tiras de Sellado y Escobillas Anti-Olor para Litter-Robot, Petkit y Catlink",
    linksToExistingSlugs: pickLinks("mantenimiento-de-las-tiras-de-sellado-y-felpa-antifugas", "filtracion-de-orina-debajo-del-tambor-causas-y-solucion", "como-limpiar-el-litter-robot-4-y-su-globo-interior"),
    amazonProductFocus: "Kits de juntas de sellado y felpa autoadhesiva de recambio en Amazon",
    uniqueVisualBrief: "Rollos de tiras de sellado de felpa gris y silicona junto a una tijera limpia sobre mesa de trabajo."
  },
  {
    type: "transactional",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "recambios-originales-vs-genericos-arenero-amazon",
    primaryKeyword: "repuestos originales vs genericos arenero inteligente",
    searchIntentSummary: "Cuándo compensa ahorrar con bolsas genéricas y cuándo exigir repuesto original (lona, motor, N50)",
    title: "Repuestos Originales vs Genéricos en Amazon: Dónde Ahorrar y Dónde No Arriesgar",
    linksToExistingSlugs: pickLinks("se-pueden-usar-bolsas-de-basura-normales-en-arenero-automatico", "mejores-bolsas-recambio-compatibles-arenero-inteligente", "cuanto-dura-un-recambio-desodorizante-n50-y-como-saber-si-caduco"),
    amazonProductFocus: "Bolsas compatibles con cordón y recambios originales certificados",
    uniqueVisualBrief: "Comparativa ordenada entre un paquete de recambio original y un rollo genérico compatible."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-cambiar-motor-paso-a-paso-arenero-inteligente",
    primaryKeyword: "cambiar motor arenero automatico roto",
    searchIntentSummary: "Guía paso a paso para diagnosticar y sustituir el motorreductor de 12V fuera de garantía",
    title: "Cómo Sustituir el Motorreductor de 12V de un Arenero Inteligente Fuera de Garantía",
    linksToExistingSlugs: pickLinks("fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico", "motores-brushless-dc-y-control-de-corriente-antipellizco", "guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor"),
    amazonProductFocus: "Motorreductores de repuesto y destornilladores de precisión",
    uniqueVisualBrief: "Base abierta de mantenimiento mostrando un motor eléctrico pequeño de 12V con conector rápido."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-sustituir-celulas-de-carga-bascula-arenero",
    primaryKeyword: "reparar sensor de peso bascula arenero",
    searchIntentSummary: "Cómo detectar cuál de las 4 patas tiene la célula de carga dañada por humedad o golpe",
    title: "Cómo Comprobar y Reemplazar una Célula de Carga Dañada en la Base del Arenero",
    linksToExistingSlugs: pickLinks("como-funcionan-las-4-celulas-de-carga-strain-gauge-de-la-bascula", "como-calibrar-bascula-sensor-peso-arenero", "por-que-el-arenero-marca-peso-incorrecto-del-gato"),
    amazonProductFocus: "Patas de goma de repuesto y kits de reparación electrónica",
    uniqueVisualBrief: "Vista inferior de las cuatro patas con sensores de goma limpias sobre mesa de trabajo iluminada."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "reparar-iman-sensor-hall-desprendido-en-tambor",
    primaryKeyword: "iman sensor hall suelto tambor arenero",
    searchIntentSummary: "Qué hacer si al lavar el tambor se soltó uno de los imanes de neodimio que marcan posición",
    title: "Imán del Sensor Hall Desprendido: Cómo Volver a Colocarlo con la Polaridad Correcta",
    linksToExistingSlugs: pickLinks("sensores-hall-magneticos-como-sabe-el-arenero-la-posicion-del-tambor", "cada-cuanto-cambiar-toda-la-arena-del-tambor-vaciado-total", "error-sensor-antipellizco-o-hall-en-arenero-automatico"),
    amazonProductFocus: "Imanes de neodimio pequeños y adhesivo epoxi resistente al agua",
    uniqueVisualBrief: "Detalle de un pequeño alojamiento lateral en el borde de un tambor plástico donde encaja un imán."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-lubricar-carriles-y-rodillos-del-tambor-sin-atraer-arena",
    primaryKeyword: "lubricar rodillos arenero automatico ruido",
    searchIntentSummary: "Por qué nunca usar grasa ni aceite 3-en-1 (pega el polvo) y usar lubricante seco PTFE/silicona",
    title: "Cómo Lubricar los Carriles y Rodillos del Tambor (Por Qué Usar PTFE Seco y Nunca Aceite)",
    linksToExistingSlugs: pickLinks("el-arenero-hace-ruido-de-clic-o-chirrido-al-girar-solucion", "como-limpiar-los-engranajes-y-rodillos-de-apoyo-del-tambor", "guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor"),
    amazonProductFocus: "Spray lubricante seco PTFE para plásticos (seguro y antiadherente al polvo)",
    uniqueVisualBrief: "Rodillos blancos de nylon limpios en la base de un arenero inteligente sin polvo ni grasa negra."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "reparar-pequeno-corte-o-desgarro-en-lona-silicona",
    primaryKeyword: "reparar agujero lona interior arenero",
    searchIntentSummary: "Parche de silicona neutra o cambio completo si un gato arañó la base impermeable",
    title: "Pequeño Corte de Uñas en la Lona del Tambor: ¿Se Puede Parchear o Hay que Cambiarla?",
    linksToExistingSlugs: pickLinks("como-cambiar-la-lona-o-alfombrilla-interior-del-tambor", "como-cambiar-la-lona-o-alfombrilla-interior-del-tambor", "filtracion-de-orina-debajo-del-tambor-causas-y-solucion"),
    amazonProductFocus: "Lona de repuesto original y silicona neutra segura tras curado",
    uniqueVisualBrief: "Inspección cuidadosa de una lona interior oscura limpia bajo luz de lámpara de trabajo."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-limpiar-contactos-metalicos-oxidados-por-orina",
    primaryKeyword: "limpiar contactos oxidados arenero automatico",
    searchIntentSummary: "Recuperar pines metálicos de tapa o desodorizador con alcohol isopropílico al 99%",
    title: "Cómo Limpiar Contactos Metálicos Sulfatados u Oxidados en la Base del Arenero",
    linksToExistingSlugs: pickLinks("que-hacer-si-el-desodorizador-automatico-no-pulveriza", "error-tapa-o-cilindro-no-instalado-sensor-magnetico", "filtracion-de-orina-debajo-del-tambor-causas-y-solucion"),
    amazonProductFocus: "Limpiador de contactos eléctricos de evaporación rápida y bastoncillos",
    uniqueVisualBrief: "Bastoncillo de algodón limpiando unos pequeños pines dorados de contacto eléctrico en carcasa blanca."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-sustituir-el-ventilador-o-modulo-ionizador-cajon",
    primaryKeyword: "ventilador modulo desodorizador arenero no gira",
    searchIntentSummary: "Limpieza de pelusa acumulada en las aspas del pequeño extractor de 5V del cajón",
    title: "El Extractor o Módulo Desodorizante del Cajón No Suena: Limpieza de Pelusa y Recambio",
    linksToExistingSlugs: pickLinks("sensores-de-amoníaco-y-cov-calidad-del-aire-en-areneros-inteligentes", "olor-al-abrir-la-compuerta-durante-el-giro-como-reducirlo", "mejores-desodorizadores-y-filtros-carbon-arenero"),
    amazonProductFocus: "Módulos desodorizadores USB y aire comprimido para limpieza",
    uniqueVisualBrief: "Pequeño módulo ventilador cuadrado limpio sin pelo de gato en sus rejillas de ventilación."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "reparacion-de-bisagra-o-muelle-de-la-compuerta-residuos",
    primaryKeyword: "muelle compuerta cajon arenero roto",
    searchIntentSummary: "Ajuste del resorte de retorno que cierra la trampilla cuando termina el giro del cilindro",
    title: "La Compuerta del Cajón No Vuelve a Cerrar Sola: Ajuste de Muelle y Bisagras",
    linksToExistingSlugs: pickLinks("como-evitar-que-la-compuerta-del-cajon-se-atasque-con-arena", "olor-al-abrir-la-compuerta-durante-el-giro-como-reducirlo", "mantenimiento-de-las-tiras-de-sellado-y-felpa-antifugas"),
    amazonProductFocus: "Muelles de repuesto compatibles y kit de herramientas de precisión",
    uniqueVisualBrief: "Detalle limpio de la bisagra con resorte metálico de la trampilla superior de un cajón de residuos."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-reparar-un-cable-de-12v-mordido-por-el-gato",
    primaryKeyword: "reparar cable 12v mordido gato arenero",
    searchIntentSummary: "Cuándo se puede empalmar con termorretráctil seguro un cable de baja tensión (12V) y cuándo reemplazarlo",
    title: "Mi Gato Mordió el Cable del Arenero (12V): Cuándo Reparar con Termorretráctil y Cuándo Cambiar",
    linksToExistingSlugs: pickLinks("como-proteger-el-cable-electrico-del-arenero-si-tu-gato-lo-muerde", "compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "seguridad-electrica-en-casa-con-mascotas-enchufes-y-regletas"),
    amazonProductFocus: "Adaptador de corriente 12V de repuesto y funda anti-mordeduras",
    uniqueVisualBrief: "Cable de 12V protegido con funda trenzada y conector intacto sobre mesa limpia."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "engranaje-central-desgastado-causas-y-prevencion",
    primaryKeyword: "desgaste engranaje central arenero automatico",
    searchIntentSummary: "Por qué el exceso de arena pesada desgasta los dientes del piñón y cómo prevenirlo",
    title: "Desgaste del Piñón Central del Arenero: Causas por Exceso de Peso y Cómo Prevenirlo",
    linksToExistingSlugs: pickLinks("linea-max-de-llenado-de-arena-que-pasa-si-pones-demasiada", "fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico", "como-limpiar-los-engranajes-y-rodillos-de-apoyo-del-tambor"),
    amazonProductFocus: "Arenas ligeras de tofu y piñones de repuesto",
    uniqueVisualBrief: "Piñón dentado blanco de plástico técnico limpio inspeccionado con luz natural."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "sustituir-goma-antideslizante-de-las-patas-bascula",
    primaryKeyword: "patas goma sensor peso arenero perdidas",
    searchIntentSummary: "Qué pasa si falta un taco de goma en una pata (desnivela la célula de carga y falla el peso)",
    title: "Se Ha Caído una Goma de las Patas del Arenero: Por Qué Descalibra el Peso y Cómo Reponerla",
    linksToExistingSlugs: pickLinks("como-calibrar-bascula-sensor-peso-arenero", "como-calibrar-bascula-sensor-peso-arenero", "como-funcionan-las-4-celulas-de-carga-strain-gauge-de-la-bascula"),
    amazonProductFocus: "Tacos de goma de silicona de repuesto y alfombrilla niveladora",
    uniqueVisualBrief: "Base de arenero volteada mostrando sus cuatro apoyos de goma perfectamente nivelados."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-probar-con-multimetro-el-transformador-del-arenero",
    primaryKeyword: "comprobar transformador 12v arenero con multimetro",
    searchIntentSummary: "Cómo verificar en 30 segundos si el arenero no enciende por culpa del cargador o de la placa",
    title: "El Arenero No Enciende: Cómo Comprobar con un Multímetro si Murió el Cargador 12V",
    linksToExistingSlugs: pickLinks("que-pasa-si-se-corta-la-luz-con-el-arenero-inteligente", "compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico"),
    amazonProductFocus: "Multímetro digital básico y adaptador de corriente 12V de repuesto",
    uniqueVisualBrief: "Multímetro digital marcando 12.0 V en la punta de un adaptador de corriente sobre escritorio limpio."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "reparar-sensor-infrarrojo-de-cajon-lleno-sucio",
    primaryKeyword: "sensor infrarrojo cajon lleno dañado",
    searchIntentSummary: "Diferenciar un diodo IR tapado por polvo de bentonita de una rotura real del módulo",
    title: "Cómo Diagnosticar el Sensor Infrarrojo de Cajón Lleno Antes de Comprar Repuesto",
    linksToExistingSlugs: pickLinks("error-cajon-de-residuos-lleno-cuando-esta-vacio", "como-limpiar-las-lentes-de-los-sensores-sin-rayarlas", "peligro-polvo-arena-en-sensores-laser-infrarrojos"),
    amazonProductFocus: "Kit de limpieza de lentes y bolsas transparentes o con borde bajo",
    uniqueVisualBrief: "Interior limpio del compartimento del cajón señalando los dos pequeños ojos ópticos laterales."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-cambiar-los-rodillos-de-apoyo-gastados",
    primaryKeyword: "cambiar rodillos de apoyo tambor arenero",
    searchIntentSummary: "Sustitución de las ruedas plásticas sobre las que gira el tambor cuando hacen ruido sordo",
    title: "Cuándo y Cómo Cambiar los Rodillos de Apoyo del Tambor para Recuperar los 35 dB",
    linksToExistingSlugs: pickLinks("el-arenero-hace-ruido-de-clic-o-chirrido-al-girar-solucion", "como-limpiar-los-engranajes-y-rodillos-de-apoyo-del-tambor", "nivel-de-ruido-real-en-decibelios-se-puede-dormir-con-el-arenero"),
    amazonProductFocus: "Rodillos de repuesto compatibles y lubricante seco PTFE",
    uniqueVisualBrief: "Ruedecillas de soporte de nylon blanco montadas en los cuatro ejes de una base de arenero limpia."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "vida-util-media-de-un-arenero-inteligente-anos",
    primaryKeyword: "cuantos anos dura un arenero inteligente",
    searchIntentSummary: "Expectativa realista (4 a 7 años) según marca, mantenimiento y disponibilidad de recambios",
    title: "Cuántos Años Dura Realmente un Arenero Inteligente y Qué Piezas Se Cambian Antes",
    linksToExistingSlugs: pickLinks("guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor", "como-cambiar-la-lona-o-alfombrilla-interior-del-tambor", "mantenimiento-de-las-tiras-de-sellado-y-felpa-antifugas"),
    amazonProductFocus: "Modelos con amplio catálogo de repuestos (Litter-Robot 4, Petkit Pura Max 2)",
    uniqueVisualBrief: "Arenero inteligente blanco impecable funcionando junto a un gato adulto en un hogar luminoso."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-proteger-la-placa-base-pcb-de-salpicaduras",
    primaryKeyword: "proteger placa electronica arenero de orina",
    searchIntentSummary: "Precauciones al lavar la base en seco y sellado preventivo de juntas para evitar cortocircuitos",
    title: "Cómo Proteger la Placa Electrónica Base de Salpicaduras al Limpiar tu Arenero",
    linksToExistingSlugs: pickLinks("como-desmontar-y-lavar-el-tambor-sin-mojar-la-base", "filtracion-de-orina-debajo-del-tambor-causas-y-solucion", "petkit-pura-max-2"),
    amazonProductFocus: "Tiras selladoras impermeables y paños secos de microfibra",
    uniqueVisualBrief: "Persona limpiando únicamente con un paño seco la base inferior del arenero mientras el tambor se lava aparte."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-abrir-el-cajon-si-se-atasco-con-un-objeto",
    primaryKeyword: "cajon arenero automatico atascado no abre",
    searchIntentSummary: "Desbloquear sin forzar guías plásticas cuando una bolsa abultada traba la salida del cajón",
    title: "Cajón de Residuos Atascado: Cómo Sacarlo Sin Romper las Guías ni la Compuerta",
    linksToExistingSlugs: pickLinks("como-evitar-que-la-compuerta-del-cajon-se-atasque-con-arena", "como-colocar-bolsa-cajon-arenero-sin-bloquear-sensor-lleno", "linea-max-de-llenado-de-arena-que-pasa-si-pones-demasiada"),
    amazonProductFocus: "Bolsas de tamaño exacto que no abultan en las guías laterales",
    uniqueVisualBrief: "Cajón inferior deslizándose suavemente por sus carriles laterales sobre suelo de madera."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "como-volver-a-tensar-la-tira-de-cierre-pull-and-wrap",
    primaryKeyword: "reparar mecanismo pull and wrap neakasa",
    searchIntentSummary: "Ajustar las pestañas laterales del mecanismo de sellado de bolsas del Neakasa M1",
    title: "Mecanismo Pull & Wrap del Neakasa M1: Cómo Ajustar las Guías si la Bolsa Se Suelta",
    linksToExistingSlugs: pickLinks("neakasa-m1-arenero-abierto", "como-limpiar-un-arenero-abierto-neakasa-m1-paso-a-paso", "mejores-bolsas-recambio-compatibles-arenero-inteligente"),
    amazonProductFocus: "Bolsas compatibles Neakasa M1 con tira de sujeción reforzada",
    uniqueVisualBrief: "Detalle de las guías deslizantes del cajón inferior de un arenero abierto moderno."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "tramitar-garantia-de-arenero-inteligente-en-amazon",
    primaryKeyword: "garantia arenero inteligente en amazon",
    searchIntentSummary: "Pasos y documentación (vídeo del fallo y n.º de serie) para reemplazo rápido en garantía",
    title: "Cómo Tramitar la Garantía de un Arenero Inteligente Comprado en Amazon en 48 Horas",
    linksToExistingSlugs: pickLinks("como-revisar-el-historial-de-errores-en-la-app-del-arenero", "protocolos-wifi-y-bluetooth-ble-en-el-emparejamiento-del-arenero", "fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico"),
    amazonProductFocus: "Areneros con envío y gestión directa de Amazon Prime",
    uniqueVisualBrief: "Caja de envío ordenada junto a un portátil mostrando la sección de soporte y pedidos."
  },
  {
    type: "informational",
    cluster: "repuestos-y-reparacion-diy",
    isNewCluster: true,
    slug: "piezas-impresas-en-3d-utiles-para-areneros-inteligentes",
    primaryKeyword: "accesorios impresos 3d para arenero automatico",
    searchIntentSummary: "Deflectores de borde, guardas de entrada y adaptadores de bolsas populares en comunidad",
    title: "Accesorios Útiles Impresos en 3D para Areneros Inteligentes (Guardas y Rampas)",
    linksToExistingSlugs: pickLinks("mi-gato-entra-al-arenero-con-la-cabeza-hacia-adentro-y-orina-fuera", "mi-gato-saca-la-arena-con-las-patas-por-juego", "se-pueden-usar-bolsas-de-basura-normales-en-arenero-automatico"),
    amazonProductFocus: "Deflectores de entrada oficiales y anillos adaptadores de bolsas",
    uniqueVisualBrief: "Pieza protectora blanca encajada en el borde inferior de la boca de un arenero inteligente."
  },

  // =========================================================================
  // 11. economia-y-ahorro-felino (NEW CLUSTER — 20: 20 informational)
  // =========================================================================
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuando-se-amortiza-un-arenero-inteligente-roi",
    primaryKeyword: "cuando se amortiza un arenero inteligente",
    searchIntentSummary: "Cálculo financiero del retorno de inversión sumando ahorro de arena aglomerante y tiempo",
    title: "En Cuántos Meses Se Amortiza un Arenero Inteligente: Cálculo Real con 1, 2 y 3 Gatos",
    linksToExistingSlugs: pickLinks("cuantos-kilos-de-arena-gasta-un-arenero-inteligente-al-mes", "comparativa-costo-anual-consumibles-petkit-vs-litter-robot-vs-neakasa", "mejores-areneros-inteligentes-calidad-precio"),
    amazonProductFocus: "Modelos de alta rentabilidad como MeoWant SC01 y Petkit Pura Max 2",
    uniqueVisualBrief: "Cuaderno de cuentas claro junto a un saco de arena aglomerante y un gato tranquilo en salón luminoso."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuanto-cuesta-mantener-un-arenero-inteligente-en-espana",
    primaryKeyword: "presupuesto anual mantenimiento caja robot en euros Espana",
    searchIntentSummary: "Presupuesto mensual real en euros (luz, arena, bolsas y desodorizantes) en España",
    title: "Costo Mensual Real de un Arenero Inteligente en España (Luz, Arena y Bolsas en €)",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-calidad-precio", "cuanto-consume-de-luz-un-arenero-inteligente-al-mes-kwh", "comparativa-costo-anual-consumibles-petkit-vs-litter-robot-vs-neakasa"),
    amazonProductFocus: "Packs ahorro de arena y bolsas disponibles en Amazon.es",
    uniqueVisualBrief: "Hogar moderno en España con un arenero inteligente blanco y productos de recambio ordenados."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuanto-cuesta-mantener-un-arenero-inteligente-en-mexico",
    primaryKeyword: "gasto mensual arena y bolsas automaticas pesos Mexico",
    searchIntentSummary: "Desglose mensual en pesos mexicanos (MXN) de arena compatible, bolsas y electricidad",
    title: "Costo Mensual de un Arenero Inteligente en México (MXN): Arena, Bolsas y Luz",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-calidad-precio", "cuanto-consume-de-luz-un-arenero-inteligente-al-mes-kwh", "se-pueden-usar-bolsas-de-basura-normales-en-arenero-automatico"),
    amazonProductFocus: "Areneros y arenas aglomerantes económicas con envío en México",
    uniqueVisualBrief: "Sala contemporánea soleada con arenero inteligente y saco económico de bentonita al lado."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuanto-cuesta-mantener-un-arenero-inteligente-en-peru",
    primaryKeyword: "costo operativo mensual sustrato y recambios soles Peru",
    searchIntentSummary: "Cálculo en soles (S/) de importación/envío desde Amazon.com, voltaje 220V y arena local",
    title: "Areneros Inteligentes en Perú: Costo Mensual en Soles (S/), Voltaje 220V y Arena",
    linksToExistingSlugs: pickLinks("compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "cuantos-kilos-de-arena-gasta-un-arenero-inteligente-al-mes", "mejores-arenas-aglomerantes-para-arenero-automatico"),
    amazonProductFocus: "Areneros multivoltaje 100-240V con envío internacional AmazonGlobal",
    uniqueVisualBrief: "Apartamento luminoso moderno en Lima con suelo de madera y arenero inteligente conectado a enchufe multivoltaje."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuanto-cuesta-mantener-un-arenero-inteligente-en-colombia-y-chile",
    primaryKeyword: "arenero inteligente en colombia y chile costos",
    searchIntentSummary: "Guía económica de consumibles, voltaje (110V Colombia / 220V Chile) y envíos Amazon",
    title: "Areneros Inteligentes en Colombia y Chile: Voltaje, Costo Mensual y Dónde Comprar",
    linksToExistingSlugs: pickLinks("compatibilidad-voltaje-110v-220v-adaptador-arenero-inteligente", "cuantos-kilos-de-arena-gasta-un-arenero-inteligente-al-mes", "mejores-areneros-inteligentes-calidad-precio"),
    amazonProductFocus: "Areneros automáticos multivoltaje con envío internacional en Amazon.com",
    uniqueVisualBrief: "Salón moderno andino bien iluminado con un gato curioso junto a su arenero automático."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "comprar-arenero-inteligente-segunda-mano-o-reacondicionado",
    primaryKeyword: "comprar arenero inteligente segunda mano consejos",
    searchIntentSummary: "Checklist de 7 puntos antes de comprar un robot usado (báscula, motor, desvinculación de cuenta)",
    title: "Comprar un Arenero Inteligente de Segunda Mano o Reacondicionado: 7 Puntos a Revisar",
    linksToExistingSlugs: pickLinks("protocolos-wifi-y-bluetooth-ble-en-el-emparejamiento-del-arenero", "fallo-de-sobrecarga-del-motor-overcurrent-en-arenero-automatico", "como-usar-limpiador-enzimatico-en-la-lona-y-juntas-del-arenero"),
    amazonProductFocus: "Modelos nuevos económicos con garantía completa en Amazon",
    uniqueVisualBrief: "Persona inspeccionando las juntas, el interior limpio y el cable de un arenero inteligente usado."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "como-ahorrar-en-bolsas-de-recambio-sin-perder-higiene",
    primaryKeyword: "ahorrar dinero bolsas arenero inteligente",
    searchIntentSummary: "Comparativa de costo anual usando bolsas compatibles de alto micraje frente a packs de marca",
    title: "Cómo Ahorrar un 60% al Año en Bolsas para tu Arenero Inteligente sin Fugas ni Roturas",
    linksToExistingSlugs: pickLinks("se-pueden-usar-bolsas-de-basura-normales-en-arenero-automatico", "mejores-bolsas-recambio-compatibles-arenero-inteligente", "mejores-bolsas-recambio-compatibles-arenero-inteligente"),
    amazonProductFocus: "Packs ahorro de 100-150 bolsas reforzadas con cordón compatibles",
    uniqueVisualBrief: "Varios rollos de bolsas gruesas con cordón ordenados en un cajón de lavandería."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "cuantas-horas-al-ano-ahorra-un-arenero-inteligente",
    primaryKeyword: "cuanto tiempo ahorra un arenero automatico",
    searchIntentSummary: "Cálculo práctico de las 35 a 55 horas al año liberadas al eliminar el paleo diario",
    title: "Cuántas Horas al Año Te Ahorra un Arenero Inteligente (Cálculo Real Frente a Pala)",
    linksToExistingSlugs: pickLinks("arenero-autolimpiable-automatico-vs-semiautomatico", "checklist-de-autonomia-cuantos-dias-puede-funcionar-solo-el-arenero", "mejores-areneros-inteligentes-calidad-precio"),
    amazonProductFocus: "Areneros automáticos con autonomía de 14-15 días",
    uniqueVisualBrief: "Persona relajada leyendo en el sofá con su gato en el regazo mientras el arenero trabaja en segundo plano."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "ahorro-en-visitas-veterinarias-por-deteccion-temprana",
    primaryKeyword: "ahorrar urgencias veterinarias deteccion temprana gato",
    searchIntentSummary: "Cómo detectar cistitis antes de una obstrucción uretral ahorra hospitalizaciones costosas",
    title: "El Ahorro Oculto: Detectar a Tiempo una Cistitis en la App Frente a una Urgencia Nocturna",
    linksToExistingSlugs: pickLinks("obstruccion-uretral-en-gatos-macho-la-alerta-vital-de-la-app", "como-detectar-cistitis-felina-con-arenero-inteligente", "guia-de-signos-de-emergencia-urinaria-felina-cuando-ir-a-urgencias"),
    amazonProductFocus: "Areneros con telemetría multi-gato y fuentes de agua filtradas",
    uniqueVisualBrief: "Gato sano durmiendo plácidamente en casa junto a una tablet con gráfica estable de salud urinaria."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "gama-economica-250-vs-gama-alta-700-en-areneros",
    primaryKeyword: "arenero inteligente barato vs caro diferencias",
    searchIntentSummary: "Qué obtienes realmente al pasar de un robot de 250 €/$ a uno de 600-800 €/$",
    title: "Arenero Inteligente de 250 €/$ vs Gama Alta de 750 €/ $: ¿En Qué Se Nota la Diferencia?",
    linksToExistingSlugs: pickLinks("mejores-areneros-autolimpiables-baratos-economicos", "litter-robot-4-vs-petkit-pura-max-2", "airrobo-vs-tonepie-vs-els-pet"),
    amazonProductFocus: "MeoWant MW-SC01 frente a Petkit Pura Max 2 y Litter-Robot 4",
    uniqueVisualBrief: "Dos areneros blancos de diferente gama en estudio luminoso comparando acabados y tamaño de boca."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "ahorro-en-cuidadores-de-gatos-en-escapadas-cortas",
    primaryKeyword: "ahorrar cat sitter fin de semana arenero",
    searchIntentSummary: "Planificación económica de escapadas de 48h con estación autónoma y cámara de supervisión",
    title: "Escapadas de 48 Horas: Cómo Planificar la Estación Felina con Seguridad y Sin Estrés",
    linksToExistingSlugs: pickLinks("como-preparar-arenero-inteligente-vacaciones-fin-de-semana", "checklist-de-autonomia-cuantos-dias-puede-funcionar-solo-el-arenero", "como-preparar-arenero-inteligente-vacaciones-fin-de-semana"),
    amazonProductFocus: "Kit de autonomía: arenero 76 L + fuente 3 L + comedero WiFi + cámara",
    uniqueVisualBrief: "Maleta de fin de semana junto a la puerta mientras la estación Smart Pet atiende al gato en el salón."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "impacto-ambiental-arenero-electrico-y-bolsas-biodegradables",
    primaryKeyword: "impacto ambiental arenero inteligente bolsas",
    searchIntentSummary: "Balance ecológico: 45% menos minería de bentonita frente a consumo mínimo eléctrico y bolsas",
    title: "Huella Ecológica del Arenero Inteligente: Menos Arena Desperdiciada y Bolsas Biodegradables",
    linksToExistingSlugs: pickLinks("que-hacer-con-los-grumos-de-arena-de-tofu-inodoro-o-basura", "cuanto-consume-de-luz-un-arenero-inteligente-al-mes-kwh", "cuantos-kilos-de-arena-gasta-un-arenero-inteligente-al-mes"),
    amazonProductFocus: "Arena vegetal de tofu y bolsas compostables reforzadas",
    uniqueVisualBrief: "Saco de arena vegetal natural y bolsas biodegradables junto a plantas verdes en cocina luminosa."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "mejores-fechas-para-comprar-arenero-inteligente-ofertas",
    primaryKeyword: "cuando comprar arenero inteligente mas barato",
    searchIntentSummary: "Análisis estacional de descuentos reales en Prime Day, Black Friday y cupones de ficha en Amazon",
    title: "Cuándo Comprar un Arenero Inteligente Más Barato en Amazon (Prime Day, Black Friday y Cupones)",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-calidad-precio", "mejores-areneros-autolimpiables-baratos-economicos", "guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor"),
    amazonProductFocus: "Ofertas del día en PETKIT, Neakasa, MeoWant y Catlink en Amazon",
    uniqueVisualBrief: "Calendario de escritorio junto a un portátil mostrando comparativa de precios de areneros inteligentes."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "costo-por-uso-en-hogares-con-3-o-4-gatos",
    primaryKeyword: "rentabilidad arenero automatico con 3 o 4 gatos",
    searchIntentSummary: "Por qué con 3 o 4 gatos un robot se amortiza en menos de 6 meses solo en arena",
    title: "Hogares con 3 o 4 Gatos: Por Qué el Arenero Inteligente Se Paga Solo en 6 Meses",
    linksToExistingSlugs: pickLinks("mejores-areneros-inteligentes-para-varios-gatos", "cuantos-areneros-inteligentes-necesito-para-2-3-o-4-gatos", "mejores-areneros-inteligentes-calidad-precio"),
    amazonProductFocus: "Catlink Scooper Pro 13 L y Petkit Pura Max 2 para hogares multi-gato",
    uniqueVisualBrief: "Tres gatos sanos conviviendo en un salón luminoso alrededor de una estación sanitaria automática amplia."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "suscripciones-de-arena-y-bolsas-en-amazon-valen-la-pena",
    primaryKeyword: "suscripcion arena y bolsas amazon gatos",
    searchIntentSummary: "Cómo aprovechar el 5%–15% de descuento de 'Suscríbete y Ahorra' para consumibles mensuales",
    title: "Suscripción Mensual de Arena y Bolsas en Amazon: ¿Cuánto Descuento Real Consigues?",
    linksToExistingSlugs: pickLinks("peso-especifico-de-la-arena-por-que-4-litros-no-son-4-kilos", "mejores-arenas-aglomerantes-para-arenero-automatico", "mejores-bolsas-recambio-compatibles-arenero-inteligente"),
    amazonProductFocus: "Packs recurrentes de arena bentonita/tofu y bolsas en Amazon",
    uniqueVisualBrief: "Caja de entrega limpia en la entrada de casa con saco de arena y pack de bolsas de recambio."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "que-hacer-con-un-arenero-tradicional-al-cambiar-a-robot",
    primaryKeyword: "que hacer con arenero viejo tras cambiar a robot",
    searchIntentSummary: "Reutilización útil (emergencias, cortes de luz largos o donación a protectoras tras desinfectar)",
    title: "Qué Hacer con tu Arenero Tradicional Cuando Tu Gato Ya Usa el Inteligente",
    linksToExistingSlugs: pickLinks("donde-poner-el-arenero-viejo-durante-la-transicion-al-automatico", "checklist-de-los-primeros-14-dias-con-tu-arenero-inteligente", "desinfeccion-del-arenero-inteligente-si-tu-gato-tuvo-giardia-o-paralisis"),
    amazonProductFocus: "Desinfectante seguro para donar o almacenar bandeja de respaldo",
    uniqueVisualBrief: "Bandeja clásica limpia y apilada en un trastero ordenado mientras el arenero inteligente luce en el salón."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "comparativa-consumo-electrico-arenero-vs-electrodomesticos",
    primaryKeyword: "consumo electrico arenero vs otros aparatos",
    searchIntentSummary: "Poner en perspectiva los 1.2 kWh/mes del robot frente a una bombilla LED o un router",
    title: "Cuánta Luz Gasta tu Arenero Frente a una Bombilla LED o un Router WiFi",
    linksToExistingSlugs: pickLinks("cuanto-consume-de-luz-un-arenero-inteligente-al-mes-kwh", "como-usar-un-enchufe-inteligente-wifi-como-respaldo-del-arenero", "baterias-de-respaldo-y-powerstations-para-areneros-inteligentes"),
    amazonProductFocus: "Enchufe inteligente medidor de consumo kWh",
    uniqueVisualBrief: "Enchufe medidor digital mostrando consumo mínimo en vatios junto al cable de un arenero inteligente."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "invertir-en-arenero-abierto-vs-cerrado-segun-reventa",
    primaryKeyword: "valor reventa areneros inteligentes marcas",
    searchIntentSummary: "Por qué marcas líderes (Litter-Robot, Petkit, Neakasa) mantienen mejor valor y repuestos",
    title: "Por Qué Invertir en Marcas con Repuestos Oficiales Protege tu Dinero a Largo Plazo",
    linksToExistingSlugs: pickLinks("guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor", "mejores-bolsas-recambio-compatibles-arenero-inteligente", "mejores-areneros-inteligentes-calidad-precio"),
    amazonProductFocus: "Petkit Pura Max 2, Litter-Robot 4 y Neakasa M1",
    uniqueVisualBrief: "Tres areneros líderes de marcas reconocidas en exhibición limpia sobre suelo de madera clara."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "presupuesto-completo-primer-mes-con-gato-y-robot",
    primaryKeyword: "presupuesto primer mes arenero inteligente y accesorios",
    searchIntentSummary: "Desglose completo de inversión inicial (robot + 2 sacos de arena + alfombrilla + limpiador)",
    title: "Presupuesto Inicial Completo para Montar tu Estación Felina Automática el Primer Mes",
    linksToExistingSlugs: pickLinks("kit-completo-accesorios-imprescindibles-arenero-inteligente", "mejores-arenas-aglomerantes-para-arenero-automatico", "mejores-alfombrillas-y-rampas-antidesperdicio-arena"),
    amazonProductFocus: "Kit inicial completo en Amazon: arenero + arena sin polvo + alfombrilla panal",
    uniqueVisualBrief: "Conjunto completo recién desembalado: arenero blanco, saco de arena, alfombrilla panal y limpiador enzimático."
  },
  {
    type: "informational",
    cluster: "economia-y-ahorro-felino",
    isNewCluster: true,
    slug: "alquilar-o-probar-arenero-inteligente-antes-de-comprar",
    primaryKeyword: "probar arenero inteligente 30 dias devolucion amazon",
    searchIntentSummary: "Cómo aprovechar la ventana de prueba de 30 días en casa manteniendo embalaje y limpieza",
    title: "Cómo Probar un Arenero Inteligente 30 Días en Casa Sin Riesgo por si Tu Gato No Se Adapta",
    linksToExistingSlugs: pickLinks("guia-de-mantenimiento-anual-para-prolongar-la-vida-del-motor", "checklist-de-los-primeros-14-dias-con-tu-arenero-inteligente", "como-acostumbrar-gato-miedoso-arenero-inteligente"),
    amazonProductFocus: "Areneros con política de devolución de 30 días en Amazon",
    uniqueVisualBrief: "Gato oliendo tranquilo su nuevo arenero mientras la caja protectora permanece guardada en una esquina."
  },
];

// Asignar IDs y status
const articles = RAW_ARTICLES.map((a, idx) => ({
  id: `exp-${String(idx + 1).padStart(3, "0")}`,
  ...a,
  status: "planned",
}));

// =========================================================================
// VALIDACIÓN AUTOMÁTICA ANTI-CANIBALIZACIÓN Y CONTROL DE CALIDAD
// =========================================================================
const STOP = new Set([
  "de", "del", "la", "las", "el", "los", "en", "con", "sin", "para", "por",
  "que", "como", "cual", "cuando", "donde", "y", "o", "a", "un", "una", "tu",
  "mi", "su", "al", "se", "es", "si", "no", "mas", "muy", "vs"
]);

const tokenize = (str) =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .filter((w) => w.length >= 2 && !STOP.has(w));

const jaccard = (a, b) => {
  const sa = new Set(a);
  const sb = new Set(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const x of sa) if (sb.has(x)) inter++;
  return inter / (sa.size + sb.size - inter);
};

// 1. Conteos exactos
const infoCount = articles.filter((a) => a.type === "informational").length;
const transCount = articles.filter((a) => a.type === "transactional").length;
if (articles.length !== 200 || infoCount !== 140 || transCount !== 60) {
  throw new Error(`Conteo incorrecto: total=${articles.length}, info=${infoCount}, trans=${transCount}`);
}

// 2. Colisiones exactas de slug y primaryKeyword
const newSlugs = new Set();
const newKws = new Set();
const existingKwsSet = new Set(existingKwMap.map((k) => k.primaryKeyword.toLowerCase().trim()));
const alerts = [];

for (const a of articles) {
  if (existingSlugsSet.has(a.slug)) alerts.push(`Slug ya existe en sitio: ${a.slug}`);
  if (newSlugs.has(a.slug)) alerts.push(`Slug duplicado en plan: ${a.slug}`);
  newSlugs.add(a.slug);

  const kwLow = a.primaryKeyword.toLowerCase().trim();
  if (existingKwsSet.has(kwLow)) alerts.push(`Keyword exacta ya existe: ${a.primaryKeyword}`);
  if (newKws.has(kwLow)) alerts.push(`Keyword duplicada en plan: ${a.primaryKeyword}`);
  newKws.add(kwLow);
}

// 3. Similitud semántica Jaccard contra existentes y entre nuevos
const existingTokensList = existingKwMap.map((k) => ({
  id: k.slug,
  tokens: tokenize(`${k.primaryKeyword} ${k.slug.replace(/-/g, " ")}`),
  kwTokens: tokenize(k.primaryKeyword),
}));

const newTokensList = articles.map((a) => ({
  id: a.id,
  slug: a.slug,
  kw: a.primaryKeyword,
  kwTokens: tokenize(a.primaryKeyword),
}));

for (const n of newTokensList) {
  for (const ex of existingTokensList) {
    const simKw = jaccard(n.kwTokens, ex.kwTokens);
    if (simKw >= 0.65) {
      alerts.push(`Similitud >=0.65 (${simKw.toFixed(2)}) con existente [${ex.id}]: "${n.kw}"`);
    }
  }
}

for (let i = 0; i < newTokensList.length; i++) {
  for (let j = i + 1; j < newTokensList.length; j++) {
    const sim = jaccard(newTokensList[i].kwTokens, newTokensList[j].kwTokens);
    if (sim >= 0.65) {
      alerts.push(`Similitud >=0.65 (${sim.toFixed(2)}) entre nuevos [${newTokensList[i].slug}] y [${newTokensList[j].slug}]: "${newTokensList[i].kw}" vs "${newTokensList[j].kw}"`);
    }
  }
}

if (alerts.length > 0) {
  console.error("ALERTAS DE CANIBALIZACIÓN:", alerts);
  process.exit(1);
}

// Resumen por cluster
const clusterSummary = {};
for (const a of articles) {
  clusterSummary[a.cluster] ||= { isNewCluster: a.isNewCluster, total: 0, informational: 0, transactional: 0 };
  clusterSummary[a.cluster].total++;
  clusterSummary[a.cluster][a.type]++;
}

// Escribir data/expansion-200-plan.json con 1 línea JSON por artículo
const headerObj = {
  version: "1.0",
  domain: "arenerosinteligentes.com",
  language: "es",
  createdAt: new Date().toISOString(),
  auditSummary: {
    existingClusters: existingCats.length,
    existingTotalJson: existingKwMap.length,
    existingPillars: existingKwMap.filter((k) => k.isPillar).length,
    existingArticles: existingKwMap.filter((k) => !k.isPillar).length,
    existingImagePrompts: existingPrompts.length,
  },
  planSummary: {
    totalPlanned: articles.length,
    informational: infoCount,
    transactional: transCount,
    clustersTotal: Object.keys(clusterSummary).length,
    newClusters: Object.values(clusterSummary).filter((c) => c.isNewCluster).length,
    cannibalizationAlerts: 0,
    byCluster: clusterSummary,
  },
  executionSpecs: {
    orchestratorModel: "Gemini 4 Neon Medium",
    executorAndWriterModel: "Gemini 4 Hydrogen Medium",
    batchSize: 25,
    imageGenerator: "Antigravity image-generator (Gemini 4 Hydrogen Medium)",
    imageQuality: "medium",
    imageOptimization: "sharp -> .webp, maxWeightKB: 100, loading: lazy, descriptive alt",
    antiSimilarityRegistry: "data/used-image-prompts.json",
    preserveExistingDesignSchemaAndAmazonBoxes: true,
  },
};

const lines = [
  "{",
  `  "version": ${JSON.stringify(headerObj.version)},`,
  `  "domain": ${JSON.stringify(headerObj.domain)},`,
  `  "language": ${JSON.stringify(headerObj.language)},`,
  `  "createdAt": ${JSON.stringify(headerObj.createdAt)},`,
  `  "auditSummary": ${JSON.stringify(headerObj.auditSummary)},`,
  `  "planSummary": ${JSON.stringify(headerObj.planSummary)},`,
  `  "executionSpecs": ${JSON.stringify(headerObj.executionSpecs)},`,
  `  "articles": [`,
  ...articles.map((a, i) => `    ${JSON.stringify(a)}${i < articles.length - 1 ? "," : ""}`),
  `  ]`,
  "}",
];

fs.writeFileSync(path.join(DATA_DIR, "expansion-200-plan.json"), lines.join("\n") + "\n", "utf8");

console.log("VALIDACIÓN OK:");
console.log(`- Artículos planificados: ${articles.length} (${infoCount} informational, ${transCount} transactional)`);
console.log(`- Colisiones exactas: 0`);
console.log(`- Alertas de similitud Jaccard (>= 0.65): 0`);
console.log(`- Prompts existentes registrados en data/used-image-prompts.json: ${existingPrompts.length}`);
console.table(clusterSummary);
