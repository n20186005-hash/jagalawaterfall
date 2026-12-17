import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicPage from '@/components/TopicPage';
import {
  ATTRACTION_FULL_NAME,
  PATH_HIKING_TRAILS,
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
  const pageTitle = messages?.hikingTrails?.title || 'Hiking & Walking Trails at Jägala Waterfall';
  return {
    metadataBase: new URL(SITE_URL),
    title: pageTitle,
    description: messages.hikingTrails.intro,
    alternates: buildAlternates(locale, PATH_HIKING_TRAILS),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TopicPage topic="hikingTrails" slug={PATH_HIKING_TRAILS} />;
}
