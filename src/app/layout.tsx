import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description =
  "A DMTA desenvolve sites, landing pages, e-commerces e sistemas web para pequenas e médias empresas, com contato direto do planejamento à entrega. Paulínia, SP.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "DMTA — Sites e sistemas web para empresas",
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/brand/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "DMTA",
    title: "DMTA — Sites e sistemas web para empresas",
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "DMTA — O site que faz o cliente chamar você.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DMTA — Sites e sistemas web para empresas",
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  legalName: site.legalName,
  taxID: site.cnpj,
  url: site.url,
  email: site.email,
  telephone: "+55 19 98262-4408",
  logo: `${site.url}/brand/dmta-wordmark.svg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "BR",
  },
  areaServed: "BR",
  description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={familjen.variable}>
      <body className="min-h-dvh font-sans antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
