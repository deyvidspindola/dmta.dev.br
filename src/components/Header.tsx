"use client";

import { useEffect, useState } from "react";
import { nav, whatsappUrl } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 bg-white/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 md:h-20 md:px-14">
        <a href="#inicio" aria-label="DMTA — início" className="-my-2 py-3" onClick={() => setOpen(false)}>
          <Logo className="h-5 w-auto md:h-6" />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Principal">
            <ul className="flex gap-7 text-[15px] font-medium">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active === item.href ? "true" : undefined}
                    className={`block py-2 underline-offset-[6px] transition-colors decoration-2 ${
                      active === item.href ? "underline decoration-lime" : "hover:underline hover:decoration-line"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#2f3a33]"
          >
            Falar no WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-full bg-sage md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${
                open ? "top-[5px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-transform duration-300 ${
                open ? "top-[5px] -rotate-45" : "top-2.5"
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="menu-mobile"
        className={`grid overflow-hidden bg-white transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr] shadow-[0_1px_0_var(--color-line)]" : "grid-rows-[0fr]"
        }`}
        inert={!open}
      >
        <nav aria-label="Menu" className="min-h-0">
          <ul className="px-5 pb-6 pt-2">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 text-2xl font-semibold tracking-tight"
                >
                  {item.label}
                  {active === item.href && <span className="size-2.5 bg-lime" aria-hidden="true" />}
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-full bg-ink px-6 py-4 font-semibold text-white"
              >
                Conversar pelo WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
