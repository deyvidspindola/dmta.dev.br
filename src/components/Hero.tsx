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
      {/* Celular: corpo, botões laterais, tela com a ilha no topo. */}
      <div className="absolute bottom-[6%] left-0 z-10 w-[29%]">
        <span className="absolute -left-[2.5%] top-[17%] h-[7%] w-[2.5%] rounded-l-sm bg-ink" />
        <span className="absolute -left-[2.5%] top-[27%] h-[11%] w-[2.5%] rounded-l-sm bg-ink" />
        <span className="absolute -right-[2.5%] top-[22%] h-[14%] w-[2.5%] rounded-r-sm bg-ink" />
        <div className="relative rounded-[clamp(18px,2.6vw,34px)] bg-ink p-[4%] shadow-[0_30px_60px_-30px_rgba(34,43,37,0.6),inset_0_0_0_1.5px_rgba(255,255,255,0.08)]">
          <div className="relative overflow-hidden rounded-[clamp(13px,2vw,27px)] bg-[#25123f] pt-[9%]">
            <span className="absolute left-1/2 top-[1.6%] h-[3.4%] w-[34%] -translate-x-1/2 rounded-full bg-ink" />
            <img
              src="/images/projetos/marquei-celular-390.webp"
              width={390}
              height={760}
              alt=""
              className="block aspect-[390/700] h-auto w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
      <span className="absolute left-[19%] top-[8%] z-20 flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-3 py-1.5 text-xs font-semibold md:px-4 md:py-2 md:text-[13px]">
        <i className="size-2 rounded-full bg-[#25D366]" />
        Nova conversa no WhatsApp
      </span>
    </div>
  );
}
