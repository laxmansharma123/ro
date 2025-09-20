"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  /**
   * Background image path.
   * EASY WAY: place your image at /public/hero/ro-hero.jpg
   * and use the default value. Or pass your own path like:
   * <HeroRO bgSrc="/hero/my-bg.jpg" />
   */
  bgSrc?: string;
};

const SERVICES = [
  "RO Installation",
  "RO Servicing",
  "RO Repair",
  "Filter/Cartridge Change",
  "AMC Plan",
  "Water Quality Test (TDS/PPM)",
];

export default function HeroRO({ bgSrc = "/ro1.png" }: Props) {
  const [loading, setLoading] = useState(false);
  const [service, setService] = useState(SERVICES[0]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // TODO: connect to your API here
    // await fetch("/api/inquiry", { method: "POST", body: JSON.stringify({ phone, email, service, msg }) });

    setTimeout(() => {
      setLoading(false);
      alert("Thanks! We’ll contact you shortly.");
      setPhone("");
      setEmail("");
      setMsg("");
      setService(SERVICES[0]);
    }, 800);
  };

  return (
    <section className="relative w-full min-h-[80vh] md:min-h-[85vh] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={bgSrc}
          alt="Professional RO services background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* readability overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-white"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              Crystal-Clear Drinking Water,
              <span className="block mt-2">Expert RO Services at Your Doorstep</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-white/90 max-w-2xl">
              From RO installation and repair to AMC and water quality checks — get trustworthy service with
              quick response times, genuine parts, and trained technicians.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#inquiry-form"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                aria-label="Book RO service"
              >
                Book Now
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-white/70 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                aria-label="See all RO services"
              >
                Services
              </Link>
            </div>

            {/* quick highlights */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl text-xs sm:text-sm">
              {[
                "Same-Day Visit*",
                "Genuine Parts",
                "Warranty Support",
                "TDS/PPM Check",
                "Affordable AMC",
                "Citywide Coverage",
              ].map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-2 rounded-lg bg-white/10 backdrop-blur px-3 py-2"
                >
                  <span className="inline-block h-2 w-2 rounded-full bg-white" />
                  {b}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right form card */}
          <motion.div
            id="inquiry-form"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:justify-self-end"
          >
            <div className="relative rounded-2xl bg-white/95 backdrop-blur border border-white shadow-xl p-4 sm:p-6 lg:p-7 w-full max-w-md mx-auto">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Get a Quick Quote
              </h2>
              <p className="mt-1 text-sm text-gray-600">
                Share your details — our team will call you back.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Contact Number */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-800">
                    Contact Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    inputMode="tel"
                    pattern="[0-9]{10}"
                    required
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/30"
                  />
                  <p className="mt-1 text-xs text-gray-500">Digits only, e.g., 9876543210</p>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-800">
                    Email ID
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/30"
                  />
                </div>

                {/* Service Select */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-800">
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-black focus:ring-2 focus:ring-black/30"
                  >
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-800">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Describe your issue or request…"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-black focus:ring-2 focus:ring-black/30"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
                >
                  {loading ? "Submitting…" : "Submit Inquiry"}
                </button>

                {/* Quick WhatsApp CTA */}
                <a
                  href={`https://wa.me/919999999999?text=${encodeURIComponent(
                    `Hi, I need ${service}. Phone: ${phone || "-"}, Email: ${email || "-"}`
                  )}`}
                  target="_blank"
                  className="block text-center text-sm font-medium text-green-600 hover:underline"
                >
                  Or WhatsApp us instantly
                </a>
              </form>

              {/* subtle animated glow */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8, repeat: Infinity, repeatType: "mirror" }}
                className="pointer-events-none absolute -inset-0.5 rounded-2xl"
                style={{
                  background:
                    "radial-gradient(600px circle at 85% 10%, rgba(0,0,0,0.06), transparent 40%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
