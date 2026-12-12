"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services/plumbing", label: "Plumbing" },
  { href: "/services/re-pipes", label: "Re-Pipes" },
  { href: "/services/hot-water-tanks", label: "Hot Water Tanks" },
  { href: "/services/boilers", label: "Boilers" },
  { href: "/services/gas-services", label: "Gas Services" },
  { href: "/services/drainage", label: "Drainage" },
  { href: "/services/backflows", label: "Backflows" },
  { href: "/services/fixture-installation", label: "Fixture Installation" },
];

const navButtonClass =
  "rounded-lg border border-[#405363] bg-[#263746] px-4 py-2 font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#3282B8] hover:bg-[#2D4253] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17212B]";

const dropdownLinkClass =
  "block rounded-lg px-4 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors duration-150 hover:bg-[#2D4253] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CB6E8]";

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      <span
        className={`absolute left-0 top-0.5 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
          open ? "translate-y-2 rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 top-[18px] h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
          open ? "-translate-y-2 -rotate-45" : ""
        }`}
      />
    </span>
  );
}

export default function Header() {
 const [menuOpen, setMenuOpen] = useState(false);
 const [servicesOpen, setServicesOpen] = useState(false);
 const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesDropdownRef = useRef<HTMLLIElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();

  const closeMenu = () => {
setMenuOpen(false);
setServicesOpen(false);
setMobileServicesOpen(false);
};

const closeServices = () => setServicesOpen(false);

  // Close the dropdown when clicking outside or pressing Escape.
  useEffect(() => {
    if (!servicesOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        servicesButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  // Close menus after client-side navigation.
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMenuOpen(false);
      setServicesOpen(false);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-[#0F1720]/95 px-3 py-3 backdrop-blur-sm sm:px-4">
      <div className="mx-auto max-w-6xl rounded-xl border border-[#405363] bg-[#17212B] px-3 shadow-lg shadow-black/20 sm:px-5">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 py-2 sm:gap-5 sm:py-3">
          {/* Logo */}
          <Link
            href="/"
            className="block shrink-0 rounded-lg bg-[#F8FAFC] p-2"
            onClick={() => {
              closeMenu();
              closeServices();
            }}
          >
            <Image
              src="/images/logo-m-blue-red-transbg.png"
              alt="ONeill Mechanical"
              width={752}
              height={483}
              priority
              className="h-auto w-20 object-contain sm:w-28 md:w-32"
            />
          </Link>

          {/* Request Service */}
          <div className="flex flex-col items-center justify-center">
            <Link
              href="/contact#request-service"
              onClick={() => {
                closeMenu();
                closeServices();
              }}
              className="rounded-lg border border-[#3282B8] bg-[#173B5F] px-3 py-2 text-center text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#245C86] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CB6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17212B] sm:px-5 sm:text-base"
            >
              Request Service
            </Link>

            <span className="mt-5 text-[10px] font-semibold uppercase tracking-[0.20em] text-[#dce7ef] sm:text-xs">
              Residential <span aria-hidden="true">•</span> Commercial
            </span>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#405363] bg-[#263746] text-[#F1F5F9] transition-colors duration-150 hover:border-[#3282B8] hover:bg-[#2D4253] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#17212B] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <HamburgerIcon open={menuOpen} />
          </button>

          {/* Desktop navigation */}
          <nav className="hidden md:block" aria-label="Main navigation">
            <ul className="flex items-center gap-2">
              {navigationLinks.map((link) => {
                if (link.label === "Services") {
                  return (
                    <li
                      key={link.href}
                      ref={servicesDropdownRef}
                      className="relative"
                    >
                      <button
                        ref={servicesButtonRef}
                        type="button"
                        onClick={() => setServicesOpen((open) => !open)}
                        aria-expanded={servicesOpen}
                        aria-controls="desktop-services-dropdown"
                        aria-haspopup="true"
                        className={`${navButtonClass} inline-flex items-center gap-2`}
                      >
                        Services

                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          className={`h-4 w-4 transition-transform duration-200 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path
                            d="m5 7 5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      {servicesOpen && (
                        <div
                          id="desktop-services-dropdown"
                          className="absolute right-0 top-full z-50 mt-3 w-64 rounded-xl border border-[#405363] bg-[#17212B] p-2 shadow-2xl shadow-black/30"
                        >
                          <Link
                            href="/services"
                            onClick={closeServices}
                            className={`${dropdownLinkClass} font-semibold text-[#8CC9F0]`}
                          >
                            View All Services
                          </Link>

                          <div className="my-2 border-t border-[#405363]" />

                          <ul>
                            {serviceLinks.map((service) => (
                              <li key={service.href}>
                                <Link
                                  href={service.href}
                                  onClick={closeServices}
                                  className={dropdownLinkClass}
                                >
                                  {service.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeServices}
                      className={navButtonClass}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

{/* Mobile navigation with expandable Services submenu */}
{menuOpen && (
  <nav
    id="mobile-navigation"
    className="border-t border-[#405363] pb-3 md:hidden"
    aria-label="Mobile navigation"
  >
    <ul className="grid gap-2 pt-3">
      {navigationLinks.map((link) => {
        if (link.label === "Services") {
          return (
            <li key={link.href}>
              <button
                type="button"
                onClick={() =>
                  setMobileServicesOpen((open) => !open)
                }
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-submenu"
                className={`${navButtonClass} flex w-full items-center justify-between text-left`}
              >
                <span>Services</span>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    d="m5 7 5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {mobileServicesOpen && (
                <div
                  id="mobile-services-submenu"
                  className="mt-2 rounded-lg border border-[#405363] bg-[#0F1720] p-2"
                >
                  <Link
                    href="/services"
                    onClick={closeMenu}
                    className={`${dropdownLinkClass} font-semibold text-[#8CC9F0]`}
                  >
                    View All Services
                  </Link>

                  <div className="my-2 border-t border-[#405363]" />

                  <ul>
                    {serviceLinks.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          onClick={closeMenu}
                          className={dropdownLinkClass}
                        >
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        }

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={closeMenu}
              className={`${navButtonClass} block w-full`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  </nav>
)}
      </div>
    </header>
  );
}