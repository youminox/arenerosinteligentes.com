"use client";

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type FormEvent,
} from "react";
import {
  CHAT_ENDPOINT_PUBLIC,
  OPEN_CHAT_EVENT,
  getVisitor,
  trackClick,
} from "@/lib/client-constants";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

const STORAGE_SESSION_KEY = "ai_chat_session";
const STORAGE_MESSAGES_KEY = "ai_chat_messages";
const STORAGE_TEASER_KEY = "ai_chat_teaser";

export interface ChatArticleCard {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  url: string;
  image: string;
  readTime: string;
  excerpt: string;
}

export interface ChatAmazonProductCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  urlES: string;
  urlUS: string;
  asin?: string | null;
  image?: string | null;
  priceDisplay?: string | null;
  listPriceDisplay?: string | null;
  savingsPercentage?: number | null;
  inStock?: boolean;
  isOutOfStock?: boolean;
  availabilityMessage?: string | null;
  fetchedAt?: string | null;
  live?: boolean;
  ctaLabel?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendedArticles?: ChatArticleCard[];
  recommendedProducts?: ChatAmazonProductCard[];
  suggestedOptions?: string[];
  createdAt: string;
}

const INITIAL_QUICK_OPTIONS = [
  "🏆 ¿Qué arenero inteligente me recomiendas comprar en Amazon?",
  "🐈 Tengo un gato grande (Maine Coon / +6 kg), ¿cuál le cabe?",
  "🐾 Tengo 2 o 3 gatos en casa, ¿qué modelo aguanta mejor?",
  "🪨 ¿Cuál es la mejor arena aglomerante (bentonita vs tofu)?",
  "😿 Mi gato tiene miedo al arenero automático, ¿cómo lo adapto?",
  "⚠️ Mi arenero da error de sensor de peso o no gira el tambor",
];

const DEFAULT_WELCOME =
  "¡Hola! 🐱 Soy tu Asesor Felino IA de ArenerosInteligentes.com. Cuéntame cuántos gatos tienes, cuánto pesan o tu presupuesto y te recomiendo el arenero autolimpiable, arena o accesorio ideal en Amazon, además de resolver cualquier duda técnica de nuestras 250 guías.";

