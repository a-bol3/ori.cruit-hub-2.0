import {
  DEFAULT_LOCALE,
  getDictionary,
  isSupportedLocale,
  type AppLocale
} from "@ori/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function LocaleHomePage({ params }: PageProps) {
  const resolvedParams = await params;
  const locale = isSupportedLocale(resolvedParams.locale)
    ? resolvedParams.locale
    : DEFAULT_LOCALE;

  const dictionary = getDictionary(locale as AppLocale);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">{dictionary.common.platformLabel}</p>
        <h1>{dictionary.home.title}</h1>
        <p className="body-copy">{dictionary.home.description}</p>

        <div className="button-row">
          <a className="action-btn primary" href={`/${locale}/app/dashboard`}>
            {dictionary.home.primaryAction}
          </a>
          <a className="action-btn" href={`/${locale}`}>
            {dictionary.home.secondaryAction}
          </a>
        </div>
      </section>
    </main>
  );
}