import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export const metadata: Metadata = {
  title: "Página não encontrada — DMTA",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col px-2.5 py-2.5 md:px-6 md:py-6">
      <div className="flex flex-1 flex-col justify-between rounded-[22px] bg-sage px-5 py-8 md:rounded-[28px] md:px-14 md:py-12">
        <Link href="/" aria-label="DMTA — início" className="self-start py-2">
          <Logo className="h-6 w-auto" />
        </Link>
        <div className="py-16">
          <p className="text-sm font-medium text-ink-soft">Erro 404</p>
          <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.9] tracking-[-0.05em]">
            Esta página não existe.
          </h1>
          <p className="mt-6 max-w-[480px] text-lg leading-relaxed">
            O endereço pode ter mudado. Tudo sobre a DMTA está na página inicial.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink bg-white px-7 py-4 font-semibold transition-colors hover:bg-ink hover:text-white"
            >
              Ir para a página inicial
            </Link>
            <WhatsAppLink />
          </div>
        </div>
      </div>
    </main>
  );
}
