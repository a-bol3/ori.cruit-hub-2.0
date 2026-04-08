import { en } from "./dictionaries/en";
import { es } from "./dictionaries/es";
import { pl } from "./dictionaries/pl";
import type { AppLocale, Dictionary } from "./types";
import { SUPPORTED_LOCALES } from "./types";

export const DEFAULT_LOCALE: AppLocale = "en";

const dictionaries: Record<AppLocale, Dictionary> = {
  en,
  pl,
  es
};

export function isSupportedLocale(value: string): value is AppLocale {
  return SUPPORTED_LOCALES.includes(value as AppLocale);
}

export function getDictionary(locale: AppLocale): Dictionary {
  return dictionaries[locale];
}