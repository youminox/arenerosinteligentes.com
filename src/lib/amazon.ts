export const AMAZON_TAG_ES = "arenerosinteligentes-21";
export const AMAZON_TAG_US = "arenerosinteligentes-20";

export type AmazonStoreRegion = "ES" | "US";

export type AmazonCategoryType =
  | "litter-robot"
  | "open-top"
  | "litter"
  | "bags-deodorizer"
  | "mat-ramp"
  | "smart-pet";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType: AmazonCategoryType;
  specs?: {
    capacity: string;
    noise: string;
    minWeight: string;
    wifi: string;
  };
  asinES?: string;
  asinUS?: string;
  queryES: string;
  queryUS: string;
  ctaLabel: string;
}

/**
 * Genera el enlace oficial de afiliado Amazon según la región:
 * - España / Europa (ES): amazon.es con tag=arenerosinteligentes-21
 * - EE. UU. / Latinoamérica / Global (US): amazon.com con tag=arenerosinteligentes-20
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (product.asinES) {
      return `https://www.amazon.es/dp/${product.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }

  if (product.asinUS) {
    return `https://www.amazon.com/dp/${product.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detecta automáticamente si el usuario navega desde España/Europa (ES) o América (US)
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "ES";
  }
  try {
    const saved = window.localStorage.getItem("ai_amazon_region");
    if (saved === "ES" || saved === "US") return saved;
  } catch {
    // ignore
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      tz.startsWith("Europe/") ||
      lang === "es-es"
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "ES";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  PETKIT_PURA_MAX_2: {
    id: "petkit-pura-max-2",
    badge: "🏆 #1 Más Vendido · Cilindro 76L Anti-Fugas",
    title: "PETKIT Pura Max 2 — Arenero Autolimpiable Inteligente 76L con Sensores xSecure",
    subtitle:
      "Cilindro impermeable ShieldBase 360° sin juntas, 11 sensores de seguridad, control total por App WiFi y triple desodorización.",
    features: [
      "Tambor XXL de 76 litros con entrada baja (20 cm) ideal para 1 a 3 gatos (1.5 a 10 kg)",
      "Sistema xSecure de 11 sensores (peso, infrarrojos y antipellizco) que se detiene al instante",
      "Compatible con bentonita, tofu y arenas mixtas + monitoreo de peso y frecuencia en App PETKIT",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 76 L / Cajón 7 L (15 días)",
      noise: "35 dB (Ultra silencioso)",
      minWeight: "1.5 kg a 10 kg",
      wifi: "App PETKIT (2.4 GHz)",
    },
    queryES: "PETKIT Pura Max 2 arenero autolimpiable inteligente gatos automatico",
    queryUS: "PETKIT PuraMax 2 Self Cleaning Cat Litter Box Automatic",
    ctaLabel: "Ver oferta en Amazon",
  },

  NEAKASA_M1_OPEN: {
    id: "neakasa-m1-open",
    badge: "🐈 #1 Mejor Arenero Abierto (Gatos Grandes)",
    title: "Neakasa M1 Open-Top — Arenero Automático Abierto para Gatos Grandes y Miedosos",
    subtitle:
      "Diseño abierto sin techo que elimina la claustrofobia felina, permite adaptación en 24h y cuenta con sistema Pull & Wrap de 11.2 L.",
    features: [
      "Bandeja superior abierta de 43 cm: perfecta para Maine Coon, Ragdoll y gatos de hasta 10-15 kg",
      "5 pares de sensores infrarrojos + 4 sensores de peso con pausa instantánea de seguridad",
      "Cajón inferior de 11.2 litros (hasta 14 días sin vaciar) con sellado sin tocar residuos",
    ],
    categoryType: "open-top",
    specs: {
      capacity: "Bandeja abierta XXL / Cajón 11.2 L",
      noise: "37 dB",
      minWeight: "1.0 kg a 15 kg",
      wifi: "App Neakasa (2.4 GHz)",
    },
    queryES: "Neakasa M1 arenero autolimpiable abierto gatos automatico",
    queryUS: "Neakasa M1 Open Top Self Cleaning Cat Litter Box",
    ctaLabel: "Ver precio en Amazon",
  },

  LITTER_ROBOT_4: {
    id: "litter-robot-4",
    badge: "👑 Gama Ultra-Premium · Láser OmniSense",
    title: "Litter-Robot 4 / Arenero Rotatorio Premium con Sensores Láser y Radar",
    subtitle:
      "Tecnología de cortina láser y sensores de peso de alta precisión, apertura frontal extra amplia y funcionamiento WhisperQuiet.",
    features: [
      "Detección dual por láser y células de carga: identifica hasta 4 gatos distintos por su peso",
      "Medición en tiempo real del nivel exacto de arena limpia y porcentaje de llenado del cajón",
      "Tamizado patentado sin atascos con sellado hermético de carbono contra el amoníaco",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 75 L / Cajón 10 L",
      noise: "34 dB (WhisperQuiet)",
      minWeight: "1.4 kg a 11 kg",
      wifi: "App WiFi 2.4 GHz + Historial Salud",
    },
    queryES: "Litter Robot 4 Whisker arenero autolimpiable automatico gatos premium",
    queryUS: "Litter-Robot 4 Whisker Automatic Self Cleaning Cat Litter Box",
    ctaLabel: "Ver disponibilidad en Amazon",
  },

  PETKIT_PUROBOT_ULTRA: {
    id: "petkit-purobot-ultra",
    badge: "📹 Nuevo con Cámara IA 180° + Empacado Auto",
    title: "PETKIT Purobot Ultra — Arenero Inteligente con Cámara IA y Sellado Automático",
    subtitle:
      "Reconocimiento facial multi-gato mediante cámara 1080p con visión nocturna, análisis visual de heces/orina y sellado de bolsa sin contacto.",
    features: [
      "Cámara IA giratoria 180° que fotografía cada grumo para alertar sobre diarrea, estreñimiento o hematuria",
      "Reconocimiento facial felino + báscula para distinguir gatos que pesan exactamente lo mismo",
      "Sistema Auto-Packing que sella y recambia la bolsa del cajón de 10 L automáticamente",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 70 L / Cajón 10 L (20 días)",
      noise: "35 dB",
      minWeight: "1.5 kg a 10 kg",
      wifi: "WiFi 2.4 y 5 GHz + Cámara IA",
    },
    queryES: "PETKIT Purobot Ultra camara IA arenero autolimpiable gatos",
    queryUS: "PETKIT Purobot Ultra AI Camera Self Cleaning Cat Litter Box",
    ctaLabel: "Ver oferta en Amazon",
  },

  PETKIT_PURA_X: {
    id: "petkit-pura-x",
    badge: "✨ Diseño Cubo Elegante con Pantalla OLED",
    title: "PETKIT Pura X — Arenero Autolimpiable con Spray Purificador y Cubierta Superior Plana",
    subtitle:
      "Estética minimalista cuadrada con nebulizador inteligente de líquido purificador que neutraliza el olor tras cada visita.",
    features: [
      "Atomizador interno de líquido desodorizante antibacteriano después de cada ciclo de limpieza",
      "Sensores térmicos, infrarrojos y de peso xSecure + pantalla OLED frontal",
      "Parte superior plana resistente para aprovechar el espacio en baños o salones modernos",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 60 L / Cajón 7 L",
      noise: "35 dB",
      minWeight: "1.5 kg a 8 kg",
      wifi: "App PETKIT (2.4 GHz)",
    },
    queryES: "PETKIT Pura X arenero autolimpiable inteligente gatos",
    queryUS: "PETKIT PuraX Self Cleaning Cat Litter Box xSecure",
    ctaLabel: "Ver en Amazon",
  },

  MEOWANT_MW_SC01: {
    id: "meowant-mw-sc01",
    badge: "💸 Mejor Calidad/Precio Compacto",
    title: "MeoWant MW-SC01 / MW-SC02 — Arenero Autolimpiable Silencioso con App AIRPET",
    subtitle:
      "El superventas compacto de entrada baja (13.5 cm) ideal para pisos pequeños, gatitos mayores de 1.5 kg y gatos senior.",
    features: [
      "Ocupa apenas 0.25 m² de suelo con tambor interno de 60 L y entrada ultra baja para gatos con artrosis",
      "Doble protección por radar biométrico y sensores de gravedad + filtro de gel desodorizante",
      "Desmontaje en 3 segundos sin herramientas para lavar el tambor directamente bajo la ducha",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 60 L / Cajón 6 L",
      noise: "36 dB",
      minWeight: "1.5 kg a 8 kg",
      wifi: "App AIRPET (2.4 GHz)",
    },
    queryES: "MeoWant arenero autolimpiable gatos automatico WiFi",
    queryUS: "MeoWant Self Cleaning Cat Litter Box Automatic WiFi",
    ctaLabel: "Ver oferta en Amazon",
  },

  CATLINK_SCOOPER_PRO: {
    id: "catlink-scooper-pro",
    badge: "🏥 Mejor Telemetría Multi-Gato + Cajón 13L",
    title: "CATLINK Scooper Pro Ultra / Luxury — Arenero Automático con Cajón Gigante de 13 L",
    subtitle:
      "Cajón inferior de 13 litros (el más grande del mercado), filtro de carbón + UV y gráficos clínicos por gato en la App CATLINK.",
    features: [
      "Hasta 15-21 días de autonomía para un gato gracias a su cajón frontal de 13 L con doble filtro de carbón",
      "Algoritmo multi-gato que genera informes de salud urinaria de 24 horas, 7 días y 12 meses",
      "Sensores de radar de microondas, infrarrojos, gravedad y protección de motor anti-pellizco",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 57 L / Cajón 13 L",
      noise: "38 dB",
      minWeight: "1.5 kg a 10 kg",
      wifi: "App CATLINK (2.4 GHz)",
    },
    queryES: "CATLINK Scooper Pro arenero autolimpiable automatico gatos",
    queryUS: "CATLINK Self Cleaning Cat Litter Box Scooper Pro Luxury",
    ctaLabel: "Ver precio en Amazon",
  },

  CATLINK_BAYMAX: {
    id: "catlink-baymax",
    badge: "🛞 Compacto con Ruedas para Baños Pequeños",
    title: "CATLINK BayMax — Arenero Inteligente Compacto 65L con Ruedas Integradas",
    subtitle:
      "Diseñado para apartamentos: ruedas ocultas para moverlo sin esfuerzo al barrer y cilindro hidrofóbico de doble rejilla.",
    features: [
      "Ocupa solo 0.3 m² e incorpora ruedas traseras para desplazarlo fácilmente durante la limpieza",
      "Incluye 2 tamices intercambiables (uno para arena de bentonita y otro para pellets de tofu)",
      "Puerta antipellizco 100% abierta y 8 capas de sensores de seguridad para gatitos de +1.5 kg",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 65 L / Cajón 7 L",
      noise: "35 dB",
      minWeight: "1.5 kg a 10 kg",
      wifi: "App CATLINK (2.4 GHz)",
    },
    queryES: "CATLINK BayMax arenero autolimpiable compacto gatos",
    queryUS: "CATLINK BayMax Self Cleaning Cat Litter Box Compact",
    ctaLabel: "Ver en Amazon",
  },

  PETSAFE_SCOOPFREE: {
    id: "petsafe-scoopfree",
    badge: "💎 Sistema de Rastrillo y Cristales de Sílice",
    title: "PetSafe ScoopFree Clásico / SmartSpin — Arenero Automático con Cristales de Sílice",
    subtitle:
      "Rastrillo de acero inoxidable que barre los desechos 20 minutos después de cada uso sobre bandejas desechables de sílice.",
    features: [
      "Los cristales de gel de sílice deshidratan las heces y absorben la orina al instante sin formar barro",
      "Contador digital de visitas en pantalla o App MyPetSafe para vigilar la frecuencia urinaria",
      "Bandejas de recambio con tapa: cuando toca cambiarla tras 3-4 semanas, se tapa y se desecha en 10 segundos",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Bandeja de sílice 43×36 cm",
      noise: "36 dB",
      minWeight: "Sin límite mínimo (rastrillo lento)",
      wifi: "Versión Clásica / Versión Smart WiFi",
    },
    queryES: "PetSafe ScoopFree arenero autolimpiable cristales gatos",
    queryUS: "PetSafe ScoopFree Crystal Pro Self Cleaning Cat Litter Box",
    ctaLabel: "Ver precio en Amazon",
  },

  CATGENIE_AI: {
    id: "catgenie-ai",
    badge: "🚿 Único Conectado al Agua y Desagüe",
    title: "CatGenie A.I. — Arenero Automático Lavable que Evacúa al Inodoro o Desagüe",
    subtitle:
      "Olvídate de comprar arena y tirar bolsas: usa gránulos permanentes lavables que el propio robot higieniza con agua y seca con aire caliente.",
    features: [
      "Se conecta a la toma de agua fría del baño o lavadora y evacúa los residuos licuados al desagüe",
      "Lava los gránulos con solución SaniSolution y los deja 100% secos con turbina de aire caliente",
      "Ideal para quienes buscan cero bolsas de basura y cero compra mensual de sacos de arena",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Bandeja abierta con gránulos lavables",
      noise: "42 dB durante lavado/secado",
      minWeight: "1.8 kg a 12 kg",
      wifi: "App CatGenie (2.4 GHz)",
    },
    queryES: "CatGenie arenero automatico lavable autolimpiable gatos",
    queryUS: "CatGenie A.I. Self Washing Self Flushing Cat Box",
    ctaLabel: "Ver en Amazon",
  },

  POPUR_X5_OPEN: {
    id: "popur-x5-open",
    badge: "📐 Bandeja Abierta + Cajón Externo Trasero",
    title: "Popur X5 — Arenero Automático de Bandeja Abierta con Brazo Volcador",
    subtitle:
      "Separa el cajón de desechos fuera de la zona donde pisa el gato, logrando que la bandeja no huela nunca a residuos acumulados.",
    features: [
      "Bandeja abierta de 51×41 cm que se inclina suavemente para cribar la arena y volcar el grumo atrás",
      "Cajón trasero hermético de 10 litros con tapa motorizada que solo se abre 3 segundos al depositar",
      "100% libre de riesgo de atrapamiento porque no existe cilindro cerrado donde el gato quede dentro",
    ],
    categoryType: "open-top",
    specs: {
      capacity: "Bandeja 51×41 cm / Cajón 10 L",
      noise: "36 dB",
      minWeight: "1.0 kg a 14 kg",
      wifi: "App Popur (2.4 GHz)",
    },
    queryES: "Popur X5 arenero autolimpiable abierto automatico gatos",
    queryUS: "Popur X5 Self Cleaning Cat Litter Box Open Top Automatic",
    ctaLabel: "Ver oferta en Amazon",
  },

  AIRROBO_SMART: {
    id: "airrobo-smart",
    badge: "⚡ Gran Capacidad 65L Económico",
    title: "AIRROBO / Tonepie T1 Pro — Arenero Autolimpiable 65L con Control por App",
    subtitle:
      "Alternativa económica con tambor integrado con el cajón de residuos para eliminar cualquier hueco de pellizco.",
    features: [
      "Estructura unificada tambor-cajón de 65 L: el gato nunca cruza piezas móviles separadas",
      "4 sensores de peso + radar de proximidad y ciclo ultra silencioso de 35.4 dB",
      "Compatible con arenas de bentonita, tofu y mixtas de grano inferior a 12 mm",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tambor 65 L / Cajón 9 L",
      noise: "35.4 dB",
      minWeight: "1.5 kg a 9 kg",
      wifi: "App WiFi 2.4 GHz",
    },
    queryES: "AIRROBO Tonepie arenero autolimpiable gatos automatico 65L",
    queryUS: "AIRROBO Self Cleaning Cat Litter Box Automatic 65L",
    ctaLabel: "Ver precio en Amazon",
  },

  ROLL_CLEAN_SEMI: {
    id: "roll-clean-semi",
    badge: "🔄 Mejor Semiautomático Económico (Sin Cables)",
    title: "Omega Paw Roll 'n Clean — Arenero Semiautomático por Giro Manual sin Electricidad",
    subtitle:
      "La opción precio variable en Amazon/$ que tamiza la arena en 10 segundos al girarlo hacia un lado sin motores ni enchufes.",
    features: [
      "Rejilla interna patentada que separa los grumos al inclinar el arenero y los deposita en la bandeja extraíble",
      "Funciona sin electricidad, ideal para gatitos pequeños (<1.5 kg), balcones o segundas residencias",
      "Reduce el consumo de arena aglomerante hasta un 40% respecto a la pala tradicional",
    ],
    categoryType: "litter-robot",
    specs: {
      capacity: "Tamaño Regular y Grande (Large)",
      noise: "0 dB (Sin motor eléctrico)",
      minWeight: "Apto desde gatitos recién destetados",
      wifi: "Manual (Sin cables)",
    },
    queryES: "Omega Paw Roll n Clean arenero autolimpiable gatos giro manual",
    queryUS: "Omega Paw Roll N Clean Self Cleaning Cat Litter Box Large",
    ctaLabel: "Ver oferta en Amazon",
  },

  LITTER_BENTONITA_ULTRA: {
    id: "litter-bentonita-ultra",
    badge: "🪨 #1 Arena Bentonita para Areneros Automáticos",
    title: "Arena de Bentonita Sódica Ultra-Aglomerante 99.9% Libre de Polvo (Grano Fino 1-2 mm)",
    subtitle:
      "Forma bolas compactas en 3 segundos que no se rompen al girar el tambor ni ensucian los sensores láser o infrarrojos.",
    features: [
      "Aglomeración instantánea extra dura: evita que los grumos húmedos se peguen a la goma del cilindro",
      "99.9% libre de polvo en suspensión para proteger los sensores ópticos y las vías respiratorias del gato",
      "Con carbón activado natural que bloquea el amoníaco dentro del cajón de residuos hasta 15 días",
    ],
    categoryType: "litter",
    queryES: "arena aglomerante gatos bentonita sin polvo carbon activado",
    queryUS: "Dr Elseys Ultra Boxiecat Pro Clumping Clay Cat Litter Dust Free",
    ctaLabel: "Ver arena en Amazon",
  },

  LITTER_TOFU_PELLETS: {
    id: "litter-tofu-pelleTS",
    badge: "🌱 #1 Arena de Tofu Corto (1.5 mm) Compatible",
    title: "Arena Vegetal de Tofu / Guisante en Micro-Pellets (1.5 mm) para Areneros Inteligentes",
    subtitle:
      "Micro-pellets cortos diseñados específicamente para pasar por las rejillas de Petkit, Neakasa, Catlink y Litter-Robot sin desperdicio.",
    features: [
      "Grano corto de 1.5 a 2 mm que atraviesa perfectamente el tamiz de los robots autolimpiables",
      "100% biodegradable, ligera, soluble en agua y cero polvo de sílice",
      "Absorción rápida en esponja que no deja huellas blancas en suelos oscuros ni sofás",
    ],
    categoryType: "litter",
    queryES: "arena tofu gatos aglomerante pellets finos arenero automatico",
    queryUS: "PIDAN PETKIT Tofu Cat Litter Clumping Flushable Automatic Litter Box",
    ctaLabel: "Ver arena de tofu en Amazon",
  },

  BAGS_DEODORIZER_PACK: {
    id: "bags-deodorizer-pack",
    badge: "🛍️ Pack Ahorro Consumibles Oficiales",
    title: "Pack de Bolsas de Recambio Ultra-Gruesas con Cordón + Recambios Desodorizantes N50",
    subtitle:
      "Bolsas de polietileno reforzado anti-desgarros y cubos neutralizadores de amoníaco para el cajón de residuos.",
    features: [
      "Plástico de alto micraje resistente a uñas y peso de hasta 10 kg de arena húmeda con cierre de cordón",
      "Bloques desodorizantes N50 / filtros de carbón activado que duran 30 días cada uno",
      "Disponibles en medidas compatibles con Petkit Pura Max/X, Neakasa M1, Litter-Robot y Catlink",
    ],
    categoryType: "bags-deodorizer",
    queryES: "bolsas recambio arenero autolimpiable PETKIT N50 desodorizante carbon",
    queryUS: "Automatic Cat Litter Box Liner Bags Drawstring PETKIT N50 Deodorizer",
    ctaLabel: "Ver pack de recambios en Amazon",
  },

  MAT_HONEYCOMB_XXL: {
    id: "mat-honeycomb-xxl",
    badge: "🐾 #1 Alfombrilla Atrapa-Arena Panal XXL",
    title: "Alfombrilla Panal EVA Doble Capa Impermeable XXL (90×60 cm) + Rampa Escalón",
    subtitle:
      "Atrapa el 95% de los granos que salen en las patas del gato al saltar del arenero inteligente y permite devolverlos al tambor.",
    features: [
      "Doble capa con celdas hexagonales de 10 mm: la arena cae al bolsillo inferior y se vacía como un sobre",
      "Base 100% impermeable a la orina y antideslizante para mantener nivelada la báscula del arenero",
      "Suave para las almohadillas del gato y lavable en segundos con aspirador o agua",
    ],
    categoryType: "mat-ramp",
    queryES: "alfombrilla arenero gatos doble capa panal impermeable XXL",
    queryUS: "Double Layer Honeycomb Cat Litter Trapping Mat Waterproof XXL",
    ctaLabel: "Ver alfombrilla en Amazon",
  },

  ENZYMATIC_CLEANER_PURIFIER: {
    id: "enzymatic-cleaner-purifier",
    badge: "🧪 Limpieza Enzimática & Purificador O3",
    title: "Limpiador Enzimático Eliminador de Orina Felina + Purificador Desodorizador USB",
    subtitle:
      "Descompone las moléculas de ácido úrico y amoníaco sin dañar la goma de silicona del tambor ni los sensores electrónicos.",
    features: [
      "Fórmula bio-enzimática sin lejía ni amoníaco (el amoníaco atrae al gato a orinar fuera)",
      "Purificador inteligente recargable por USB con iones negativos y sensor de presencia felina",
      "Elimina el 99% del olor del cajón de residuos incluso en verano y baños sin ventana",
    ],
    categoryType: "bags-deodorizer",
    queryES: "limpiador enzimatico orina gatos desodorizador inteligente arenero USB",
    queryUS: "Rocco Roxie Enzymatic Cat Urine Destroyer Smart Odor Eliminator Litter Box",
    ctaLabel: "Ver en Amazon",
  },

  FELIWAY_ADAPTATION_RAMP: {
    id: "feliway-adaptation-ramp",
    badge: "💜 Kit Adaptación Sin Estrés + Escalón Senior",
    title: "Difusor de Feromonas Felinas Calmantes + Escalón Rampa Antideslizante para Arenero",
    subtitle:
      "Acelera la aceptación del nuevo arenero inteligente en gatos miedosos y facilita el acceso a gatitos y gatos mayores con artrosis.",
    features: [
      "Feromonas sintéticas faciales felinas que transmiten seguridad en la habitación del nuevo arenero",
      "Escalón colector de arena de 15 cm de altura que reduce el impacto articular al entrar y salir",
      "Recomendado por etólogos felinos para hogares multi-gato y transiciones de arenero clásico a robot",
    ],
    categoryType: "mat-ramp",
    queryES: "Feliway Classic difusor feromonas gatos rampa escalon arenero automatico",
    queryUS: "FELIWAY Classic Cat Calming Pheromone Diffuser Litter Box Ramp Step",
    ctaLabel: "Ver kit de adaptación en Amazon",
  },

  SMART_FOUNTAIN_FEEDER: {
    id: "smart-fountain-feeder",
    badge: "💧 Ecosistema Salud Renal & Smart Pet",
    title: "Fuente de Agua Inteligente Acero Inoxidable 304 + Comedero Automático WiFi",
    subtitle:
      "El complemento esencial del arenero inteligente: multiplica la hidratación diaria de tu gato para prevenir cristales urinarios y cistitis.",
    features: [
      "Acero inoxidable grado médico (previene el acné felino) con cuádruple filtración de carbón y resina",
      "Bomba inalámbrica ultra-silenciosa (<25 dB) con alerta de nivel de agua y cambio de filtro en la App",
      "Sincroniza alimentación e hidratación con el monitoreo de visitas al arenero inteligente",
    ],
    categoryType: "smart-pet",
    queryES: "fuente agua gatos acero inoxidable inteligente PETKIT comedero automatico WiFi",
    queryUS: "PETKIT Eversweet Smart Cat Water Fountain Stainless Steel Automatic Feeder",
    ctaLabel: "Ver en Amazon",
  },

  LITTER_CABINET_UPS: {
    id: "litter-cabinet-ups",
    badge: "🛋️ Mueble Oculta-Arenero + Enchufe Smart WiFi",
    title: "Mueble Armario Ventilado para Arenero + Enchufe Inteligente WiFi con Medidor kWh",
    subtitle:
      "Integra tu estación felina en el salón y permite reiniciar el arenero a distancia desde el móvil si estás de viaje.",
    features: [
      "Enchufe inteligente WiFi: mide el consumo real (<1.5 kWh/mes) y permite hacer hard-reset remoto en vacaciones",
      "Mueble auxiliar con entrada lateral laberinto que frena la salida de arena y decora el salón",
      "Base rígida niveladora indispensable si colocas el arenero inteligente sobre alfombra o moqueta",
    ],
    categoryType: "smart-pet",
    queryES: "mueble arenero gatos grande armario enchufe inteligente WiFi medidor consumo",
    queryUS: "Large Cat Litter Box Enclosure Furniture Smart WiFi Plug Energy Monitor",
    ctaLabel: "Ver en Amazon",
  },
};

export interface ContextualAmazonSelection {
  sectionTitle: string;
  sectionSubtitle: string;
  products: [
    AmazonProductRecommendation,
    AmazonProductRecommendation,
    AmazonProductRecommendation,
  ];
  vsCompetitor?: AmazonProductRecommendation;
}

/**
 * Motor de inteligencia contextual para arenerosinteligentes.com:
 * Selecciona los 3 productos de Amazon más relevantes para cada una de las 268 páginas,
 * más el segundo contendiente cuando se trata de una comparativa "Modelo A vs Modelo B".
 */