export default function ArenerosChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [showTeaser, setShowTeaser] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [welcomeMessage, setWelcomeMessage] = useState(DEFAULT_WELCOME);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pendingPromptRef = useRef<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    try {
      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) setSessionId(savedSession);

      const savedMessages = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // ignore
    }

    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!sessionStorage.getItem(STORAGE_TEASER_KEY)) {
        t1 = setTimeout(() => {
          setShowTeaser(true);
          sessionStorage.setItem(STORAGE_TEASER_KEY, "1");
          t2 = setTimeout(() => setShowTeaser(false), 9000);
        }, 10000);
      }
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT_PUBLIC, { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.is_enabled === "boolean") {
          setIsEnabled(data.is_enabled);
        }
        if (data?.welcome_message) {
          setWelcomeMessage(data.welcome_message);
        }
      })
      .catch(() => {});

    return () => {
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }, [messages, isOpen, isLoading]);

  const persistMessages = useCallback(
    (nextMessages: ChatMessage[], nextSessionId?: string | null) => {
      setMessages(nextMessages);
      try {
        localStorage.setItem(
          STORAGE_MESSAGES_KEY,
          JSON.stringify(nextMessages.slice(-24))
        );
        if (nextSessionId) {
          localStorage.setItem(STORAGE_SESSION_KEY, nextSessionId);
        }
      } catch {
        // ignore
      }
    },
    []
  );

  const sendMessage = useCallback(
    async (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed || isLoading) return;

      const userMsg: ChatMessage = {
        id: "u-" + Date.now(),
        role: "user",
        content: trimmed,
        createdAt: new Date().toISOString(),
      };

      const updatedWithUser = [...messages, userMsg];
      persistMessages(updatedWithUser, sessionId);
      setInput("");
      setIsLoading(true);

      try {
        const historyPayload = updatedWithUser.slice(-8).map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const res = await fetch(CHAT_ENDPOINT_PUBLIC, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "chat",
            session_id: sessionId,
            visitor_id: getVisitor(),
            region,
            message: trimmed,
            history: historyPayload.slice(0, -1),
            page_url:
              typeof window !== "undefined"
                ? window.location.href
                : "https://arenerosinteligentes.com/",
            user_agent:
              typeof navigator !== "undefined" ? navigator.userAgent : "",
          }),
        });

        const data = await res.json();
        const newSessId = data.session_id || sessionId;
        if (newSessId && newSessId !== sessionId) {
          setSessionId(newSessId);
        }

        const assistantMsg: ChatMessage = {
          id: "a-" + Date.now(),
          role: "assistant",
          content:
            data.reply ||
            "Te recomiendo explorar nuestro ranking de [Mejores Areneros Inteligentes Calidad-Precio](https://arenerosinteligentes.com/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/).",
          recommendedArticles: Array.isArray(data.recommended_articles)
            ? data.recommended_articles
            : [],
          recommendedProducts: Array.isArray(data.recommended_products)
            ? data.recommended_products
            : [],
          suggestedOptions: Array.isArray(data.suggested_options)
            ? data.suggested_options
            : [],
          createdAt: new Date().toISOString(),
        };

        persistMessages([...updatedWithUser, assistantMsg], newSessId);
      } catch {
        const fallbackMsg: ChatMessage = {
          id: "a-err-" + Date.now(),
          role: "assistant",
          content:
            "Hubo una breve demora en la conexión. Puedes ver nuestra comparativa principal en [Mejores Areneros Inteligentes Calidad-Precio](https://arenerosinteligentes.com/mejores-areneros/mejores-areneros-inteligentes-calidad-precio/).",
          suggestedOptions: ["Intentar de nuevo"],
          createdAt: new Date().toISOString(),
        };
        persistMessages([...updatedWithUser, fallbackMsg], sessionId);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, persistMessages, region, sessionId]
  );

  useEffect(() => {
    const handleOpenEvent = (ev: Event) => {
      const customEv = ev as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      setShowTeaser(false);
      if (customEv.detail?.prompt) {
        pendingPromptRef.current = customEv.detail.prompt;
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
  }, []);

  useEffect(() => {
    if (isOpen && pendingPromptRef.current && !isLoading) {
      const p = pendingPromptRef.current;
      pendingPromptRef.current = null;
      sendMessage(p);
    }
  }, [isOpen, isLoading, sendMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([]);
    setSessionId(null);
    try {
      localStorage.removeItem(STORAGE_MESSAGES_KEY);
      localStorage.removeItem(STORAGE_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const toLocalOrFullHref = (url: string) => {
    if (url.startsWith("https://arenerosinteligentes.com")) {
      return url.replace("https://arenerosinteligentes.com", "") || "/";
    }
    return url;
  };

  const renderFormattedContent = (text: string) => {
    return text.split("\n").map((line, li) => {
      if (!line.trim()) return <div key={li} className="h-2" />;
      const parts = line.split(
        /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*)/g
      );
      const bullet = /^\s*[-•]\s+/.test(line);
      return (
        <p
          key={li}
          className={`mb-1.5 leading-relaxed last:mb-0 ${bullet ? "pl-3" : ""}`}
        >
          {parts.map((part, i) => {
            const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
            if (linkMatch) {
              const label = linkMatch[1];
              const rawUrl = linkMatch[2];
              const isAmazon = /amazon\.(es|com)/i.test(rawUrl);
              const href = isAmazon ? rawUrl : toLocalOrFullHref(rawUrl);
              return (
                <a
                  key={i}
                  href={href}
                  target={isAmazon ? "_blank" : undefined}
                  rel={
                    isAmazon
                      ? "nofollow sponsored noopener noreferrer"
                      : undefined
                  }
                  onClick={() =>
                    trackClick(isAmazon ? "chat-amazon-link" : "chat-guide-link", {
                      session_id: sessionId,
                      article_title: label,
                      category: isAmazon ? "amazon" : "guide",
                      target_url: rawUrl,
                    })
                  }
                  className={
                    isAmazon
                      ? "inline-flex items-center gap-1 rounded-md bg-amber-400/25 px-1.5 py-0.5 font-extrabold text-amber-950 underline decoration-amber-500 decoration-2 underline-offset-2 hover:bg-amber-400/40"
                      : "font-bold text-[#007CBC] underline decoration-[#8CC63F] decoration-2 underline-offset-2"
                  }
                >
                  {isAmazon ? `🛒 ${label} ↗` : label}
                </a>
              );
            }
            const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
            if (boldMatch) return <strong key={i}>{boldMatch[1]}</strong>;
            return (
              <span key={i}>
                {bullet && i === 0 ? part.replace(/^\s*[-•]\s+/, "• ") : part}
              </span>
            );
          })}
        </p>
      );
    });
  };

  if (!isEnabled) return null;
  const lastMsg = messages[messages.length - 1];
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <div className="fixed bottom-[88px] right-4 z-50 flex flex-col items-end md:bottom-6 md:right-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Asesor Felino IA ArenerosInteligentes.com"
          className="mb-3 flex h-[600px] max-h-[80vh] w-[calc(100vw-1.75rem)] flex-col overflow-hidden rounded-3xl border border-[#D7E4EC] bg-white shadow-2xl sm:w-[420px]"
        >
          {/* Cabecera */}
          <div
            className="flex shrink-0 items-center justify-between gap-2 px-4 py-3.5 text-white"
            style={{
              background:
                "linear-gradient(135deg, #053452 0%, #0b1820 52%, #7a1f3d 100%)",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/15 text-xl"
                aria-hidden
              >
                🐱
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0b1820] bg-[#8CC63F]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-display text-[15px] font-extrabold leading-tight">
                    Asesor Felino IA
                  </p>
                  <span className="inline-flex items-center whitespace-nowrap shrink-0 leading-none text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EFFBC4] text-[#142600]">
                    En línea
                  </span>
                </div>
                <p className="text-[11px] text-white/80 truncate mt-0.5">
                  250 Guías + Recomendador {storeName}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <div className="hidden sm:flex items-center rounded-full bg-white/10 p-0.5 text-[10px] font-bold mr-1">
                <button
                  type="button"
                  onClick={() => setRegion("ES")}
                  className={`px-1.5 py-0.5 rounded-full cursor-pointer ${
                    region === "ES" ? "bg-amber-400 text-slate-950" : "text-white/80"
                  }`}
                >
                  🇪🇸 ES
                </button>
                <button
                  type="button"
                  onClick={() => setRegion("US")}
                  className={`px-1.5 py-0.5 rounded-full cursor-pointer ${
                    region === "US" ? "bg-amber-400 text-slate-950" : "text-white/80"
                  }`}
                >
                  🇺🇸 US
                </button>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  className="rounded-full px-2 py-1 text-xs text-white/85 hover:bg-white/15 cursor-pointer"
                >
                  Reiniciar
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Cerrar chat"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Cuerpo de mensajes */}
          <div
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-[#F6FAFC] p-4 text-[13.5px] text-[#12232E]"
            data-lenis-prevent
          >
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-[#E3EEF4] bg-white px-3.5 py-2.5 shadow-sm">
              {renderFormattedContent(welcomeMessage)}
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {INITIAL_QUICK_OPTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-2xl border border-[#0093DD]/30 bg-white px-3 py-1.5 text-left text-xs font-semibold text-[#007CBC] hover:bg-[#EDF7FD] transition cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className="space-y-2">
                <div
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                      m.role === "user"
                        ? "rounded-tr-sm bg-[#0093DD] text-white"
                        : "rounded-tl-sm border border-[#E3EEF4] bg-white"
                    }`}
                  >
                    {m.role === "user"
                      ? m.content
                      : renderFormattedContent(m.content)}
                  </div>
                </div>

                {/* Tarjetas de Productos Amazon recomendados por la IA */}
                {m.role === "assistant" &&
                  m.recommendedProducts &&
                  m.recommendedProducts.length > 0 && (
                    <div className="space-y-2 pl-1">
                      {m.recommendedProducts.map((prod) => {
                        const prodUrl = region === "ES" ? prod.urlES : prod.urlUS;
                        const showLiveES =
                          region === "ES" && Boolean(prod.priceDisplay);
                        const ctaText =
                          region === "ES" && prod.ctaLabel
                            ? prod.ctaLabel
                            : `Ver oferta hoy en ${storeName}`;
                        return (
                          <div
                            key={prod.id}
                            className="rounded-2xl border-2 border-amber-400/80 bg-gradient-to-br from-[#fffdf7] to-[#fef5dc] p-3 shadow-sm"
                          >
                            <div className="flex items-start gap-2.5">
                              {prod.image && (
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-200/80 bg-white p-1.5">
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={prod.image}
                                    alt={prod.title}
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => {
                                      const parent = e.currentTarget.parentElement;
                                      if (parent) parent.style.display = "none";
                                    }}
                                    className="h-full w-full object-contain"
                                  />
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <span className="inline-block rounded-full bg-amber-400/30 px-2 py-0.5 text-[10px] font-extrabold text-amber-950">
                                  {prod.badge}
                                </span>
                                <p className="mt-1 font-display text-xs font-extrabold text-slate-900 leading-snug">
                                  {prod.title}
                                </p>
                                {showLiveES && (
                                  <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                                    <span className="font-display text-sm font-extrabold text-slate-950">
                                      {prod.priceDisplay}
                                    </span>
                                    {prod.listPriceDisplay &&
                                      prod.listPriceDisplay !==
                                        prod.priceDisplay && (
                                        <span className="text-[10px] text-slate-400 line-through">
                                          {prod.listPriceDisplay}
                                        </span>
                                      )}
                                    {typeof prod.savingsPercentage ===
                                      "number" &&
                                      prod.savingsPercentage > 0 && (
                                        <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                                          -{prod.savingsPercentage}%
                                        </span>
                                      )}
                                  </div>
                                )}
                                {region === "ES" && prod.isOutOfStock ? (
                                  <p className="mt-0.5 text-[10px] font-extrabold text-amber-800">
                                    ⚠ Temporalmente sin stock
                                  </p>
                                ) : region === "ES" && prod.inStock ? (
                                  <p className="mt-0.5 text-[10px] font-bold text-emerald-700">
                                    ✓ En stock en Amazon.es
                                  </p>
                                ) : null}
                                <p className="mt-0.5 text-[11px] text-slate-600 line-clamp-2">
                                  {prod.subtitle}
                                </p>
                              </div>
                            </div>
                            <a
                              href={prodUrl}
                              target="_blank"
                              rel="nofollow sponsored noopener noreferrer"
                              onClick={() =>
                                trackClick("chat-product-card", {
                                  session_id: sessionId,
                                  article_slug: prod.asin || prod.id,
                                  article_title: prod.title,
                                  category: "amazon",
                                  target_url: prodUrl,
                                })
                              }
                              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 transition"
                            >
                              <span>🛒 {ctaText}</span>
                              <span>↗</span>
                            </a>
                            {showLiveES && (
                              <p className="mt-1 text-center text-[9px] text-slate-500">
                                Precio en Amazon.es sujeto a cambios.
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                {/* Tarjetas de Artículos recomendados */}
                {m.role === "assistant" &&
                  m.recommendedArticles &&
                  m.recommendedArticles.length > 0 && (
                    <div className="space-y-1.5 pl-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        📚 Guías recomendadas en ArenerosInteligentes.com:
                      </p>
                      {m.recommendedArticles.map((art) => (
                        <a
                          key={art.slug}
                          href={toLocalOrFullHref(art.url)}
                          onClick={() =>
                            trackClick("chat-article-card", {
                              session_id: sessionId,
                              article_slug: art.slug,
                              article_title: art.title,
                              category: art.category,
                              target_url: art.url,
                            })
                          }
                          className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs hover:border-[#0093DD] hover:bg-sky-50/50 transition"
                        >
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-[#007CBC]">
                              {art.categoryName}
                            </span>
                            <p className="font-bold text-slate-900 truncate">
                              {art.title}
                            </p>
                          </div>
                          <span className="shrink-0 font-bold text-[#0093DD]">
                            Leer →
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-1.5 px-2 py-1" aria-label="Escribiendo">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-2 w-2 animate-bounce rounded-full bg-[#8CC63F]"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            )}

            {!isLoading &&
              lastMsg?.role === "assistant" &&
              lastMsg.suggestedOptions &&
              lastMsg.suggestedOptions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lastMsg.suggestedOptions.map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => sendMessage(o)}
                      className="rounded-full border border-[#0093DD]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#007CBC] hover:bg-[#EDF7FD] cursor-pointer"
                    >
                      {o}
                    </button>
                  ))}
                </div>
              )}
            <div ref={messagesEndRef} />
          </div>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 gap-2 border-t border-[#E3EEF4] bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Tengo 2 gatos de 5 kg, ¿qué arenero compro?…"
              maxLength={500}
              className="min-w-0 flex-1 rounded-full border border-[#D7E4EC] px-4 py-2.5 text-sm outline-none focus:border-[#0093DD]"
              aria-label="Tu pregunta"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0093DD] text-white disabled:opacity-40 cursor-pointer"
              aria-label="Enviar"
            >
              ➤
            </button>
          </form>
          <p className="shrink-0 bg-white px-4 pb-2 text-center text-[10px] text-[#5A6B78]">
            Asesor técnico & etológico IA. No reemplaza la consulta con un veterinario.
          </p>
        </div>
      )}

      {!isOpen && showTeaser && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            setShowTeaser(false);
          }}
          className="mb-3 max-w-[260px] rounded-2xl rounded-br-sm border border-[#D7E4EC] bg-white px-4 py-3 text-left text-xs shadow-xl cursor-pointer"
        >
          <span className="font-bold text-[#12232E] block">
            🐱 ¿Qué arenero inteligente elegir?
          </span>
          <span className="mt-0.5 block text-[#5A6B78]">
            Dime el peso de tu gato y te recomiendo el modelo ideal en Amazon.
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          setIsOpen((o) => !o);
          setShowTeaser(false);
        }}
        aria-label={isOpen ? "Cerrar asesor virtual" : "Abrir asesor virtual"}
        className="group relative flex h-14 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0093DD] via-[#007CBC] to-[#7A1F3D] px-5 text-white shadow-[0_18px_40px_-12px_rgba(0,147,221,0.85)] transition hover:scale-105 cursor-pointer"
      >
        <span className="text-xl" aria-hidden>
          🐱
        </span>
        <span className="font-display text-sm font-extrabold">
          {isOpen ? "Cerrar" : "Asesor Felino IA"}
        </span>
        <span className="h-2.5 w-2.5 rounded-full bg-[#8CC63F] animate-pulse" />
      </button>
    </div>
  );
}
