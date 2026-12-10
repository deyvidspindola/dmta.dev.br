export const site = {
  name: "DMTA",
  legalName: "Dmta Soluções em Tecnologia Ltda",
  cnpj: "57.969.599/0001-93",
  url: "https://dmta.com.br",
  email: "contato@dmta.dev.br",
  whatsapp: "5519982624408",
  phoneDisplay: "(19) 98262-4408",
  city: "Paulínia",
  region: "SP",
  defaultMessage: "Olá! Vim pelo site da DMTA e quero conversar sobre um projeto.",
  /** Google Analytics 4: só carrega depois que o visitante aceita no aviso de privacidade. */
  gaId: "G-0B7MXCPR5K",
};

export function whatsappUrl(message: string = site.defaultMessage): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
];

export type Project = {
  slug: string;
  name: string;
  /** Tipo curto, usado na faixa e nos cartões. */
  kind: string;
  domain: string;
  url: string;
};

export const projects: Project[] = [
  { slug: "marquei", name: "Marquei", kind: "Agenda online para salões", domain: "usemarquei.com.br", url: "https://usemarquei.com.br" },
  { slug: "emprega-paulinia", name: "Emprega Paulínia", kind: "Portal de empregos", domain: "empregapaulinia.com.br", url: "https://empregapaulinia.com.br" },
  { slug: "links-na-bio", name: "Links na Bio", kind: "Páginas personalizadas", domain: "linksnabio.app.br", url: "https://linksnabio.app.br" },
  { slug: "mychurch", name: "MyChurch", kind: "Páginas para igrejas", domain: "mychurch.com.br", url: "https://mychurch.com.br" },
];

export const gains = [
  {
    title: "Contato em um toque",
    text: "Botão de WhatsApp sempre à mão e formulário de orçamento que já chega com o que você precisa saber para responder.",
  },
  {
    title: "Encontrado no Google",
    text: "Página leve, rápida no celular e com a estrutura que os buscadores pedem, desde o primeiro dia.",
  },
  {
    title: "Alguém cuidando depois",
    text: "Ajustes, novas páginas e integrações com quem construiu o site. Você não fica sozinho depois da entrega.",
  },
];

export const offers = [
  {
    id: "landing-page",
    title: "Landing page",
    text: "Para uma campanha, um serviço ou um lançamento. Uma página com um único objetivo: o contato.",
    cta: "Quero esta",
    message: "Olá! Vim pelo site da DMTA e quero uma landing page.",
  },
  {
    id: "site",
    title: "Site institucional",
    text: "Para apresentar a empresa, os serviços e as formas de contato com credibilidade.",
    cta: "Quero este",
    message: "Olá! Vim pelo site da DMTA e quero um site institucional.",
  },
  {
    id: "loja-virtual",
    title: "Loja virtual",
    text: "Para vender produtos pela internet, com catálogo, pagamento e gestão de pedidos.",
    cta: "Quero esta",
    message: "Olá! Vim pelo site da DMTA e quero uma loja virtual.",
  },
  {
    id: "sistema",
    title: "Sistema sob medida",
    text: "Para organizar uma rotina da empresa: agenda, cadastro, painel ou integração.",
    cta: "Quero este",
    message: "Olá! Vim pelo site da DMTA e quero um sistema sob medida.",
  },
];

/** Opções do formulário de orçamento. */
export const projectTypes = ["Landing page", "Site", "Loja virtual", "Sistema", "Manutenção", "Ainda não sei"];

export const steps = [
  { title: "Você chama", text: "Pelo WhatsApp ou pelo formulário, contando o que precisa." },
  { title: "Proposta", text: "Alinhamos o escopo, as etapas e o investimento." },
  { title: "Construção", text: "Você acompanha as prévias e aprova antes de publicar." },
  { title: "No ar", text: "Publicamos, orientamos o uso e seguimos cuidando." },
];

export const faq = [
  {
    q: "Quanto custa um site?",
    a: "Depende do tipo de página e do que ela precisa fazer. Depois de uma conversa rápida, você recebe uma proposta com escopo e valor definidos.",
  },
  {
    q: "Quanto tempo leva?",
    a: "O prazo depende do escopo e fica definido na proposta, com as etapas e as datas de cada entrega. Uma landing page costuma ficar pronta antes de um site completo ou de um sistema.",
  },
  {
    q: "Preciso ter domínio e hospedagem?",
    a: "Não. Se você já tem, usamos o que existe. Se ainda não tem, orientamos a contratação e cuidamos da configuração.",
  },
  {
    q: "Consigo atualizar o conteúdo depois?",
    a: "Combinamos isso na proposta. Quando o projeto pede, o site ganha um painel para você editar textos e imagens; nos outros casos, os ajustes ficam com a DMTA.",
  },
  {
    q: "Vocês cuidam do site depois de publicado?",
    a: "Sim. Manutenção, correções, novas páginas e integrações fazem parte dos serviços da DMTA e são combinadas conforme a necessidade.",
  },
];
