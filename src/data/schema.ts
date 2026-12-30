import type { Locale } from '../i18n/locale';
import { htmlLang } from '../i18n/locale';
import { getSiteMeta } from '../i18n/site-meta';
import { getCareerAnonymous } from './career-anonymous';
import { getSkillCategories } from './skills';
import { site } from './site';

const organizationId = `${site.url}/#organization`;
const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

export function collectKnowsAbout(locale: Locale): string[] {
  const fromSkills = getSkillCategories(locale).flatMap((cat) =>
    cat.skills.map((skill) => skill.name),
  );
  const fromIntegrations = getCareerAnonymous(locale).integration_capabilities.map(
    (item) => item.label,
  );
  return [...new Set([...fromSkills, ...fromIntegrations])];
}

export function buildJsonLdGraph(options: {
  canonicalUrl: string;
  pageTitle: string;
  locale: Locale;
}) {
  const { canonicalUrl, pageTitle, locale } = options;
  const meta = getSiteMeta(locale);
  const inLanguage = htmlLang[locale];
  const profilePageId = `${canonicalUrl}#profilepage`;
  const knowsAbout = collectKnowsAbout(locale);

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
        jobTitle: meta.jobTitle,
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
        description: meta.description,
        inLanguage,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'ProfilePage',
        '@id': profilePageId,
        url: canonicalUrl,
        name: pageTitle,
        inLanguage,
        isPartOf: { '@id': websiteId },
        about: { '@id': personId },
        mainEntity: { '@id': personId },
      },
    ],
  };
}