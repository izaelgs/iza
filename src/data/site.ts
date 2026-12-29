/** URL canônica no build; local/dev usa iza.dev.br; na Netlify, `URL` espelha o host do deploy. */
const siteUrl =
  (typeof process !== 'undefined' && process.env.URL) || 'https://iza.dev.br';

export const site = {
  name: 'Izael Gs',
  legalName: 'Izael Gonçalves da Silva',
  url: siteUrl,
  tagline:
    'Desenvolvedor Full Stack — Vue, React e Nest.js | Pagamentos, PIX e fiscal',
  description:
    'Desenvolvedor Full Stack especializado em Nest.js, Laravel, Vue e React. Integrações de pagamento, PIX, TEF, NFS-e e APIs bancárias.',
  email: 'izael.dev@gmail.com',
  whatsapp: '5527997907352',
  whatsappDisplay: '+55 (27) 99790-7352',
  location: 'Serra - ES',
  github: 'https://github.com/izaelgs',
  linkedin: 'https://www.linkedin.com/in/izaelgs',
  instagram: 'https://www.instagram.com/izael_hs/',
  twitter: 'https://twitter.com/Izael65',
  gaId: 'G-5PCTYB7C8L',
  ogImage: '/og/default.png',
} as const;