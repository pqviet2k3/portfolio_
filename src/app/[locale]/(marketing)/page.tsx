import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PortfolioContent } from '@/components/portfolio/PortfolioContent';
import type { PortfolioLocale } from '@/data/portfolio';
import { routing } from '@/libs/I18nRouting';

type IndexPageProps = {
  params: Promise<{ locale: string }>;
};

/**
 * Narrows a routing locale string to a portfolio locale.
 *
 * @param locale - Locale segment from the URL.
 * @returns A supported portfolio locale.
 */
function toPortfolioLocale(locale: string): PortfolioLocale {
  if (locale === 'vi') {
    return 'vi';
  }

  return 'en';
}

export async function generateMetadata(props: IndexPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'Index',
  });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function IndexPage(props: IndexPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const portfolioLocale = routing.locales.includes(locale) ? toPortfolioLocale(locale) : 'en';

  return <PortfolioContent locale={portfolioLocale} />;
}
