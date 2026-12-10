import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FloatingLayer } from "@/components/FloatingLayer";
import { Reveal } from "@/components/Reveal";
import { Contact, Faq, Footer, Offers, Proof, Works } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Proof />
        <Offers />
        <Works />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Reveal />
      <FloatingLayer />
    </>
  );
}
