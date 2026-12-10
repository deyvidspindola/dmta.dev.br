import type { ReactNode } from "react";
import { whatsappUrl } from "@/content/site";

type Props = {
  message?: string;
  variant?: "lime" | "ink";
  className?: string;
  children?: ReactNode;
};

const variants = {
  lime: "bg-lime text-ink border-ink hover:bg-lime-deep",
  ink: "bg-ink text-white border-ink hover:bg-[#2f3a33]",
};

export function WhatsAppLink({ message, variant = "lime", className = "", children }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border-[1.5px] px-7 py-4 text-base font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      <span>{children ?? "Conversar pelo WhatsApp"}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      >
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <span className="sr-only">(abre o WhatsApp em nova aba)</span>
    </a>
  );
}
