import { site } from "@/content/site";

const words = "O site que faz o cliente chamar você.".split(" ");
// Quebras do desktop seguem o mockup aprovado (Direção E): "O site que faz o / cliente chamar / você."
const desktopBreakAfter = new Set([4, 6]);
const highlight = 6;

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-inicio" className="px-2.5 md:px-6">
      <div className="relative mx-auto max-w-[1392px] overflow-hidden rounded-[22px] bg-sage px-5 pt-9 md:rounded-[28px] md:px-14 md:pt-16 lg:min-h-[780px]">
        <p className="intro-fade inline-flex items-center gap-2.5 text-sm font-medium">
          <i className="size-2.5 bg-lime outline outline-1 outline-ink" aria-hidden="true" />
          Sites, landing pages e sistemas · {site.city}, {site.region}
        </p>

        <h1
          id="titulo-inicio"
          className="relative z-10 mt-5 text-[clamp(3.1rem,15vw,6rem)] font-bold leading-[0.88] tracking-[-0.055em] md:mt-7 md:text-[clamp(4.5rem,8.9vw,8rem)]"
        >
          {words.map((w, i) => (
            <span key={i}>
              <span
                className={`intro-line inline-block ${
                  i === highlight
                    ? "bg-[linear-gradient(transparent_70%,var(--color-lime)_70%,var(--color-lime)_94%,transparent_94%)]"
                    : ""
                }`}
                style={{ "--i": i } as React.CSSProperties}
              >
                {w}
              </span>{" "}
              {desktopBreakAfter.has(i) && <br className="hidden lg:block" />}
            </span>
          ))}
        </h1>

        <div className="intro-fade relative z-10 lg:max-w-[50%] lg:pb-20">
          <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed md:mt-8 md:text-[20px]">
            A DMTA cria sites e landing pages pensados para gerar contatos: WhatsApp a um toque,
            formulário de orçamento e página rápida para aparecer no Google.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-8">
            <a
              href="#contato"
              className="group inline-flex min-h-12 items-center justify-between gap-4 rounded-full border-[1.5px] border-ink bg-lime px-7 py-4 text-base font-semibold transition-colors hover:bg-lime-deep sm:justify-center"
            >
              Quero um orçamento
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#trabalhos"
              className="inline-flex min-h-12 items-center justify-center rounded-full border-[1.5px] border-ink px-7 py-4 text-base font-semibold transition-colors hover:bg-white"
            >
              Ver trabalhos
            </a>
            <p className="text-center text-sm text-ink-soft sm:max-w-[180px] sm:text-left">
              Primeira conversa sem compromisso.
            </p>
          </div>
        </div>

        <Devices />
      </div>
    </section>
  );
}

/** Composição decorativa com dois trabalhos reais da DMTA. */
function Devices() {
  return (
    <div
      aria-hidden="true"
      className="intro-frame pointer-events-none relative mx-auto mt-10 aspect-[620/520] w-full max-w-[620px] md:mt-14 lg:absolute lg:bottom-0 lg:right-14 lg:mt-0 lg:w-[min(43vw,620px)]"
    >
      <div className="absolute bottom-0 right-0 w-[87%] overflow-hidden rounded-t-[14px] border border-line bg-white shadow-[0_40px_80px_-40px_rgba(34,43,37,0.55)]">
        <div className="flex h-[34px] items-center gap-[7px] border-b border-line px-3.5">
          <i className="size-[9px] rounded-full bg-line" />
          <i className="size-[9px] rounded-full bg-line" />
          <i className="size-[9px] rounded-full bg-line" />
          <span className="ml-2.5 rounded-[5px] bg-sage px-2.5 py-0.5 text-[11px] text-ink-soft">
            empregapaulinia.com.br
          </span>
        </div>
        <img
          src="/images/projetos/emprega-paulinia-1240.webp"
          srcSet="/images/projetos/emprega-paulinia-640.webp 640w, /images/projetos/emprega-paulinia-1240.webp 1240w"
          sizes="(min-width: 1024px) 540px, 87vw"
          width={1240}
          height={706}
          alt=""
          fetchPriority="high"
          className="block w-full"
        />
      </div>
      <Phone />
      <span className="absolute left-[19%] top-[8%] z-20 flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3 py-1.5 text-xs font-semibold md:px-4 md:py-2 md:text-[13px]">
        <i className="size-2 rounded-full bg-[#25D366]" />
        Nova conversa no WhatsApp
      </span>
    </div>
  );
}

