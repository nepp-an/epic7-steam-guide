import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { LocaleBody } from '@/components/LocaleBody';
import { LOCALES, type Locale } from '@/lib/site';

export function PageShell({
  locale,
  path,
  children,
  languages = LOCALES,
  languagePaths,
}: {
  locale: Locale;
  path: string;
  children: React.ReactNode;
  languages?: readonly Locale[];
  languagePaths?: Partial<Record<Locale, string>>;
}) {
  return (
    <LocaleBody locale={locale}>
      <SiteHeader
        locale={locale}
        path={path}
        languages={languages}
        languagePaths={languagePaths}
      />
      <main>{children}</main>
      {/* Adsterra native/footer unit paused for AdSense review.
          Google AdSense Auto ads stay in app/layout.tsx. */}
      <SiteFooter locale={locale} />
    </LocaleBody>
  );
}
