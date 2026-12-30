/** English descriptions keyed by Astro content collection entry id (filename without .yaml). */
export const projectDescriptionsEn: Record<string, string> = {
  'academia-popular':
    'Educational exercise management between students and teachers — early-career timeline (HTML, CSS, JavaScript, and Java; public GitHub).',
  'club-bonus':
    'Universal mobile app (Expo/React Native, TypeScript) for a loyalty program — public clubbonus repository on GitHub.',
  'clubbonus-backend':
    'TypeScript/Node.js backend for a loyalty program — complements the mobile app in the public clubbonus-backend repo.',
  'device-desktop-app':
    'Touchscreen desktop UI with Vue 3 and Electron for dedicated hardware — public MIT repo on GitHub; not tied to a specific commercial product.',
  entinest:
    'Vue.js web application — public GitHub project (no formal API description); evolution and stack details in the repository.',
  'evolution-api-lite':
    'Reference fork of evolution-foundation/evolution-api-lite — TypeScript for messaging integrations; not the upstream project.',
  'meuportfolio':
    'AI-assisted professional portfolio generator. Next.js, Tailwind CSS, and OpenAI integration for dynamic content.',
  'mini-store':
    'Study material on e-commerce with Laravel, Vue.js, and PagSeguro API (public description on GitHub).',
  socialmarket:
    'Nest.js backend with TypeORM and MySQL for the socialmarket platform — GitHub Actions CI and AWS (EC2) deploy; public socialmarket repo.',
  'socialmarket-front':
    'Vue 3 frontend for sales and delivery: Pinia, Tailwind CSS, and Axios. Live deploy; code in socialmarket-front on GitHub.',
  tasks: 'Task management app in PHP/Laravel — pinned public GitHub repository.',
  'target-manager':
    'Goals and objectives with priority, cost, return, deadline, and urgency calculated automatically (public GitHub description).',
  'web-chat':
    'Real-time communication platform with Laravel Jetstream, Laravel WebSockets, and Tailwind CSS (public GitHub description).',
  unitech:
    'Contribution to a university software factory institutional site — public Fabrica-de-Software-Unisales02 organization repo (PHP).',
  'whatsapp-integration':
    'WhatsApp Business API implementation guide — public reference for messaging integrations (repository description on GitHub).',
};

export function projectDescriptionEn(id: string): string | undefined {
  return projectDescriptionsEn[id];
}