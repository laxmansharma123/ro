"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

type Faq = {
  q: string;
  a: string;
};

type Props = {
  heading?: string;
  subheading?: string;
  faqs?: Faq[];
  /**
   * If true, multiple items can stay open.
   * If false, only one open at a time.
   */
  allowMultiple?: boolean;
  /**
   * Accent color for borders/chevron (CSS color or Tailwind var)
   * e.g. "#06b6d4" | "var(--brand)"
   */
  accent?: string;
};

// ✅ type-safe CSS var definition (fixes "Unexpected any")
type CSSVarStyle = CSSProperties & { ["--accent"]?: string };

export default function FaqSection({
  heading = "Frequently Asked Questions",
  subheading = "Quick answers to common queries about our RO services.",
  allowMultiple = false,
  accent,
  faqs = [
    {
      q: "Which RO services do you provide?",
      a: "We handle RO installation, routine servicing, repairs, filter/cartridge replacement, AMC plans, and water quality checks (TDS/PPM).",
    },
    {
      q: "How quickly can you visit after I book?",
      a: "In most areas we offer same-day or next-day visits. Exact timing depends on technician availability and your location.",
    },
    {
      q: "Do you use genuine parts?",
      a: "Yes. We use genuine and quality-checked components compatible with major RO brands to ensure performance and warranty compliance.",
    },
    {
      q: "What is included in a standard RO service?",
      a: "Basic cleaning, TDS check, filter inspection, leak inspection, and performance testing. Any extra parts are billed only after your approval.",
    },
    {
      q: "Do you offer AMC (Annual Maintenance Contract)?",
      a: "Yes. Our AMC includes scheduled services, priority support, and discounted parts—ideal for worry-free maintenance through the year.",
    },
  ],
}: Props) {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        if (!allowMultiple) next.clear();
        next.add(i);
      }
      return next;
    });
  };

  // ✅ no `any`, build-safe
  const styleVar: CSSVarStyle | undefined = accent ? { ["--accent"]: accent } : undefined;

  return (
    <section className="w-full py-12 sm:py-16" style={styleVar}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600">{subheading}</p>
        </div>

        <div className="mt-8 divide-y rounded-2xl border bg-white shadow-sm">
          {faqs.map((item, i) => {
            const isOpen = openSet.has(i);
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div key={i} className="p-4 sm:p-5">
                <h3>
                  <button
                    id={buttonId}
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base sm:text-lg font-medium text-gray-900">
                      {item.q}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      style={{ color: "var(--accent, #0ea5e9)" }}
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "mt-3 max-h-64 sm:max-h-72" : "max-h-0"
                  }`}
                >
                  <p
                    className="text-sm sm:text-base leading-relaxed text-gray-700 border-l-2 pl-3"
                    style={{ borderColor: "var(--accent, #0ea5e9)" }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 text-center text-xs text-gray-500">
          Didn’t find your answer? Contact us and we’ll help right away.
        </p>
      </div>
    </section>
  );
}