/**
 * Celular com a página do Marquei. Medidas em cqw (largura do próprio aparelho),
 * para manter a proporção de 19,5:9 em qualquer tamanho de tela.
 */
function Phone() {
  return (
    <div className="@container absolute bottom-[3%] left-0 z-10 w-[28%]">
      {/* Botões laterais: silencioso e volume à esquerda, ligar à direita. */}
      <span className="absolute -left-[1.2cqw] top-[30cqw] h-[9cqw] w-[1.6cqw] rounded-l-[1cqw] bg-[#2c362f]" />
      <span className="absolute -left-[1.2cqw] top-[46cqw] h-[17cqw] w-[1.6cqw] rounded-l-[1cqw] bg-[#2c362f]" />
      <span className="absolute -left-[1.2cqw] top-[67cqw] h-[17cqw] w-[1.6cqw] rounded-l-[1cqw] bg-[#2c362f]" />
      <span className="absolute -right-[1.2cqw] top-[52cqw] h-[26cqw] w-[1.6cqw] rounded-r-[1cqw] bg-[#2c362f]" />

      <div className="relative rounded-[16cqw] bg-ink p-[3.2cqw] shadow-[0_40px_70px_-30px_rgba(34,43,37,0.7),inset_0_0_0_0.8cqw_#3a453d]">
        <div className="relative overflow-hidden rounded-[13cqw] bg-[#25123f]">
          {/* Barra de status com a ilha da câmera. */}
          <div className="relative flex h-[11.5cqw] items-center justify-between px-[8cqw] text-[3.4cqw] font-semibold text-white">
            <span>9:41</span>
            <span className="absolute left-1/2 top-[2.4cqw] h-[7.6cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black" />
            <span className="flex items-center gap-[1.4cqw]">
              <svg viewBox="0 0 18 12" className="h-[2.8cqw] w-auto fill-white">
                <rect x="0" y="8" width="3" height="4" rx="0.8" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
                <rect x="10" y="3" width="3" height="9" rx="0.8" />
                <rect x="15" y="0" width="3" height="12" rx="0.8" />
              </svg>
              <svg viewBox="0 0 16 12" className="h-[2.8cqw] w-auto fill-white">
                <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .2 10.6 10.6 0 0 0 .7 3.2L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.9c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.8 6.8 0 0 0 8 4.1a6.8 6.8 0 0 0-4.7 1.9l1.3 1.4C5.5 6.6 6.7 6.1 8 6.1Zm0 3.8a1.1 1.1 0 0 0-.9.4L8 11.8l.9-1.5a1.1 1.1 0 0 0-.9-.4Z" />
              </svg>
              <span className="relative flex h-[3cqw] w-[6.2cqw] items-center rounded-[0.9cqw] border-[0.3cqw] border-white/50 p-[0.35cqw]">
                <span className="h-full w-[75%] rounded-[0.4cqw] bg-white" />
              </span>
            </span>
          </div>
          <img
            src="/images/projetos/marquei-celular.webp"
            width={780}
            height={1596}
            alt=""
            className="block h-auto w-full"
          />
          {/* Indicador de início. */}
          <span className="absolute bottom-[2.2cqw] left-1/2 h-[1.3cqw] w-[36cqw] -translate-x-1/2 rounded-full bg-white/80" />
        </div>
      </div>
    </div>
  );
}
