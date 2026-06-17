export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden>
      {/* cut-gem outline */}
      <path
        d="M16 3 L27 12 L16 29 L5 12 Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* table */}
      <path d="M5 12 H27" stroke="currentColor" strokeWidth="1.4" />
      {/* crown facets */}
      <path
        d="M16 3 L11 12 M16 3 L21 12"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
      {/* pavilion facets */}
      <path
        d="M11 12 L16 29 M21 12 L16 29"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
    </svg>
  );
}
