/** Shared content for the crystallization flow (desktop SVG + mobile fallback). */

export const REQUEST = {
  provider: "Soundcharts",
  detail: "×3 endpoints · Django DRF",
};

export const GENERIC_PLAN = {
  version: "API v2.3",
  note: "reusable",
};

export type RegistryEntry = {
  key: string;
  active?: boolean;
};

export const REGISTRY_SAMPLES: RegistryEntry[] = [
  { key: "soundcharts@2.3 × drf", active: true },
  { key: "stripe@v1 × fastapi" },
  { key: "openai@v1 × nextjs" },
];

export const REGISTRY_COUNT = "1,240 plans";

export const FLYWHEEL_NOTE =
  "every crystallized plan makes the next search a hit";
