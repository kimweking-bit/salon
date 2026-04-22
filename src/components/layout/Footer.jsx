import { NavLink } from "react-router-dom";
import { navigationLinks, salonInfo } from "../../data/siteData";
import ActionLink from "../ui/ActionLink";

function Footer() {
  return (
    <footer className="border-t border-rose-100 px-4 pb-6 pt-10 sm:pt-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 rounded-[1.9rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,246,244,0.94)_100%)] px-6 py-6 shadow-[0_22px_42px_-34px_rgba(88,56,57,0.32)] lg:grid-cols-[1.1fr_0.75fr_0.75fr_1fr] lg:px-8">
          <div className="animate-fade-up">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-rose-300" />
              <p className="eyebrow-label">Book your glow</p>
            </div>
            <h2 className="mt-5 text-4xl font-semibold text-salon-strong">
              {salonInfo.name}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-salon-copy">
              {salonInfo.footerDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["WhatsApp friendly", salonInfo.payments, "Open daily"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-rose-100 bg-white px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-rose-700"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ActionLink to="/booking" showArrow>
                Reserve a Session
              </ActionLink>
              <ActionLink
                href={salonInfo.whatsappHref}
                variant="secondary"
                showArrow
              >
                WhatsApp Us
              </ActionLink>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-1">
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-salon-strong">
              Explore
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              {navigationLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-salon-copy hover:text-rose-700"
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="animate-fade-up animate-delay-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-salon-strong">
              Reach Us
            </h3>
            <div className="mt-4 space-y-3 text-sm text-salon-copy">
              <a href={salonInfo.phoneHref} className="block hover:text-rose-700">
                {salonInfo.phone}
              </a>
              <a href={salonInfo.whatsappHref} className="block hover:text-rose-700">
                {salonInfo.whatsapp}
              </a>
              <a href={salonInfo.emailHref} className="block hover:text-rose-700">
                {salonInfo.email}
              </a>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-3 border-l border-rose-100 pl-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-rose-700">
              Visit
            </p>
            <p className="mt-4 text-2xl font-semibold text-salon-strong">
              {salonInfo.location}
            </p>
            <p className="mt-3 text-sm leading-7 text-salon-copy">
              {salonInfo.serviceFootprint}
            </p>
            <p className="mt-3 text-sm leading-7 text-salon-copy">
              Walk-ins are welcome where availability allows, but appointments
              still get priority seating, stylist prep, and faster turnaround.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-rose-100 pt-5 text-sm text-salon-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Built for premium booking on desktop and mobile.</p>
          <p>{salonInfo.payments}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
