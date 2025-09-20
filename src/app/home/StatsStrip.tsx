"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Stat = {
  id: string;
  value: number;        // final number to count to (e.g., 450)
  suffix?: string;      // e.g., "+", "%", "Rs."
  prefix?: string;      // e.g., "Rs."
  label: string;        // sublabel
};

type Props = {
  title?: string;
  subtitle?: string;
  stats?: Stat[];
  /**
   * Keep your project’s color system:
   * - Pass a CSS color for --brandA (left) & --brandB (right) gradient
   * - --accent used for pink-ish text
   */
  gradientA?: string;
  gradientB?: string;
  accent?: string;
  /**
   * Count-up duration in ms
   */
  duration?: number;
};

// ✅ Add a safe type for CSS vars (no `any`)
type CSSVarStyle = CSSProperties & {
  ["--brandA"]?: string;
  ["--brandB"]?: string;
  ["--accent"]?: string;
};

export default function StatsStrip({
  title = "Aquafresh RO. New Edge of the Water Purifier Service!",
  subtitle = "",
  stats = [
    { id: "s1", value: 450, suffix: "+", label: "Customer Care Requests" },
    { id: "s2", value: 92, suffix: "%", label: "Positive feedback" },
    { id: "s3", value: 88, suffix: "%", label: "One day resolutions (within 24 Hours)" },
    { id: "s4", value: 1199, prefix: "Rs.", label: "Service Kit with 3 Filters" },
  ],
  gradientA,
  gradientB,
  accent,
  duration = 1200,
}: Props) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [start, setStart] = useState(false);

  // Trigger animation when section is visible
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStart(true);
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // ✅ Type-safe CSS vars (no any)
  const styleVar: CSSVarStyle = {
    ["--brandA"]: gradientA ?? "#4c1d95", // purple-900
    ["--brandB"]: gradientB ?? "#312e81", // indigo-900
    ["--accent"]: accent ?? "#ec4899",    // pink-500
  };

  return (
    <section ref={rootRef} className="w-full" style={styleVar}>
      {/* Gradient band */}
      <div className="bg-[linear-gradient(135deg,var(--brandA),var(--brandB))] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          {/* Title */}
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight">
              <span className="font-bold">Aquafresh RO.</span>{" "}
              <span className="text-white/90">{title.replace(/^Aquafresh RO\.\s*/, "")}</span>
            </h2>
            {subtitle ? (
              <p className="mt-2 text-sm text-white/70">{subtitle}</p>
            ) : (
              <div className="mt-3 h-px w-full bg-white/15" />
            )}
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <StatCard key={s.id} {...s} accentDuration={duration} start={start} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  prefix,
  suffix,
  label,
  start,
  accentDuration,
}: Stat & { start: boolean; accentDuration: number }) {
  const [display, setDisplay] = useState(0);
  const startRef = useRef<number | null>(null);

  // Count-up animation (no libs)
  useEffect(() => {
    if (!start) return;

    const total = Math.max(1, accentDuration);
    const animate = (t: number) => {
      if (startRef.current === null) startRef.current = t;
      const elapsed = t - (startRef.current ?? 0);
      const p = Math.min(1, elapsed / total);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(animate);
    };
    const r = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(r);
  }, [start, value, accentDuration]);

  return (
    <div className="text-center">
      <div
        className="text-3xl sm:text-4xl font-bold"
        style={{ color: "var(--accent)" }}
      >
        {prefix ?? ""}
        {display.toLocaleString("en-IN")}
        {suffix ?? ""}
      </div>
      <div className="mt-2 text-xs sm:text-sm text-white/80">{label}</div>
    </div>
  );
}
