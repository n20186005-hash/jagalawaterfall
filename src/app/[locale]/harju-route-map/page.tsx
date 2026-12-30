import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import Footer from '@/components/Footer';
import { absoluteUrl, buildAlternates, HERO_IMAGE_URL, OG_LOCALES } from '@/lib/seo';
import notices from '@/lib/viator-notice.json';
import guide from './guide.json';

type Props = { params: Promise<{locale: keyof typeof guide}> };
const path = '/harju-route-map';
const stops = [
  [
    [
      "Pirita klooster",
      "https://www.piritaklooster.ee/history/visit-monastery-ruins/?lang=en"
    ],
    [
      "Maarjamäe loss",
      "https://ajaloomuuseum.ee/maarjamae-palace"
    ]
  ],
  [
    [
      "Aegviidu RMK",
      "https://rmk.ee/en/exploring-nature/where-to-go/aegviidu-visitor-center/"
    ],
    [
      "Sõõriksoo",
      "https://rmk.ee/en/exploring-nature/where-to-go/sooriksoo-nature-trail-1-5-km/"
    ]
  ],
  [
    [
      "Kaberneeme",
      "https://joelahtme.ee/sadamad"
    ],
    [
      "Salmistu",
      "https://www.kuusalu.ee/salmistu-sadam"
    ]
  ],
  [
    [
      "Miiamilla",
      "https://www.linnamuuseum.ee/en/childrens-museum-miiamilla/visitor-info-mm/"
    ],
    [
      "Luigetiik",
      "https://www.visittallinn.ee/eng/visitor/see-do/things-to-do/urban-nature/174766/kadriorg-park"
    ]
  ],
  [
    [
      "Anija mõis",
      "https://visitharju.ee/en/anija-mois/"
    ],
    [
      "Kehra muuseum",
      "https://visitharju.ee/kehra-muuseum/"
    ]
  ]
];
const inks = ["#963744","#00614d","#144a91","#813685","#894502"];
const tour = 'https://www.viator.com/tours/Tallinn/Frozen-Jagala-Waterfall-and-Picnic-Tour/d4147-8327P10?pid=P00339361&mcid=42383&medium=link&campaign=jagalawaterfall';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const [title, , description] = guide[locale].copy;
  return {
    title, description, alternates: buildAlternates(locale, path),
    openGraph: { title, description, url: absoluteUrl(locale, path), locale: OG_LOCALES[locale], images: [HERO_IMAGE_URL] },
    twitter: { card: 'summary_large_image', title, description, images: [HERO_IMAGE_URL] },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const header = await getTranslations({ locale, namespace: 'header' });
  const { copy: c, routes } = guide[locale];
  const [winter, details, button, commission, privacy, , , policyLabel, termsLabel] = notices[locale];
  const heading = 'font-display font-semibold text-2xl mb-3';
  const panel = 'rounded-xl p-4 sm:p-6 bg-[var(--bg-secondary)]';
  return <>
    <header className="relative z-50 border-b border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-3 sm:px-6">
        <a href={`/${locale}`} className="min-w-0 flex-1 font-display text-base font-semibold [overflow-wrap:anywhere] sm:text-lg">
          {header('logo')}
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
        <nav aria-label={header('backToHome')} className="flex w-full flex-wrap gap-x-5 text-sm font-medium md:w-auto">
          {(['gallery', 'reviews', 'map'] as const).map(section =>
            <a key={section} className="py-3 hover:underline" href={`/${locale}#${section}`}>
              {header(section)}
            </a>)}
        </nav>
      </div>
    </header>
    <main id="top" className="mx-auto max-w-5xl px-4 pt-10 pb-14 space-y-8 leading-relaxed text-[var(--text-primary)] [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-4 [&_a:focus-visible]:outline-offset-4">
      <h1 className="font-display text-3xl sm:text-5xl font-semibold">{c[1]}</h1>
      <p>{c[3]}</p>
      <figure>
        <figcaption id="map-caption" className="mb-3">{c[4]}</figcaption>
        <div role="region" aria-labelledby="map-caption" tabIndex={0}
          className="overflow-x-auto rounded-xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-current">
          <img width="920" height="476" className="w-full min-w-[920px] h-auto" src="/images/harju-routes.svg"
            alt={routes.map(([name], i) => name + ' · Jägala juga → ' + stops[i].map(([place]) => place).join(' → ')).join('. ')} />
        </div>
        <nav className="flex flex-wrap gap-3 mt-4" aria-label={c[1]}>
          {routes.map(([name], i) => <a key={name} href={'#trip-' + i} className="py-2">
            <span className="inline-block text-center rounded-full w-7 text-white" style={{background: inks[i]}}>{i+1}</span> {name}
          </a>)}
        </nav>
      </figure>
      <section id="falls" className="scroll-mt-24">
        <h2 className={heading}>{c[5]} · <a href={`/${locale}`}>Jägala juga</a></h2>
        <p>{c[6]}</p>
        <div className="flex flex-wrap gap-4 mt-3">
          {['parking','water-levels','by-bus','safety'].map((slug,i) =>
            <a key={slug} href={`/${locale}/${slug}`}>{c[7].split('|')[i]}</a>)}
          <a href="https://visitestonia.com/en/jagala-waterfall">Visit Estonia</a>
        </div>
      </section>
      <aside className={panel}>
        <h2 className={heading}>{winter}</h2>
        <p>{details}</p>
        <p className="my-3 text-sm">{commission} {privacy}{' '}
          <a href={`/${locale}/privacy-policy`}>{policyLabel}</a> · <a href={`/${locale}/terms-of-service`}>{termsLabel}</a>
        </p>
        <a href={tour} rel="sponsored nofollow noopener noreferrer" target="_blank"
          className="flex min-h-[64px] w-full items-center justify-center rounded-lg bg-[#074638] px-4 py-3 text-center font-bold text-white focus-visible:outline-[#b45309] hover:bg-[#082f28]">{button}</a>
      </aside>
      {routes.map(([name, second, third],i) =>
        <section className={panel + ' scroll-mt-24'} id={'trip-' + i} key={name}>
          <h2 className={heading}>{i+1} · {name}</h2>
          <ol className="space-y-4">
            <li>1 · <a href="#falls">Jägala juga</a></li>
            {stops[i].map(([place,url],j) => <li key={url}>
              <h3 className="font-semibold">{i+1}.{j+2} · {place}</h3>
              <p>{j ? third : second}</p>
              <a className="text-sm" href={url}>{place} · {c[15]}</a>
            </li>)}
          </ol>
        </section>)}
      <section><h2 className={heading}>{c[8]}</h2><p>{c[9]}</p>
        <a href="https://web.peatus.ee/">Peatus</a> · <a href="https://www.112.ee/en/emergency-phone-number-112">112</a>
      </section>
      <section><h2 className={heading}>{c[10]}</h2>
        {c.slice(11,15).map(row => {
          const [question, answer] = row.split('|');
          return <div key={question} className="mb-4"><h3 className="font-semibold">{question}</h3><p>{answer}</p></div>;
        })}
      </section>
    </main>
    <Footer />
  </>;
}
