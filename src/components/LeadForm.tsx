"use client";

import { useState, type FormEvent } from "react";
import { projectTypes, whatsappUrl } from "@/content/site";

/**
 * Pedido de orçamento: monta a mensagem e abre a conversa no WhatsApp da DMTA.
 * Nada é enviado a um servidor; o pedido só chega quando a pessoa envia a mensagem no WhatsApp.
 */
export function LeadForm() {
  const [type, setType] = useState(projectTypes[0]);
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("nome") ?? "").trim();
    const company = String(data.get("empresa") ?? "").trim();
    const about = String(data.get("mensagem") ?? "").trim();

    const lines = ["Olá! Vim pelo site da DMTA e quero um orçamento.", "", `Nome: ${name}`];
    if (company) lines.push(`Empresa: ${company}`);
    lines.push(`Preciso de: ${type}`);
    if (about) lines.push(`Sobre o projeto: ${about}`);
    const message = lines.join("\n");

    // Conta o pedido no Google Analytics, se o visitante tiver permitido as estatísticas.
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.("event", "generate_lead", { project_type: type });

    const url = whatsappUrl(message);
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setOpened(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="titulo-orcamento"
      className="self-start rounded-[22px] border-[1.5px] border-ink bg-white p-6 md:p-8"
    >
      <h3 id="titulo-orcamento" className="text-[26px] font-bold tracking-[-0.03em]">
        Pedir orçamento
      </h3>

      <fieldset className="mt-5">
        <legend className="mb-2.5 text-[13px] font-semibold">O que você precisa?</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="tipo"
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-line px-3.5 text-sm font-medium transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Nome" name="nome" autoComplete="name" required placeholder="Seu nome" />
        <Field
          label="Empresa (opcional)"
          name="empresa"
          autoComplete="organization"
          placeholder="Nome da empresa"
        />
      </div>

      <label className="mt-4 block">
        <span className="mb-2 block text-[13px] font-semibold">Conte em poucas palavras</span>
        <textarea
          name="mensagem"
          rows={3}
          maxLength={600}
          placeholder="Ex.: página para divulgar a clínica e receber agendamentos"
          className="w-full resize-y rounded-xl border-[1.5px] border-line px-4 py-3.5 text-base outline-none transition-colors placeholder:text-[#8a948c] focus:border-ink"
        />
      </label>

      <button
        type="submit"
        className="group mt-5 flex min-h-13 w-full items-center justify-between rounded-full bg-ink px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-[#2f3a33]"
      >
        Enviar pelo WhatsApp
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </button>
      <p className="mt-3 text-[13px] leading-relaxed text-ink-soft" role="status">
        {opened
          ? "Abrimos o WhatsApp com a mensagem pronta. É só tocar em enviar."
          : "Abre o WhatsApp com a mensagem pronta. Nada é enviado antes de você confirmar lá."}
      </p>
    </form>
  );
}

function Field({
  label,
  ...input
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 block text-[13px] font-semibold">{label}</span>
      <input
        type="text"
        {...input}
        className="w-full rounded-xl border-[1.5px] border-line px-4 py-3.5 text-base outline-none transition-colors placeholder:text-[#8a948c] focus:border-ink"
      />
    </label>
  );
}
