import { getRequestConfig } from 'next-intl/server';
import notices from '@/lib/viator-notice.json';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = (requested && routing.locales.includes(requested as any))
    ? requested
    : routing.defaultLocale;

  const source = (await import(`../messages/${locale}.json`)).default;
  const [, , , commission, data, independence, terms, , , cookieIntro, marketing] = notices[locale as keyof typeof notices];
  // Keep locale dictionaries immutable across requests.
  const withNotice = (section: {heading: string; content: string}, index: number) =>
    index === 1 ? { ...section, content: [terms, commission, data].join(' ') } : section;

  const preferences = {
    en: 'The site remembers your theme and language preferences. Cookie Settings saves your analytics and marketing choices in this browser’s local storage (localStorage). You can change them there at any time. This site does not run cross-site remarketing or set marketing cookies.',
    et: 'Sait jätab meelde sinu kujundus- ja keelevaliku. Küpsiste seadetes salvestatakse analüüsi- ja turunduseelistused selle brauseri kohalikku salvestusruumi (localStorage). Saad neid seal igal ajal muuta. See sait ei kasuta saitidevahelist taasturundust ega paigalda turundusküpsiseid.',
    zh: '本站会记住您的主题和语言偏好。Cookie 设置将您的分析和营销偏好保存在当前浏览器的本地存储（localStorage）中，您可随时在设置中更改。本站不开展跨站再营销，也不设置营销 Cookie。',
  };
  const privacySections = source.privacy.sections.map((section: {heading: string; content: string}, index: number) => {
    if (index === 2) return { ...section, content: [preferences[locale as keyof typeof preferences], marketing].join(' ') };
    if (locale === 'et' && index === 1) return { ...section, content: 'Kasutame sinu saadetud andmeid päringule vastamiseks, saidi hooldamiseks ja parandamiseks ning sinu soovil järelteate saatmiseks. Me ei müü sinu kontaktandmeid. Viatori lingi avamisel töötleb Viator andmeid eraldi, nagu on kirjeldatud punktis 5.' };
    return section;
  });

  return {
    locale,
    messages: {
      ...source,
      cookieSettings: {
        ...source.cookieSettings,
        description: cookieIntro,
        marketing: { ...source.cookieSettings.marketing, description: marketing },
      },
      footer: {
        ...source.footer,
        rights: source.footer.rights.replace(/ (?:Non-profit educational project|Mittetulunduslik haridusprojekt)\.$/, ''),
        disclaimer: [independence, commission].join(' '),
      },
      terms: { ...source.terms, sections: source.terms.sections.map(withNotice) },
      privacy: {
        ...source.privacy,
        sections: [...privacySections, { heading: '5. Viator', content: [commission, data].join(' ') }],
      },
    },
  };
});