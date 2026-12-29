/** URL canônica no build; local/dev usa iza.dev.br; na Netlify, `URL` espelha o host do deploy. */
const siteUrl =
  (typeof process !== 'undefined' && process.env.URL) || 'https://iza.dev.br';

export const site = {
  name: 'IZAEL GS',
  legalName: 'Izael Gonçalves da Silva',
  legalEntityTradeName: 'IGS Soluções de Software',
  cnpj: '55.770.783/0001-84',
  billing: {
    footerLine:
      'Serviços faturados por IGS Soluções de Software · CNPJ 55.770.783/0001-84 · NFS-e de desenvolvimento conforme combinarmos.',
    disclaimer:
      'Descrição de como presto e faturamento meus serviços; não constitui consultoria fiscal.',
  },
  url: siteUrl,
  tagline:
    'Full Stack — Vue, React e Nest.js · pagamentos, PIX e integrações fiscais',
  description:
    'IZAEL GS — desenvolvimento Full Stack com Nest.js, Laravel, Vue e React. Integrações de pagamento, PIX, TEF, NFS-e e APIs bancárias.',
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