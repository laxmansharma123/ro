"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

type Product = {
  id: string;
  title: string;
  image: string;        // e.g. "/products/aquapure-uv.png"
  price: number;        // in INR
  rating: number;       // 0..5 (e.g. 4.5)
  description: string;  // short 1–2 lines
  href?: string;        // optional product page
};

type Props = {
  heading?: string;
  subheading?: string;
  products?: Product[];
};

function RatingStars({ rating }: { rating: number }) {
  // Produce array of 5 with full/half/empty
  const stars = useMemo(() => {
    const out: ("full" | "half" | "empty")[] = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) out.push("full");
      else if (rating > i - 1 && rating < i) out.push("half");
      else out.push("empty");
    }
    return out;
  }, [rating]);

  return (
    <div className="flex items-center" aria-label={`Rating ${rating} out of 5`}>
      {stars.map((t, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-4 w-4"
          aria-hidden="true"
          fill={t === "full" ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={t === "empty" ? 2 : t === "half" ? 2 : 0}
        >
          {t === "half" ? (
            // half star: draw star outline + left fill with clipPath
            <>
              <defs>
                <clipPath id={`half-${i}`}>
                  <rect x="0" y="0" width="12" height="24" />
                </clipPath>
              </defs>
              <path
                d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
                clipPath={`url(#half-${i})`}
                fill="currentColor"
              />
            </>
          ) : (
            <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z" />
          )}
        </svg>
      ))}
      <span className="ml-2 text-xs text-gray-600">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function ProductSection({
  heading = "Our RO Products",
  subheading = "High-quality RO systems and spares with trusted service support.",
  products = [
    {
      id: "p1",
      title: "AquaPure RO UV+UF",
      image: "/ro7.png",
      price: 8999,
      rating: 4.6,
      description: "Compact, reliable purification for small families (8–10 L/hr).",
      href: "/products/aquapure-uvuf",
    },
    {
      id: "p2",
      title: "AquaGuard RO+UV+MTDS",
      image: "/ro6.png",
      price: 12999,
      rating: 4.7,
      description: "Advanced multi-stage filtration with mineral guard technology.",
      href: "/products/aquaguard-ro-uv",
    },
    {
      id: "p3",
      title: "Premium RO with Alkaline",
      image: "/ro8.png",
      price: 15999,
      rating: 4.8,
      description: "Balanced pH and essential minerals for better-tasting water.",
      href: "/products/premium-alkaline",
    },
    {
      id: "p4",
      title: "RO Filter Cartridge Kit",
      image: "/ro9.png",
      price: 1399,
      rating: 4.5,
      description: "Complete yearly replacement kit—genuine parts, long life.",
      href: "/products/filter-kit",
    },
  ],
}: Props) {
  return (
    <section className="w-full py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{heading}</h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600">{subheading}</p>
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <article
              key={p.id}
              className="group relative flex flex-col rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-gray-50">
                <Image
                  src={p.image}
                  alt={`${p.title} product image`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  priority={false}
                />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base sm:text-lg font-semibold leading-snug line-clamp-2">
                    {p.href ? (
                      <Link href={p.href} className="hover:underline">
                        {p.title}
                      </Link>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <div className="shrink-0 rounded-lg bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white">
                    ₹ {p.price.toLocaleString("en-IN")}
                  </div>
                </div>

                <div className="mt-2">
                  <RatingStars rating={p.rating} />
                </div>

                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{p.description}</p>

                {/* CTAs */}
                <div className="mt-4 flex gap-2">
                  {p.href ? (
                    <Link
                      href={p.href}
                      className="inline-flex flex-1 items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50"
                      aria-label={`View ${p.title}`}
                    >
                      View
                    </Link>
                  ) : (
                    <button
                      className="inline-flex flex-1 items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium hover:bg-gray-50"
                      aria-label={`View ${p.title}`}
                    >
                      View
                    </button>
                  )}
                  <a
                    href={`https://wa.me/919999999999?text=${encodeURIComponent(
                      `Hi, I'm interested in "${p.title}" (₹${p.price.toLocaleString(
                        "en-IN"
                      )}). Please share details.`
                    )}`}
                    target="_blank"
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-black px-3 py-2 text-sm font-semibold text-white hover:opacity-90"
                    aria-label={`Enquire ${p.title} on WhatsApp`}
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer note (optional) */}
        <p className="mt-6 text-center text-xs text-gray-500">
          Prices are indicative. Final quote may vary based on site inspection and model.
        </p>
      </div>
    </section>
  );
}
