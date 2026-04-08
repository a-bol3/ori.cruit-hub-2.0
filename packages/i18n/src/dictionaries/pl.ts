import type { Dictionary } from "../types";

export const pl: Dictionary = {
  common: {
    appTitle: "Platforma Operacji Rekrutacyjnych",
    platformLabel: "Operacyjny system rekrutacyjny"
  },
  home: {
    title: "Wielojęzyczny fundament dla ORI-CRUIT-HUB",
    description:
      "Faza 1 zawiera teraz routing zależny od języka oraz współdzieloną warstwę tłumaczeń dla angielskiego, polskiego i hiszpańskiego.",
    primaryAction: "Otwórz dashboard",
    secondaryAction: "Pozostań na widoku głównym"
  },
  dashboard: {
    sectionLabel: "Kokpit operacyjny",
    title: "Podstawa dashboardu",
    description:
      "Ten pierwszy ekran przygotowuje operacyjny szkielet dla intake, review, walidacji prawnej i handoverów.",
    cards: {
      intake: "Oczekujące intake",
      review: "Kolejka review",
      legal: "Kolejka legal"
    }
  }
};