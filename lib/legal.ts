/**
 * Legal identity of FMA SPORT (source: "Avis d'immatriculation" ANSD du 26/10/2026).
 * These are the defaults; the NINEA and RCCM can be overridden from Admin > Référentiels.
 * The registered office and registration date only change with a new registration notice.
 */
export const LEGAL_DEFAULTS = {
  name: "FMA SPORT",
  ninea: "013487021",
  rccm: "SN DKR 2026 A 41877",
  registeredOffice: "Dakar, Fass Paillote, Rue 22 (Ville de Dakar, Sénégal)",
  registrationDate: "26 octobre 2026 (NINEA et RCCM)",
} as const;

export function getLegalIdentity(settings: { ninea?: string | null; rccm?: string | null } | null | undefined) {
  return {
    ...LEGAL_DEFAULTS,
    ninea: settings?.ninea?.trim() || LEGAL_DEFAULTS.ninea,
    rccm: settings?.rccm?.trim() || LEGAL_DEFAULTS.rccm,
  };
}
