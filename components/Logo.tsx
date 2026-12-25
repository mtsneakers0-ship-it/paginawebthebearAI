export function Logo({ tamano = 30 }: { tamano?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg width={tamano} height={tamano} viewBox="30 30 140 160" aria-hidden="true" className="shrink-0">
        <rect x="40" y="68" width="24" height="28" rx="12" fill="currentColor" />
        <rect x="72" y="58" width="24" height="38" rx="12" fill="currentColor" />
        <rect x="104" y="48" width="24" height="48" rx="12" fill="currentColor" />
        <rect x="136" y="38" width="24" height="58" rx="12" className="fill-naranja" />
        <path
          d="M100 106C126 106 150 128 150 150C150 170 134 178 118 174C110 172 106 168 100 168C94 168 90 172 82 174C66 178 50 170 50 150C50 128 74 106 100 106Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-titulo text-[15px] font-extrabold tracking-[0.12em]">THE BEAR AI</span>
    </span>
  );
}