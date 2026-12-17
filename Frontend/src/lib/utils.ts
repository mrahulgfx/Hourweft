import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// The type-scale utilities in globals.css are font sizes, not colours. Without this,
// tailwind-merge reads e.g. `text-section-heading` as a colour and drops it next to `text-ink`.
const twMerge = extendTailwindMerge<"text-tabular">({
  extend: {
    classGroups: {
      "font-size": [{ text: ["page-title", "section-heading", "card-metric", "card-label", "meta"] }],
      "text-tabular": ["text-tabular"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
