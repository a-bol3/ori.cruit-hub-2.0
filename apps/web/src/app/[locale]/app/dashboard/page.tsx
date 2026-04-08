import {
  DEFAULT_LOCALE,
  getDictionary,
  isSupportedLocale,
  type AppLocale
} from "@ori/i18n";

type DashboardProps = {
  params: Promise<{ locale: string }>;
};

export default async function DashboardPage({ params }: DashboardProps) {
  const resolvedParams = await params;
  const locale = isSupportedLocale(resolvedParams.locale)
    ? resolvedParams.locale
    : DEFAULT_LOCALE;

  const dictionary = getDictionary(locale as AppLocale);

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">{dictionary.dashboard.sectionLabel}</p>
        <h1>{dictionary.dashboard.title}</h1>
        <p className="body-copy">{dictionary.dashboard.description}</p>

        <div className="stats-grid">
          <article className="stat-card">
            <span className="stat-label">{dictionary.dashboard.cards.intake}</span>
            <strong className="stat-value">12</strong>
          </article>
          <article className="stat-card">
            <span className="stat-label">{dictionary.dashboard.cards.review}</span>
            <strong className="stat-value">5</strong>
          </article>
          <article className="stat-card">
            <span className="stat-label">{dictionary.dashboard.cards.legal}</span>
            <strong className="stat-value">3</strong>
          </article>
        </div>
      </section>
    </main>
  );
}