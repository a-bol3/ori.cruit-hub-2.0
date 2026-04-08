import "../globals.css";
import { ReactNode } from "react";
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  getDictionary,
  isSupportedLocale,
  type AppLocale
} from "@ori/i18n";

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const resolvedParams = await params;
  const locale = isSupportedLocale(resolvedParams.locale)
    ? resolvedParams.locale
    : DEFAULT_LOCALE;

  const dictionary = getDictionary(locale as AppLocale);

  return (
    <html lang={locale}>
      <body>
        <header className="topbar">
          <div className="brand-block">
            <span className="brand-kicker">ORI-CRUIT-HUB</span>
            <span className="brand-title">{dictionary.common.appTitle}</span>
          </div>

          <nav className="locale-switcher" aria-label="Language selector">
            {SUPPORTED_LOCALES.map((item) => (
              <a
                key={item}
                href={`/${item}`}
                className={item === locale ? "locale-link active" : "locale-link"}
              >
                {item.toUpperCase()}
              </a>
            ))}
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}