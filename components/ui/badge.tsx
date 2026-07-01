import { cn } from "@/lib/utils";

const styles = {
  Active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Trial: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  "At Risk": "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Churned: "bg-slate-500/10 text-slate-700 dark:text-slate-300"
};

export function Badge({
  children,
  tone,
  className
}: {
  children: React.ReactNode;
  tone?: keyof typeof styles;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        tone ? styles[tone] : "bg-primary/10 text-primary",
        className
      )}
    >
      {children}
    </span>
  );
}
