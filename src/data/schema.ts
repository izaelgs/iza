import { careerAnonymous } from './career-anonymous';
import { skillCategories } from './skills';
import { site } from './site';

const organizationId = `${site.url}/#organization`;
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export function collectKnowsAbout(): string[] {
  const fromSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((skill) => skill.name),
  );
  const fromIntegrations = careerAnonymous.integration_capabilities.map(
    (item) => item.label,
  );
  return [...new Set([...fromSkills, ...fromIntegrations])];
}

export function buildJsonLdGraph(options: {
  canonicalUrl: string;
  pageTitle: string;
}) {
  const { canonicalUrl, pageTitle } = options;
  const profilePageId = `${canonicalUrl}#profilepage`;
  const knowsAbout = collectKnowsAbout();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: site.legalEntityTradeName,
        legalName: site.legalEntityTradeName,
        taxID: site.cnpj,
        url: site.url,
        email: site.email,
        telephone: site.whatsappDisplay,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: site.legalName,
        alternateName: site.name,
        jobTitle: 'Desenvolvedor Full Stack',
        url: site.url,
        email: site.email,
        telephone: site.whatsappDisplay,
        worksFor: { '@id': organizationId },
        sameAs: [site.github, site.linkedin, site.twitter, site.instagram],
        knowsAbout,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: 'pt-BR',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: canonicalUrl,
        name: pageTitle,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
      },
    ],
  };
}