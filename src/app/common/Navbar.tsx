"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = {
  name: string;
  href: string;
};

const navLinks: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" }, // base page
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const serviceLinks: NavItem[] = [
  { name: "RO Installation", href: "/services/ro-installation" },
  { name: "RO Service", href: "/services/ro-servicing" },
  { name: "RO Repair", href: "/services/ro-repair" },
  { name: "AMC Plans", href: "/services/amc" },
  { name: "Water Quality Test (TDS/PPM)", href: "/services/water-test" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  // close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="RO Service Home">
          <div className="relative h-8 w-8 rounded-lg overflow-hidden ring-1 ring-gray-200">
            {/* Placeholder logo (drop your logo.png in /public) */}
            <Image src="/ro logo.png" alt="Logo" fill sizes="32px" className="object-contain" />
          </div>
          <span className="font-semibold text-lg tracking-tight">AquaPure RO</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) =>
            link.name === "Services" ? (
              <div key={link.name} className="relative">
                <button
                  onClick={() => setServicesOpen((s) => !s)}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-1 hover:bg-gray-100 ${
                    isActive("/services") ? "text-black" : "text-gray-700"
                  }`}
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                >
                  Services
                  <svg
                    className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"
                  >
                    <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .94 1.17l-4.2 3.33a.75.75 0 0 1-.94 0l-4.2-3.33a.75.75 0 0 1 .02-1.19z" />
                  </svg>
                </button>

                {/* Services dropdown */}
                {servicesOpen && (
                  <div
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    className="absolute top-10 left-0 w-64 rounded-xl border bg-white shadow-lg p-2"
                    role="menu"
                  >
                    {serviceLinks.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 ${
                  isActive(link.href) ? "text-black" : "text-gray-700"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* CTAs (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+919999999999"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50"
          >
            {/* Phone icon */}
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 5.1 2 2 0 0 1 4.11 3h2a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L7.6 10.6a16 16 0 0 0 6 6l1.16-1.66a2 2 0 0 1 2.1-.46c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92z"/>
            </svg>
            Call
          </a>
          <a
            href="https://wa.me/919999999999?text=Hi%20AquaPure%20RO%2C%20I%20need%20service."
            target="_blank"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:opacity-90"
          >
            {/* WhatsApp icon */}
            <svg viewBox="0 0 32 32" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M19.11 17.35c-.27-.14-1.57-.77-1.81-.86-.24-.09-.42-.14-.6.14-.17.27-.69.86-.84 1.03-.15.17-.31.19-.58.07-.27-.14-1.13-.42-2.15-1.34-.79-.7-1.32-1.56-1.47-1.82-.15-.27-.02-.41.12-.55.12-.12.27-.31.41-.46.14-.15.19-.26.29-.43.1-.17.05-.32-.02-.46-.07-.14-.6-1.45-.82-1.99-.21-.5-.43-.43-.6-.44l-.52-.01c-.17 0-.46.07-.7.32-.24.25-.93.9-.93 2.2 0 1.3.95 2.56 1.09 2.73.14.17 1.87 2.86 4.54 3.92.64.28 1.14.45 1.53.58.64.2 1.22.17 1.68.1.51-.08 1.57-.64 1.79-1.25.22-.61.22-1.13.15-1.24-.07-.11-.24-.17-.5-.31z"/><path d="M26.67 5.33A13.33 13.33 0 1 0 4.6 24.67L3 29l4.49-1.56A13.33 13.33 0 1 0 26.67 5.33zm-1.41 19.93a11.32 11.32 0 0 1-5.49 3.04c-1.96.56-4.04.49-5.95-.2l-.43-.16-3.35 1.16.97-3.21-.21-.33a11.3 11.3 0 1 1 14.46-.7z"/>
            </svg>
            WhatsApp
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md hover:bg-gray-100"
          onClick={() => setIsOpen((s) => !s)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-3 space-y-1">
            <Link
              href="/"
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/") ? "bg-gray-100 text-black" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Home
            </Link>

            {/* Services Accordion */}
            <div className="border rounded-lg">
              <button
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium"
                onClick={() => setServicesOpen((s) => !s)}
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
              >
                <span>Services</span>
                <svg
                  className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 20 20" fill="currentColor"
                >
                  <path d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .94 1.17l-4.2 3.33a.75.75 0 0 1-.94 0l-4.2-3.33a.75.75 0 0 1 .02-1.19z" />
                </svg>
              </button>
              {servicesOpen && (
                <div id="mobile-services" className="px-1 pb-2">
                  {serviceLinks.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      className="block px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/about") ? "bg-gray-100 text-black" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                isActive("/contact") ? "bg-gray-100 text-black" : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              Contact
            </Link>

            {/* Mobile CTAs */}
            <div className="flex gap-2 pt-2">
              <a
                href="tel:+919999999999"
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium hover:bg-gray-50"
              >
                Call
              </a>
              <a
                href="https://wa.me/919999999999?text=Hi%20AquaPure%20RO%2C%20I%20need%20service."
                target="_blank"
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:opacity-90"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
