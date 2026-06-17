/** Shared content for the composition flow (desktop SVG + mobile fallback). */

export const REQUEST = {
  provider: "Soundcharts",
  detail: "×3 endpoints · DRF",
};

export const API_CRYSTAL = {
  name: "soundcharts@2.3",
  detail: "auth · pagination · gotchas",
};

export const STACK_ADAPTER = {
  name: "django-drf",
  detail: "idioms · conventions · tests",
};

export type CrystalEntry = {
  key: string;
  kind: "api" | "adapter";
  hits: string;
};

export const CRYSTAL_SAMPLES: CrystalEntry[] = [
  { key: "stripe@v1", kind: "api", hits: "3.1k" },
  { key: "django-drf", kind: "adapter", hits: "4.4k" },
  { key: "soundcharts@2.3", kind: "api", hits: "1.2k" },
  { key: "nextjs-app-router", kind: "adapter", hits: "5.6k" },
  { key: "openai@v1", kind: "api", hits: "6.0k" },
];

export const CRYSTAL_COUNT = "1,240 crystals";

export const FLYWHEEL_NOTE =
  "verified · versioned · hardens with use — the registry compounds";
