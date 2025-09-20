"use client";

import type { ReactNode, CSSProperties } from "react";

type Feature = {
  title: string;
  description: string;
  icon?: ReactNode;
  variant?: "solid" | "ring";
};

type Props = {
  heading?: string;
  subheading?: string;
  features?: Feature[];
  accent?: string; // CSS color or var(--brand)
};

function DefaultIcons() {
  return {
    filter: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path d="M3 4h18M5 8h14M7 12h10M9 16h6M11 20h2" />
      </svg>
    ),
    like: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <path d="M14 9V5a3 3 0 0 0-3-3l-3 9v10h9.28a2 2 0 0 0 2-1.72l1.1-7A2 2 0 0 0 18.4 10H14z" />
        <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
      </svg>
    ),
    tablet: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    gamepad: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
        <rect x="2" y="8" width="20" height="8" rx="3" />
        <path d="M7 12h4M9 10v4M16 12h.01M19 12h.01" />
      </svg>
    ),
  };
}

// 👇 add a safe type for the CSS var
type CSSVarStyle = CSSProperties & { ["--accent"]?: string };

export default function FeatureRow({
  heading = "Why Choose Us",
  subheading = "Reliable RO technology, proven quality, effortless experience, and cost-effective service.",
  accent,
  features,
}: Props) {
  const icons = DefaultIcons();

  const items: Feature[] =
    features ??
    [
      {
        title: "Advanced Technology",
        description: "RO + UV + UF + TDS + Mineral technologies deliver clean, safe drinking water.",
        icon: icons.filter,
        variant: "ring",
      },
      {
        title: "High Quality",
        description: "Global-grade components and strict QC to ensure consistent purity.",
        icon: icons.like,
        variant: "ring",
      },
      {
        title: "Fully Automatic",
        description: "Smart functions for easy use and longer purifier life.",
        icon: icons.tablet,
        variant: "solid",
      },
      {
        title: "Low-Cost Servicing",
        description: "Affordable after-sales service compared to market alternatives.",
        icon: icons.gamepad,
        variant: "ring",
      },
    ];

  // ✅ no 'any' — fully typed CSS var
  const styleVar: CSSVarStyle | undefined = accent ? { ["--accent"]: accent } : undefined;

  return (
    <section className="w-full py-12 sm:py-16" style={styleVar}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600">{subheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((f, i) => (
            <div key={i} className="rounded-2xl border bg-white p-6 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full">
                <div
                  className={[
                    "flex h-12 w-12 items-center justify-center rounded-full",
                    f.variant === "solid"
                      ? "bg-[radial-gradient(110%_110%_at_30%_10%,_var(--accent,_#06b6d4),_#6366f1)] text-white"
                      : "border-2",
                  ].join(" ")}
                  style={styleVar}
                >
                  <span className={f.variant === "solid" ? "text-white" : "text-[color:var(--accent,#0ea5e9)]"}>
                    {f.icon}
                  </span>
                </div>
              </div>

              <h3 className="mt-4 text-base sm:text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
