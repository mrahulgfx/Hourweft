"use client";

import { cn } from "@/lib/utils";
import StatsCounter from "@/components/ui/stats-counter";
import { GlowBorderCard } from "@/components/ui/glow-border-card";

// Brand blues for the hover glow (brand-300 → brand-700 and back).
const GLOW_COLORS = ["#93c5fd", "#60a5fa", "#3b82f6", "#2563eb", "#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"];

interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: number;
  display?: string;
  formatValue?: (n: number) => string;
  sub?: string;
  className?: string;
}

export function StatCard({ icon: Icon, label, value, display, formatValue, sub, className }: StatCardProps) {
  return (
    <GlowBorderCard
      width="100%"
      aspectRatio="auto"
      borderRadius="1rem"
      gradientColors={GLOW_COLORS}
      borderWidth="0.5em"
      blurAmount="0.6em"
      inset="-0.5em"
      animationDuration={6}
      className={cn(
        "group block border border-border bg-card shadow-soft transition-shadow hover:shadow-soft-lg dark:bg-card",
        className
      )}
      glowClassName="opacity-0 transition-opacity duration-300 group-hover:opacity-60"
      contentClassName="flex items-center justify-between gap-4 p-4 sm:block sm:p-5"
    >
      {/* Phones: one compact row (label left, number right); sm+: stacked card. */}
      <div className="flex min-w-0 items-center gap-2.5 sm:mb-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-500/15">
          <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
        </div>
        <span className="text-card-label text-ink-secondary">{label}</span>
      </div>
      <div className="min-w-0 text-right sm:text-left">
        <p className="text-card-metric text-slate-900 max-sm:text-[22px] dark:text-slate-100">
          {display ?? (
            <StatsCounter
              value={value ?? 0}
              duration={0.8}
              format={formatValue ?? ((n) => String(Math.round(n)))}
            />
          )}
        </p>
        {sub && <p className="text-meta mt-1 text-ink-muted">{sub}</p>}
      </div>
    </GlowBorderCard>
  );
}

export function StatSkeleton() {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:block sm:p-5">
      <div className="flex items-center gap-2.5 sm:mb-4">
        <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-20 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="flex flex-col items-end sm:items-start">
        <div className="h-6 w-20 animate-pulse rounded bg-slate-200 sm:h-8 sm:w-28 dark:bg-slate-800" />
        <div className="mt-2 h-3 w-24 animate-pulse rounded bg-slate-200 sm:w-36 dark:bg-slate-800" />
      </div>
    </div>
  );
}
