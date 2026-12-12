"use client";

import { useMemo } from "react";
import type { WorkEntry } from "@/lib/constants";
import { categoryStyle, formatDuration, timeToMinutes } from "@/lib/format";
import { cn } from "@/lib/utils";

const START_MIN = 9 * 60;
const END_MIN = 18 * 60;
const RANGE = END_MIN - START_MIN;
const HOURS = [9, 12, 15, 18];

interface TimelineEntry extends WorkEntry {
  _start: number;
  _end: number;
}

export function TodayTimeline({ entries }: { entries: WorkEntry[] }) {
  const items = useMemo<TimelineEntry[]>(() => {
    return entries
      .filter((e) => e.startTime && e.endTime)
      .map((e) => {
        const s = timeToMinutes(e.startTime)!;
        let end = timeToMinutes(e.endTime)!;
        if (end <= s) end += 24 * 60;
        return { ...e, _start: s, _end: end };
      })
      .sort((a, b) => a._start - b._start);
  }, [entries]);

  if (items.length === 0) return null;

  return (
    <div className="relative my-2 h-52">
      {/* Hour axis runs top to bottom, matching how the blocks are placed. */}
      {HOURS.map((h) => {
        const top = ((h * 60 - START_MIN) / RANGE) * 100;
        return (
          <div key={h} className="absolute inset-x-0 flex items-center gap-3" style={{ top: `${top}%` }}>
            <span className="text-tabular w-11 -translate-y-1/2 text-xs text-ink-muted">
              {String(h).padStart(2, "0")}:00
            </span>
            <div className="flex-1 border-t border-dashed border-border" />
          </div>
        );
      })}
      {items.map((entry) => {
        const style = categoryStyle(entry.category);
        // Clip both ends to the 09:00–18:00 window so blocks outside it are not drawn in the wrong place.
        const start = Math.max(entry._start, START_MIN);
        const end = Math.min(entry._end, END_MIN);
        if (end <= start) return null;
        const top = ((start - START_MIN) / RANGE) * 100;
        const height = ((end - start) / RANGE) * 100;
        return (
          <div
            key={entry.id}
            className={cn("group absolute left-14 right-0 overflow-hidden rounded-md px-3 py-1.5 transition-colors", style.block)}
            style={{
              top: `${top}%`,
              height: `${height}%`,
            }}
            title={`${entry.project} · ${formatDuration(entry.hours)}`}
          >
            <div className={cn("absolute left-0 top-0 h-full w-1 rounded-l-md", style.dot)} />
            <p className="truncate text-xs font-semibold text-ink">
              {entry.project}
            </p>
            <p className="text-tabular truncate text-xs text-ink-muted">
              {entry.startTime!} – {entry.endTime!}
            </p>
          </div>
        );
      })}
    </div>
  );
}