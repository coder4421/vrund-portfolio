import type { CSSProperties } from "react";
import { base } from "@/lib/portfolio";

export function AuroraBackground({ variant = "home" }: {
  variant?: "home" | "emerald" | "violet" | "teal" | "amber" | "rose";
}) {
  return <div aria-hidden="true" className="aurora" data-sky={variant}
    style={{
      "--night": `url(${base}/aurora.webp)`,
      "--day": `url(${base}/aurora-day.webp)`,
    } as CSSProperties} />;
}
