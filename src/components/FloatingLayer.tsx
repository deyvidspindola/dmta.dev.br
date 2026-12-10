"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site, whatsappUrl } from "@/content/site";

const CONSENT_KEY = "dmta-consentimento";
export const OPEN_PRIVACY_EVENT = "dmta:abrir-privacidade";
const CONSENT_EVENT = "dmta:consentimento";

type Consent = "aceito" | "recusado";

// Navegação privada sem localStorage: a escolha vale só enquanto a página estiver aberta.
let memoryConsent: Consent | null = null;

function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    if (v === "aceito" || v === "recusado") return v;
  } catch {
    /* sem armazenamento */
  }
  return memoryConsent;
}
function subscribeConsent(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CONSENT_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CONSENT_EVENT, cb);
  };
}
function saveConsent(value: Consent) {
  memoryConsent = value;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* fica só na memória */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean;
};

/** Carrega o Google Analytics 4. Só é chamado depois do aceite. */
function loadAnalytics() {
  const w = window as unknown as GtagWindow;
  w[`ga-disable-${site.gaId}`] = false;
  if (w.gtag) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // O gtag.js espera o objeto arguments, não um array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", site.gaId);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.gaId}`;
  document.head.appendChild(script);
}

/** Interrompe a coleta e apaga os cookies do Google Analytics. */
function stopAnalytics() {
  (window as unknown as GtagWindow)[`ga-disable-${site.gaId}`] = true;
  const host = location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-3).join(".")}`];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/**
 * Camada fixa no rodapé da tela: botão de WhatsApp e aviso de privacidade.
 * Ficam juntos para que o botão suba quando o aviso estiver aberto, sem sobrepor.
 */
export function FloatingLayer() {
  const [showButton, setShowButton] = useState(false);
  // No HTML estático o aviso não aparece ("server"); no navegador, aparece até o visitante escolher.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => "server" as const);
  const showNotice = consent === null;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // O botão aparece depois da primeira tela e some quando o bloco de contato está visível.
    const hero = document.getElementById("inicio");
    const contact = document.getElementById("contato");
    let pastHero = false;
    let atContact = false;
    const update = () => setShowButton(pastHero && !atContact);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        if (e.target === contact) atContact = e.isIntersecting;
      }
      update();
    }, { threshold: 0 });
    if (hero) io.observe(hero);
    if (contact) io.observe(contact);

    const openPrivacy = () => dialogRef.current?.showModal();
    window.addEventListener(OPEN_PRIVACY_EVENT, openPrivacy);
    return () => {
      io.disconnect();
      window.removeEventListener(OPEN_PRIVACY_EVENT, openPrivacy);
    };
  }, []);

  useEffect(() => {
    if (consent === "aceito") loadAnalytics();
  }, [consent]);

  const accept = () => saveConsent("aceito");
  const reject = () => {
    saveConsent("recusado");
    stopAnalytics();
  };

  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar pelo WhatsApp (abre em nova aba)"
        tabIndex={showButton ? 0 : -1}
        aria-hidden={!showButton}
        className={`group fixed right-4 z-50 flex items-center rounded-full bg-[#25D366] p-4 text-white shadow-[0_12px_30px_-8px_rgba(34,43,37,0.45)] transition-[transform,opacity,bottom] duration-300 ease-out hover:bg-[#1fb95a] md:right-6 ${
          showNotice ? "bottom-[calc(var(--notice-h,0px)+1rem)] md:bottom-6" : "bottom-4 md:bottom-6"
        } ${showButton ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <WhatsAppIcon className="size-7" />
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold transition-[max-width,margin] duration-300 ease-out group-hover:ml-3 group-hover:max-w-40 group-focus-visible:ml-3 group-focus-visible:max-w-40 md:inline-block">
          Fale com a DMTA
        </span>
      </a>

      {showNotice && (
        <NoticeBanner
          onAccept={accept}
          onReject={reject}
          onMore={() => dialogRef.current?.showModal()}
        />
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="titulo-privacidade"
        className="m-auto max-h-[85dvh] w-[min(640px,calc(100%-2rem))] overflow-y-auto rounded-[22px] bg-white p-0 text-ink backdrop:bg-ink/40 backdrop:backdrop-blur-sm"
      >
        <div className="p-6 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <h2 id="titulo-privacidade" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">
              Privacidade e cookies
            </h2>
            <form method="dialog">
              <button
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sage text-xl"
                aria-label="Fechar"
              >
                ×
              </button>
            </form>
          </div>
          <div className="mt-6 grid gap-5 text-[16px] leading-relaxed text-ink-soft [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink">
            <section>
              <h3>Cookies e estatísticas de visita</h3>
              <p>
                Usamos o Google Analytics, serviço do Google, para saber quantas pessoas visitam o
                site, de onde vêm e quais seções leem. Ele só é ativado se você aceitar e, nesse
                caso, grava cookies no seu navegador (os que começam com <code>_ga</code>). Os
                dados são vistos de forma agregada, sem identificar você, e o Google os trata
                conforme a própria política de privacidade. Não usamos cookies de publicidade.
              </p>
              <p className="mt-3">
                Sua escolha fica guardada no seu navegador, para o aviso não aparecer de novo.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[16px] bg-sage p-4">
                <p className="mr-auto text-[15px] text-ink">
                  Estatísticas de visita:{" "}
                  <strong className="font-semibold">
                    {consent === "aceito" ? "permitidas" : "desativadas"}
                  </strong>
                </p>
                {consent === "aceito" ? (
                  <button
                    type="button"
                    onClick={reject}
                    className="min-h-11 rounded-full border-[1.5px] border-ink px-5 py-2 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    Desativar
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={accept}
                    className="min-h-11 rounded-full bg-ink px-5 py-2 text-[15px] font-semibold text-white transition-colors hover:bg-[#2f3a33]"
                  >
                    Permitir
                  </button>
                )}
              </div>
            </section>
            <section>
              <h3>Contato pelo WhatsApp e por e-mail</h3>
              <p>
                Os botões de WhatsApp abrem o aplicativo ou o site do WhatsApp, serviço da Meta, que
                tem a própria política de privacidade. O formulário de orçamento não envia nada a um
                servidor: ele só abre o WhatsApp com a mensagem pronta, e o pedido chega quando você
                a envia. Os dados que você mandar na conversa ou por e-mail são usados apenas para
                responder e preparar uma proposta.
              </p>
            </section>
            <section>
              <h3>Seus direitos</h3>
              <p>
                Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso,
                correção ou exclusão dos seus dados. Escreva para{" "}
                <a className="font-medium text-ink underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </section>
            <p className="text-sm">
              Responsável: {site.legalName}, CNPJ {site.cnpj}.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}

function NoticeBanner({
  onAccept,
  onReject,
  onMore,
}: {
  onAccept: () => void;
  onReject: () => void;
  onMore: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Expõe a altura do aviso para o botão do WhatsApp subir acima dele no celular.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () =>
      document.documentElement.style.setProperty("--notice-h", `${el.offsetHeight + 8}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty("--notice-h");
    };
  }, []);

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Aviso de privacidade"
      className="notice-in fixed inset-x-2 bottom-2 z-40 rounded-[18px] border border-line bg-white p-5 shadow-[0_20px_50px_-20px_rgba(34,43,37,0.45)] md:inset-x-auto md:bottom-6 md:left-6 md:max-w-[420px]"
    >
      <p className="text-[15px] leading-relaxed">
        <strong className="font-semibold">Podemos contar sua visita?</strong> Com sua permissão,
        usamos cookies do Google Analytics para entender como o site é usado. Sem publicidade.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onAccept}
          className="min-h-11 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2f3a33]"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={onReject}
          className="min-h-11 rounded-full border-[1.5px] border-ink px-5 py-2 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={onMore}
          className="min-h-11 px-2 text-[15px] font-semibold underline decoration-lime decoration-2 underline-offset-[6px] hover:decoration-ink"
        >
          Política de privacidade
        </button>
      </div>
    </div>
  );
}
