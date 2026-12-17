"use client";

import * as React from "react";
import { DayPicker, DayFlag, SelectionState, UI } from "react-day-picker";
import {
  IconChevronLeft as ChevronLeft,
  IconChevronRight as ChevronRight,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

function Chevron({ orientation, className }: { className?: string; orientation?: "up" | "down" | "left" | "right" }) {
  const Icon =
    orientation === "right"
      ? ChevronRight
      : orientation === "left"
        ? ChevronLeft
        : ChevronRight;
  return <Icon className={cn("h-4 w-4", className)} />;
}

export type CalendarProps = Omit<
  React.ComponentProps<typeof DayPicker>,
  "mode" | "required" | "selected" | "onSelect"
> & {
  selected?: Date | undefined;
  onSelect?: (day: Date | undefined) => void;
};

export function Calendar({ className, showOutsideDays = true, selected, onSelect, ...props }: CalendarProps) {
  return (
    <DayPicker
      mode="single"
      required
      showOutsideDays={showOutsideDays}
      selected={selected}
      onSelect={onSelect}
      className={cn("p-1", className)}
      classNames={{
        [UI.MonthGrid]: "w-full border-collapse",
        [UI.Nav]: "flex items-center justify-between",
        [UI.CaptionLabel]: "text-sm font-semibold text-slate-900 dark:text-slate-100",
        [UI.PreviousMonthButton]:
          "flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200",
        [UI.NextMonthButton]:
          "flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200",
        [UI.Weekdays]: "flex",
        [UI.Weekday]: "flex h-9 w-9 items-center justify-center text-xs font-medium text-ink-muted",
        [UI.Week]: "mt-0.5 flex w-full",
        [UI.Day]: "h-9 w-9 p-0 text-center text-sm",
        [UI.DayButton]: cn(
          "flex h-9 w-9 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
          "dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
        ),
        [DayFlag.today]: "font-bold text-brand-600 dark:text-brand-400",
        [DayFlag.outside]: "text-slate-300 dark:text-slate-700",
        [DayFlag.disabled]: "pointer-events-none text-slate-300 dark:text-slate-700",
        [DayFlag.focused]: "outline-none",
        [SelectionState.selected]:
          "!bg-brand-600 !text-white hover:!bg-brand-600 dark:!bg-brand-600 dark:hover:!bg-brand-600",
      }}
      components={{ Chevron }}
      {...props}
    />
  );
}