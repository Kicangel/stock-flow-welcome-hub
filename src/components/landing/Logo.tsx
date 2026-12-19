import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-bold tracking-tight", className)}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-primary" />
        <rect x="7" y="19" width="18" height="5" rx="1.2" className="fill-primary-foreground" />
        <rect
          x="7"
          y="12.5"
          width="13"
          height="5"
          rx="1.2"
          className="fill-primary-foreground opacity-80"
        />
        <rect x="7" y="6" width="8" height="5" rx="1.2" className="fill-signal" />
      </svg>
      <span className="text-lg">Stock Flow</span>
    </span>
  );
}
