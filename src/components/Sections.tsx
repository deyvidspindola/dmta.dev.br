import { faq, gains, nav, offers, projects, site, steps, whatsappUrl } from "@/content/site";
import { LeadForm } from "./LeadForm";
import { Logo } from "./Logo";
import { PrivacyButton } from "./PrivacyButton";

const wrap = "mx-auto w-full max-w-[1440px] px-5 md:px-20";
const n = (i: number) => String(i + 1).padStart(2, "0");

/** Faixa logo abaixo da primeira tela: prova de que os trabalhos existem. */
export function Proof() {
  return (
    <div className="mx-2.5 border-b border-line md:mx-6">
      <div className="mx-auto flex max-w-[1392px] flex-col gap-3 px-2.5 py-6 md:flex-row md:items-center md:gap-9 md:px-14 md:py-7">
        <p className="shrink-0 text-sm font-medium text-ink-soft">Projetos da DMTA no ar</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 md:gap-x-10">
          {projects.map((p) => (
            <li key={p.slug} className="flex items-baseline gap-2.5">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[17px] font-bold tracking-[-0.02em] hover:underline hover:decoration-lime hover:decoration-2 hover:underline-offset-4 md:text-xl"
              >
                {p.name}
              </a>
              <span className="hidden text-[13px] font-medium text-ink-soft xl:inline">{p.kind}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Por que um site da DMTA + o que contratar. */
export function Offers() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className={`${wrap} pt-20 md:pt-30`}>
      <p className="text-sm font-medium text-ink-soft">Por que um site da DMTA</p>
      <h2
        id="titulo-servicos"
        data-reveal
        className="mt-3 max-w-[900px] text-[clamp(2.75rem,8vw,5rem)] font-bold leading-[0.92] tracking-[-0.05em]"
      >
        Feito para a visita virar conversa.
      </h2>
      <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-ink-soft md:text-[19px]">
        Não basta estar no ar. Cada página é planejada para que o visitante entenda o que você faz
        e encontre rápido como falar com você.
      </p>

      <ol className="mt-10 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-12">
        {gains.map((g, i) => (
          <li key={g.title} data-reveal style={{ "--d": i } as React.CSSProperties} className="border-t-[1.5px] border-ink pt-5">
            <span className="text-sm font-medium text-ink-soft">{n(i)}</span>
            <h3 className="mt-3 text-[25px] font-bold leading-[1.05] tracking-[-0.03em] md:text-[30px]">
              {g.title}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-soft md:text-[17px]">{g.text}</p>
          </li>
        ))}
      </ol>

      <h2 className="sr-only">O que a DMTA desenvolve</h2>
      <ul className="mt-14 border-t-[1.5px] border-ink md:mt-16">
        {offers.map((o, i) => (
          <li
            key={o.id}
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
            className={`group grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-3 py-6 md:grid-cols-[3.75rem_1.1fr_1.4fr_auto] md:gap-8 md:py-7 ${
              i === 0
                ? "-mx-3 rounded-2xl bg-lime px-3 md:-mx-6 md:px-6"
                : "border-b border-line"
            }`}
          >
            <span className="text-sm font-medium text-ink-soft">{n(i)}</span>
            <h3 className="text-[26px] font-bold tracking-[-0.035em] md:text-[34px]">{o.title}</h3>
            <p
              className={`col-start-2 text-[16px] leading-relaxed md:col-start-auto md:text-[17px] ${
                i === 0 ? "" : "text-ink-soft"
              }`}
            >
              {o.text}
            </p>
            <a
              href={whatsappUrl(o.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`col-start-2 inline-flex min-h-12 items-center gap-3 justify-self-start rounded-full border-[1.5px] border-ink px-6 py-3 text-[15px] font-semibold transition-colors md:col-start-auto md:justify-self-end ${
                i === 0 ? "bg-ink text-white hover:bg-[#2f3a33]" : "hover:bg-ink hover:text-white"
              }`}
            >
              {o.cta}{" "}
              <span aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                →
              </span>
              <span className="sr-only">: {o.title} (abre o WhatsApp)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Trabalhos como prova + como funciona. */
export function Works() {
  return (
    <section aria-labelledby="titulo-trabalhos" className="mt-20 px-2.5 md:mt-30 md:px-6">
      <div className="mx-auto max-w-[1392px] rounded-[22px] bg-sage px-5 py-14 md:rounded-[28px] md:px-14 md:py-18">
        <div id="trabalhos" className="scroll-mt-28 md:flex md:items-end md:justify-between md:gap-10">
          <h2
            id="titulo-trabalhos"
            data-reveal
            className="max-w-[640px] text-[clamp(2.5rem,6.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.045em]"
          >
            Trabalhos que já estão funcionando
          </h2>
          <p className="mt-4 max-w-[380px] text-[16px] leading-relaxed text-ink-soft md:mt-0 md:text-[17px]">
            Sites e plataformas desenvolvidos e mantidos pela DMTA. Clique para ver cada um no ar.
          </p>
        </div>

        <ul className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-11 lg:grid-cols-4 lg:gap-5">
          {projects.map((p, i) => (
            <li key={p.slug} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block overflow-hidden rounded-xl border border-line bg-white">
                  <img
                    src={`/images/projetos/${p.slug}-640.webp`}
                    width={640}
                    height={364}
                    loading="lazy"
                    alt={`Página inicial do ${p.name}`}
                    className="block aspect-[1240/706] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-3.5 block text-xl font-bold tracking-[-0.02em]">{p.name}</span>
                <span className="block text-sm text-ink-soft">{p.kind}</span>
                <span className="mt-1.5 inline-block text-sm font-semibold underline decoration-lime decoration-2 underline-offset-[6px] group-hover:decoration-ink">
                  {p.domain} ↗<span className="sr-only"> (abre em nova aba)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h2 id="como-funciona" className="mt-16 scroll-mt-28 text-sm font-medium text-ink-soft md:mt-18">
          Como funciona
        </h2>
        <ol className="mt-5 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal style={{ "--d": i } as React.CSSProperties} className="border-t-[1.5px] border-ink pt-4">
              <span className="text-sm font-medium text-ink-soft">{n(i)}</span>
              <h3 className="mt-2.5 text-[24px] font-bold tracking-[-0.025em] md:text-[26px]">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section
      id="duvidas"
      aria-labelledby="titulo-duvidas"
      className={`${wrap} grid gap-8 pt-20 md:grid-cols-[5fr_7fr] md:gap-16 md:pt-30`}
    >
      <div>
        <h2
          id="titulo-duvidas"
          data-reveal
          className="text-[clamp(2.5rem,6.5vw,4rem)] font-bold leading-[0.95] tracking-[-0.045em]"
        >
          Dúvidas comuns
        </h2>
        <p className="mt-5 max-w-[360px] text-[16px] leading-relaxed text-ink-soft md:text-[17px]">
          Não encontrou a sua?{" "}
          <a
            href={whatsappUrl("Olá! Vim pelo site da DMTA e tenho uma dúvida.")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-[6px]"
          >
            Pergunte pelo WhatsApp
          </a>
          . A resposta vem de quem desenvolve.
        </p>
      </div>
      <div className="border-t-[1.5px] border-ink">
        {faq.map((item, i) => (
          <details key={item.q} className="group border-b border-line" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[19px] font-semibold tracking-[-0.02em] md:text-[22px] [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                aria-hidden="true"
                className="relative size-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[1.5px] before:w-4 before:-translate-y-1/2 before:bg-ink after:absolute after:left-1/2 after:top-0 after:h-4 after:w-[1.5px] after:-translate-x-1/2 after:bg-ink after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-[600px] pb-6 text-[16px] leading-relaxed text-ink-soft md:text-[17px]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="mt-20 px-2.5 md:mt-30 md:px-6">
      <div className="mx-auto grid max-w-[1392px] gap-10 rounded-[22px] bg-lime px-5 py-12 md:rounded-[28px] md:px-14 md:py-18 lg:grid-cols-[1fr_520px] lg:gap-16">
        <div>
          <h2
            id="titulo-contato"
            data-reveal
            className="text-[clamp(2.75rem,7.5vw,5.75rem)] font-bold leading-[0.9] tracking-[-0.055em]"
          >
            Vamos conversar sobre o seu projeto?
          </h2>
          <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed md:text-[19px]">
            Conte o que você precisa. O pedido abre no WhatsApp da DMTA, e a resposta vem com os
            próximos passos.
          </p>
          <dl className="mt-8 grid gap-4 text-[17px] md:mt-10">
            <div>
              <dt className="text-[13px] opacity-75">WhatsApp</dt>
              <dd>
                <a
                  className="inline-block py-1 font-semibold"
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] opacity-75">E-mail</dt>
              <dd>
                <a className="inline-block py-1 font-semibold" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <div data-reveal style={{ "--d": 2 } as React.CSSProperties} className="self-start">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={`${wrap} pb-10 pt-12 md:pt-14`}>
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo className="h-6 w-auto" />
          <p className="mt-4 max-w-[320px] text-[15px] leading-relaxed text-ink-soft">
            Sites, landing pages, lojas virtuais e sistemas web. {site.city}, {site.region}.
          </p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[15px] text-ink-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="inline-block py-1 hover:text-ink" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className="inline-block py-1 hover:text-ink" href="#contato">
                Orçamento
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.legalName} · CNPJ {site.cnpj}
        </p>
        <PrivacyButton className="self-start py-2 underline underline-offset-4 hover:text-ink" />
      </div>
    </footer>
  );
}
