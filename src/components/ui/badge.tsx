import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "accent" | "outline" | "gold";
}) {
  const variants = {
    default: "bg-white/10 text-white/75",
    accent: "bg-accent/15 text-accent-soft ring-1 ring-accent/30",
    outline: "ring-1 ring-white/20 text-white/60",
    gold: "bg-gold/12 text-gold ring-1 ring-gold/30",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] tracking-wide whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