export function getContextualAmazonProducts(
  slug: string,
  category: string,
  title: string
): ContextualAmazonSelection {
  const s = `${slug} ${category} ${title}`.toLowerCase();

  // Helper para detectar modelos específicos en reseñas o comparativas
  const detectModels = (): AmazonProductRecommendation[] => {
    const found: AmazonProductRecommendation[] = [];
    const add = (p: AmazonProductRecommendation) => {
      if (!found.some((x) => x.id === p.id)) found.push(p);
    };

    if (s.includes("purobot")) add(CATALOG.PETKIT_PUROBOT_ULTRA);
    if (s.includes("pura-max") || s.includes("pura max")) add(CATALOG.PETKIT_PURA_MAX_2);
    if (s.includes("pura-x") || s.includes("pura x")) add(CATALOG.PETKIT_PURA_X);
    if (s.includes("litter-robot") || s.includes("litter robot") || s.includes("whisker"))
      add(CATALOG.LITTER_ROBOT_4);
    if (s.includes("neakasa") || s.includes("open-top") || s.includes("abierto") || s.includes("petpivot"))
      add(CATALOG.NEAKASA_M1_OPEN);
    if (s.includes("baymax")) add(CATALOG.CATLINK_BAYMAX);
    if (s.includes("catlink") || s.includes("scooper")) add(CATALOG.CATLINK_SCOOPER_PRO);
    if (s.includes("meowant") || s.includes("sc01") || s.includes("sc02"))
      add(CATALOG.MEOWANT_MW_SC01);
    if (s.includes("scoopfree") || s.includes("petsafe") || s.includes("smartspin"))
      add(CATALOG.PETSAFE_SCOOPFREE);
    if (s.includes("catgenie") || s.includes("desague") || s.includes("lavable"))
      add(CATALOG.CATGENIE_AI);
    if (s.includes("popur")) add(CATALOG.POPUR_X5_OPEN);
    if (
      s.includes("airrobo") ||
      s.includes("tonepie") ||
      s.includes("els-pet") ||
      s.includes("petree") ||
      s.includes("homerun") ||
      s.includes("chillx")
    )
      add(CATALOG.AIRROBO_SMART);
    if (s.includes("semiautomatico") || s.includes("manual") || s.includes("roll"))
      add(CATALOG.ROLL_CLEAN_SEMI);

    return found;
  };

  const models = detectModels();

  // 1. Comparativas "A vs B"
  if (category === "comparativas" || s.includes("-vs-")) {
    if (s.includes("bentonita") && s.includes("tofu")) {
      return {
        sectionTitle: "Arenas y Equipos Recomendados para esta Comparativa en Amazon",
        sectionSubtitle:
          "Compara el precio y valoraciones actuales en Amazon de las arenas de bentonita y tofu compatibles con areneros automáticos.",
        products: [
          CATALOG.LITTER_BENTONITA_ULTRA,
          CATALOG.LITTER_TOFU_PELLETS,
          CATALOG.PETKIT_PURA_MAX_2,
        ],
        vsCompetitor: CATALOG.LITTER_TOFU_PELLETS,
      };
    }
    if (s.includes("desodorizador") || s.includes("n50") || s.includes("spray")) {
      return {
        sectionTitle: "Desodorizadores y Recambios Comparados en Amazon",
        sectionSubtitle:
          "Eliminadores de amoníaco y recambios oficiales compatibles con tu arenero inteligente.",
        products: [
          CATALOG.BAGS_DEODORIZER_PACK,
          CATALOG.ENZYMATIC_CLEANER_PURIFIER,
          CATALOG.PETKIT_PURA_MAX_2,
        ],
        vsCompetitor: CATALOG.ENZYMATIC_CLEANER_PURIFIER,
      };
    }
    if (s.includes("alfombrilla") || s.includes("rampa")) {
      return {
        sectionTitle: "Alfombrillas y Rampas Recolectoras Comparadas en Amazon",
        sectionSubtitle:
          "Mantén el suelo libre de granos de arena y facilita el acceso a tu gato.",
        products: [
          CATALOG.MAT_HONEYCOMB_XXL,
          CATALOG.FELIWAY_ADAPTATION_RAMP,
          CATALOG.NEAKASA_M1_OPEN,
        ],
        vsCompetitor: CATALOG.FELIWAY_ADAPTATION_RAMP,
      };
    }

    const p1 = models[0] || CATALOG.PETKIT_PURA_MAX_2;
    const p2 =
      models[1] ||
      (p1.id === CATALOG.PETKIT_PURA_MAX_2.id
        ? CATALOG.NEAKASA_M1_OPEN
        : CATALOG.PETKIT_PURA_MAX_2);
    return {
      sectionTitle: "Compara Precio y Ofertas Hoy en Amazon",
      sectionSubtitle:
        "Revisa la disponibilidad, opiniones verificadas y envío Prime de los modelos enfrentados y sus consumibles.",
      products: [p1, p2, CATALOG.LITTER_BENTONITA_ULTRA],
      vsCompetitor: p2,
    };
  }

  // 2. Reseñas de un modelo específico
  if (category === "resenas-areneros" && models.length > 0) {
    const main = models[0];
    return {
      sectionTitle: `Dónde Comprar el ${main.title.split("—")[0].trim()} y sus Accesorios en Amazon`,
      sectionSubtitle:
        "Enlace directo al modelo analizado junto con las bolsas, desodorizador y arena aglomerante recomendados para su tambor.",
      products: [main, CATALOG.BAGS_DEODORIZER_PACK, CATALOG.LITTER_BENTONITA_ULTRA],
    };
  }

  // 3. Arenas, tofu, bentonita, sílice, bolsas
  if (
    category === "arenas-y-consumibles" ||
    s.includes("arena") ||
    s.includes("bentonita") ||
    s.includes("tofu") ||
    s.includes("silice") ||
    s.includes("bolsas")
  ) {
    const first = s.includes("tofu") || s.includes("vegetal") || s.includes("maiz")
      ? CATALOG.LITTER_TOFU_PELLETS
      : s.includes("bolsa") || s.includes("recambio")
      ? CATALOG.BAGS_DEODORIZER_PACK
      : CATALOG.LITTER_BENTONITA_ULTRA;
    const second =
      first.id === CATALOG.LITTER_TOFU_PELLETS.id
        ? CATALOG.LITTER_BENTONITA_ULTRA
        : CATALOG.LITTER_TOFU_PELLETS;
    return {
      sectionTitle: "Mejores Arenas Aglomerantes y Consumibles para Arenero Automático",
      sectionSubtitle:
        "Arenas de aglomeración rápida en 3 segundos (99.9% libres de polvo) que no forman barro ni atascan el tamiz.",
      products: [first, second, CATALOG.BAGS_DEODORIZER_PACK],
    };
  }

  // 4. Gatos grandes, Maine Coon, Ragdoll o areneros abiertos
  if (
    s.includes("grande") ||
    s.includes("maine-coon") ||
    s.includes("ragdoll") ||
    s.includes("abierto") ||
    s.includes("gordo") ||
    s.includes("7-kg") ||
    s.includes("8-kg")
  ) {
    return {
      sectionTitle: "Mejores Areneros Inteligentes para Gatos Grandes (Maine Coon y +7 kg)",
      sectionSubtitle:
        "Modelos de bandeja abierta o cilindro de 76 litros donde los gatos de gran envergadura giran cómodamente.",
      products: [
        CATALOG.NEAKASA_M1_OPEN,
        CATALOG.PETKIT_PURA_MAX_2,
        CATALOG.MAT_HONEYCOMB_XXL,
      ],
    };
  }

  // 5. Adaptación, gatitos, gatos miedosos o senior/artrosis
  if (
    category === "adaptacion-y-comportamiento" ||
    s.includes("acostumbrar") ||
    s.includes("miedo") ||
    s.includes("gatito") ||
    s.includes("senior") ||
    s.includes("mayor") ||
    s.includes("artrosis")
  ) {
    return {
      sectionTitle: "Equipamiento Recomendado para una Adaptación Felina 100% Sin Estrés",
      sectionSubtitle:
        "Areneros abiertos sin claustrofobia, rampas de entrada baja y feromonas calmantes recomendadas por etólogos.",
      products: [
        CATALOG.NEAKASA_M1_OPEN,
        CATALOG.FELIWAY_ADAPTATION_RAMP,
        CATALOG.MEOWANT_MW_SC01,
      ],
    };
  }

  // 6. Limpieza, olores, amoníaco, carbón, desinfección
  if (
    category === "limpieza-y-olores" ||
    s.includes("olor") ||
    s.includes("limpiar") ||
    s.includes("amoniaco") ||
    s.includes("desodoriz") ||
    s.includes("carbon")
  ) {
    return {
      sectionTitle: "Kit Definitivo Contra Olores y Mantenimiento de Areneros Inteligentes",
      sectionSubtitle:
        "Limpiadores enzimáticos seguros para sensores, recambios N50, bolsas blindadas y areneros con sellado triple.",
      products: [
        CATALOG.ENZYMATIC_CLEANER_PURIFIER,
        CATALOG.BAGS_DEODORIZER_PACK,
        CATALOG.PETKIT_PURA_MAX_2,
      ],
    };
  }

  // 7. Salud urinaria, peso, cistitis, riñones, monitoreo App
  if (
    category === "salud-e-higiene-felina" ||
    s.includes("salud") ||
    s.includes("orina") ||
    s.includes("cistitis") ||
    s.includes("renal") ||
    s.includes("cristales") ||
    s.includes("diarrea")
  ) {
    return {
      sectionTitle: "Tecnología de Prevención Urinaria y Monitoreo de Salud Felina",
      sectionSubtitle:
        "Combina el registro inteligente de peso/visitas con una fuente de acero inoxidable para proteger los riñones de tu gato.",
      products: [
        CATALOG.PETKIT_PUROBOT_ULTRA,
        CATALOG.SMART_FOUNTAIN_FEEDER,
        CATALOG.CATLINK_SCOOPER_PRO,
      ],
    };
  }

  // 8. Configuración, sensores, WiFi, calibración y problemas técnicos
  if (
    category === "configuracion-y-problemas" ||
    s.includes("sensor") ||
    s.includes("error") ||
    s.includes("wifi") ||
    s.includes("calibrar") ||
    s.includes("peso")
  ) {
    return {
      sectionTitle: "Soluciones para Estabilidad, Sensores y Control Remoto WiFi",
      sectionSubtitle:
        "Enchufes inteligentes para reinicio remoto, alfombrillas niveladoras de báscula y los modelos con sensores más fiables.",
      products: [
        CATALOG.PETKIT_PURA_MAX_2,
        CATALOG.LITTER_CABINET_UPS,
        CATALOG.MAT_HONEYCOMB_XXL,
      ],
    };
  }

  // 9. Hogar, ubicación, ruido, muebles, vacaciones
  if (
    category === "hogar-y-ubicacion" ||
    s.includes("mueble") ||
    s.includes("ruido") ||
    s.includes("silencioso") ||
    s.includes("piso") ||
    s.includes("vacaciones")
  ) {
    return {
      sectionTitle: "Integración en Casa: Silencio Nocturno, Muebles y Autonomía en Viajes",
      sectionSubtitle:
        "Los areneros de menos de 35 dB, muebles oculta-arenero ventilados y accesorios para dejar a tu gato atendido.",
      products: [
        CATALOG.PETKIT_PURA_MAX_2,
        CATALOG.LITTER_CABINET_UPS,
        CATALOG.SMART_FOUNTAIN_FEEDER,
      ],
    };
  }

  // 10. Ecosistema Smart Pet (fuentes, comederos, purificadores, cámaras)
  if (
    category === "ecosistema-smart-pet" ||
    s.includes("fuente") ||
    s.includes("comedero") ||
    s.includes("purificador") ||
    s.includes("camara")
  ) {
    return {
      sectionTitle: "Ecosistema Smart Pet: Fuentes, Comederos WiFi y Cámaras IA Compatibles",
      sectionSubtitle:
        "Integra hidratación, alimentación por microchip y monitoreo inteligente con tu arenero automático desde Amazon.",
      products: [
        CATALOG.SMART_FOUNTAIN_FEEDER,
        CATALOG.PETKIT_PUROBOT_ULTRA,
        CATALOG.PETKIT_PURA_MAX_2,
      ],
    };
  }

  // 11. Repuestos, mantenimiento y reparación DIY
  if (
    category === "repuestos-y-reparacion-diy" ||
    s.includes("repuesto") ||
    s.includes("motor") ||
    s.includes("lona") ||
    s.includes("adaptador") ||
    s.includes("diy")
  ) {
    return {
      sectionTitle: "Repuestos Originales, Bolsas Compatibles y Kit de Mantenimiento DIY",
      sectionSubtitle:
        "Bolsas reforzadas, bloques desodorizantes N50, limpiadores enzimáticos y alfombrillas de recambio en Amazon.",
      products: [
        CATALOG.BAGS_DEODORIZER_PACK,
        CATALOG.ENZYMATIC_CLEANER_PURIFIER,
        CATALOG.MAT_HONEYCOMB_XXL,
      ],
    };
  }

  // 12. Economía, cálculo de ROI y ahorro felino
  if (
    category === "economia-y-ahorro-felino" ||
    s.includes("amortiza") ||
    s.includes("costo") ||
    s.includes("ahorro") ||
    s.includes("presupuesto") ||
    s.includes("barato")
  ) {
    return {
      sectionTitle: "Máxima Rentabilidad: Modelos Calidad-Precio y Packs de Ahorro en Amazon",
      sectionSubtitle:
        "Equipos con el menor costo por uso mensual y packs de consumibles compatibles para amortizar tu inversión antes.",
      products: [
        CATALOG.MEOWANT_MW_SC01,
        CATALOG.PETKIT_PURA_MAX_2,
        CATALOG.BAGS_DEODORIZER_PACK,
      ],
    };
  }

  // 13. Default / Rankings / Home / Smart Pet
  return {
    sectionTitle: "Top 3 Areneros Inteligentes Más Recomendados en Amazon (Calidad, Seguridad y 0 Olores)",
    sectionSubtitle:
      "Los 3 modelos líderes en satisfacción por su seguridad xSecure, facilidad de limpieza y disponibilidad de recambios en Amazon.",
    products: [
      CATALOG.PETKIT_PURA_MAX_2,
      CATALOG.NEAKASA_M1_OPEN,
      CATALOG.MEOWANT_MW_SC01,
    ],
  };
}
