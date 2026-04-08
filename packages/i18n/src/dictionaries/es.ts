import type { Dictionary } from "../types";

export const es: Dictionary = {
  common: {
    appTitle: "Plataforma de Operaciones de Reclutamiento",
    platformLabel: "Sistema operativo de reclutamiento"
  },
  home: {
    title: "Base multilingüe para ORI-CRUIT-HUB",
    description:
      "La Fase 1 ahora incluye routing por idioma y una capa compartida de traducciones para inglés, polaco y español.",
    primaryAction: "Abrir dashboard",
    secondaryAction: "Permanecer en la vista general"
  },
  dashboard: {
    sectionLabel: "Cockpit operativo",
    title: "Base del dashboard",
    description:
      "Esta primera pantalla prepara la base operativa para intake, revisión, validación legal y handover.",
    cards: {
      intake: "Intake pendiente",
      review: "Cola de revisión",
      legal: "Cola legal"
    }
  }
};