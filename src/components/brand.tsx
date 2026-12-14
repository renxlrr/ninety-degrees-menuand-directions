interface BrandProps {
  inverted?: boolean;
}

export function Brand({ inverted = false }: BrandProps) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="90 degrees">
      <span
        className={`relative grid h-10 w-10 shrink-0 place-items-center ${
          inverted ? "text-cream" : "text-espresso"
        }`}
        aria-hidden="true"
      >
        <span className="absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-primary" />
        <span className="absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-primary" />
        <span className="font-display text-lg font-extrabold tracking-[-0.08em]">90</span>
      </span>
      <span
        className={`font-display text-[1.35rem] font-semibold tracking-[-0.045em] ${
          inverted ? "text-cream" : "text-espresso"
        }`}
      >
        degrees<span className="text-primary">.</span>
      </span>
    </span>
  );
}
