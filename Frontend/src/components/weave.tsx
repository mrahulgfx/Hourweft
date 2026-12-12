import { useId } from "react";
import { cn } from "@/lib/utils";

// The name drawn: fine weft threads crossing warp lines, with a few lit spans for logged hours.
const W = 600;
const H = 800;
const ROWS = Array.from({ length: 27 }, (_, i) => 24 + i * 29);
const COLS = Array.from({ length: 12 }, (_, i) => 25 + i * 50);
const LIT = [
  { row: 6, from: 75, to: 325 },
  { row: 8, from: 175, to: 525 },
  { row: 10, from: 25, to: 275 },
  { row: 12, from: 225, to: 475 },
  { row: 14, from: 125, to: 425 },
  { row: 16, from: 275, to: 575 },
  { row: 18, from: 75, to: 225 },
];

export function Weave({ className, slice = true }: { className?: string; slice?: boolean }) {
  // Unique ids: the phone band and the panel both render a weave, one of them hidden.
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio={slice ? "xMidYMid slice" : "xMidYMid meet"}
      aria-hidden="true"
      className={cn("block", className)}
    >
      <defs>
        <radialGradient id={`${id}-fade`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width={W} height={H} fill={`url(#${id}-fade)`} />
        </mask>
        <linearGradient id={`${id}-lit`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={W} y2={0}>
          <stop offset="0%" style={{ stopColor: "var(--color-brand-500)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-brand-200)" }} />
        </linearGradient>
        <filter id={`${id}-glow`} filterUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g mask={`url(#${id}-mask)`}>
        {COLS.map((x) => (
          <line key={x} x1={x} y1={0} x2={x} y2={H} className="stroke-white/10" strokeWidth={1} />
        ))}
        {ROWS.map((y) => (
          <line key={y} x1={0} y1={y} x2={W} y2={y} className="stroke-brand-300/20" strokeWidth={1} />
        ))}
        {LIT.map(({ row, from, to }, i) => (
          <g
            key={row}
            className="animate-weft-in"
            style={{ animationDelay: `${i * 60}ms`, transformBox: "fill-box", transformOrigin: "left center" }}
          >
            <line x1={from} y1={ROWS[row]} x2={to} y2={ROWS[row]} stroke={`url(#${id}-lit)`} strokeWidth={10} strokeLinecap="round" filter={`url(#${id}-glow)`} opacity={0.8} />
            <line x1={from} y1={ROWS[row]} x2={to} y2={ROWS[row]} stroke={`url(#${id}-lit)`} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}
