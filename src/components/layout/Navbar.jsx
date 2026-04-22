import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigationLinks, salonInfo } from "../../data/siteData";

const baseLinkClass =
  "relative px-1 py-2 text-sm font-semibold tracking-[0.08em] text-salon-copy transition-colors duration-200 hover:text-rose-700";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100/90 bg-[rgba(255,250,248,0.97)] shadow-[0_18px_34px_-30px_rgba(88,56,57,0.5)]">
      <div className="border-b border-rose-100/80 bg-[linear-gradient(90deg,rgba(255,244,242,0.92)_0%,rgba(255,251,248,0.92)_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-salon-muted">
            <div className="hidden items-center gap-4 sm:flex">
              <span className="inline-flex items-center gap-2 text-rose-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open Daily
              </span>
              <span>{salonInfo.neighborhood}</span>
              <span>{salonInfo.payments}</span>
            </div>

            <a
              href={salonInfo.whatsappHref}
              className="ml-auto text-rose-700 hover:text-rose-600"
            >
              WhatsApp bookings
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between gap-5">
          <NavLink
            to="/"
            className="group flex min-w-0 items-center gap-3 rounded-[1.35rem] border border-rose-100 bg-white/90 px-3 py-2.5 shadow-[0_18px_34px_-30px_rgba(88,56,57,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-200"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose-200 bg-[linear-gradient(135deg,rgba(255,241,238,1)_0%,rgba(255,255,255,1)_100%)] text-xs font-extrabold uppercase tracking-[0.28em] text-rose-700">
              RG
            </div>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold tracking-tight text-salon-strong sm:text-[1.45rem]">
                {salonInfo.name}
              </p>
              <p className="hidden text-[0.68rem] uppercase tracking-[0.24em] text-salon-muted sm:block">
                Kilimani, Nairobi
              </p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `${baseLinkClass} ${
                    isActive
                      ? "text-rose-700 after:absolute after:-bottom-3 after:left-0 after:h-0.5 after:w-full after:bg-rose-600"
                      : ""
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={salonInfo.phoneHref}
              className="rounded-full border border-rose-200 bg-white px-3.5 py-2 text-sm font-semibold text-salon-copy shadow-[0_14px_24px_-22px_rgba(88,56,57,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-rose-300 hover:text-rose-700"
            >
              Call
            </a>
            <NavLink
              to="/booking"
              className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_18px_32px_-22px_rgba(202,90,113,0.88)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-500"
            >
              Book Now
            </NavLink>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-rose-100 bg-white p-2.5 text-salon-copy shadow-[0_14px_26px_-24px_rgba(88,56,57,0.4)] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span className="sr-only">Open menu</span>
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          className="mx-auto max-w-6xl px-4 pb-4 md:hidden animate-fade-up"
          aria-label="Mobile"
        >
          <div className="rounded-[1.7rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,247,246,0.94)_100%)] px-4 py-3 shadow-[0_22px_38px_-32px_rgba(88,56,57,0.38)]">
            {navigationLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `block border-b border-rose-100 px-2 py-3 text-sm font-semibold ${
                    isActive
                      ? "text-rose-700"
                      : "text-salon-copy hover:text-rose-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={salonInfo.phoneHref}
                className="rounded-[1.25rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,246,244,1)_0%,rgba(255,255,255,1)_100%)] px-4 py-3 text-sm font-semibold text-salon-copy"
              >
                Call the salon
              </a>
              <a
                href={salonInfo.whatsappHref}
                className="rounded-[1.25rem] border border-rose-200 bg-white px-4 py-3 text-sm font-semibold text-rose-700"
              >
                WhatsApp us
              </a>
            </div>

            <div className="mt-4 rounded-[1.5rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,244,242,0.78)_0%,rgba(255,255,255,0.96)_100%)] px-4 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-700">
                Visit
              </p>
              <div className="mt-2 space-y-1 text-sm text-salon-copy">
                <p>{salonInfo.address}</p>
                <p>{salonInfo.location}</p>
                <p className="text-rose-700">{salonInfo.payments}</p>
              </div>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export default Navbar;
