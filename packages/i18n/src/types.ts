export const SUPPORTED_LOCALES = ["en", "pl", "es"] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export type Dictionary = {
  common: {
    appTitle: string;
    platformLabel: string;
  };
  home: {
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
  };
  dashboard: {
    sectionLabel: string;
    title: string;
    description: string;
    cards: {
      intake: string;
      review: string;
      legal: string;
    };
  };
};