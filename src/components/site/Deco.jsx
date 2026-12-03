import { cn } from "@/lib/utils";

export function Star({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("block", className)} fill="currentColor">
      <path d="M12 0c1 7.2 4.8 11 12 12-7.2 1-11 4.8-12 12-1-7.2-4.8-11-12-12C7.2 11 11 7.2 12 0Z" />
    </svg>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg
      viewBox="0 0 48 24"
      aria-hidden="true"
      className={cn("block", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="square"
    >
      <path d="M0 12h44M34 3l10 9-10 9" />
    </svg>
  );
}

export function Tape({ className = "" }) {
  return <span aria-hidden="true" className={cn("tape absolute z-20", className)} />;
}

export function Label({ children, className = "" }) {
  return (
    <span className={cn("font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50", className)}>
      {children}
    </span>
  );
}