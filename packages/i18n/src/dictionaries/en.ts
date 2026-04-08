import type { Dictionary } from "../types";

export const en: Dictionary = {
  common: {
    appTitle: "Recruitment Operations Platform",
    platformLabel: "Operational recruitment system"
  },
  home: {
    title: "Multilingual foundation for ORI-CRUIT-HUB",
    description:
      "Phase 1 now includes locale-aware routing and a shared translation layer for English, Polish, and Spanish.",
    primaryAction: "Open dashboard",
    secondaryAction: "Stay on overview"
  },
  dashboard: {
    sectionLabel: "Operational cockpit",
    title: "Dashboard foundation",
    description:
      "This first screen prepares the operational shell for intake, review, legal validation, and handover workflows.",
    cards: {
      intake: "Pending intake",
      review: "Review queue",
      legal: "Legal queue"
    }
  }
};