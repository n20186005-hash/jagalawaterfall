import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import {
  ATTRACTION_FULL_NAME,
  PATH_WINTER,
  SITE_URL,
  buildAlternates,
} from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const pageTitle = messages?.winter?.title || 'Jägala Waterfall in Winter — Ice Curtain Guide';
  return {
    metadataBase: new URL(SITE_URL),
    title: pageTitle,
    description: messages.winter.intro,
    alternates: buildAlternates(locale, PATH_WINTER),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TopicPage topic="winter" slug={PATH_WINTER} />;
}
