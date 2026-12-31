import { cn } from "@/shared/lib/cn";

/** Um pedaço de volante com a diagonal marcada. */
export function Marca({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5 font-titulo text-xl font-bold", className)}>
      <svg viewBox="4 4 24 24" className="size-7" aria-hidden>
        <g fill="currentColor" fillOpacity=".45">
          <circle cx="9" cy="9" r="2.6" />
          <circle cx="16" cy="9" r="2.6" />
          <circle cx="9" cy="16" r="2.6" />
          <circle cx="23" cy="16" r="2.6" />
          <circle cx="16" cy="23" r="2.6" />
          <circle cx="23" cy="23" r="2.6" />
        </g>
        <g className="fill-sol">
          <circle cx="23" cy="9" r="3.4" />
          <circle cx="16" cy="16" r="3.4" />
          <circle cx="9" cy="23" r="3.4" />
        </g>
      </svg>
      Bolão Web
    </span>
  );
}
