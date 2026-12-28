import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import ThemeProvider from 'src/theme';
import AppChrome from 'src/layouts/app-chrome';
import { AuthProvider } from 'src/auth/auth-context';
import { routing } from 'src/i18n/routing';
import HtmlAttributes from 'src/i18n/html-attributes';
import { LocaleType, localesSettings } from 'src/i18n/config-locale';

export default async function LocaleLayout({
  children,
  params,
}: {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as LocaleType)) {
    notFound();
  }

  const { dir } = localesSettings[locale];

  return (
    <NextIntlClientProvider>
      <ThemeProvider direction={dir}>
        <AuthProvider>
          <HtmlAttributes locale={locale} dir={dir} />
          <div dir={dir} lang={locale}>
            <AppChrome>{children}</AppChrome>
          </div>
        </AuthProvider>
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
