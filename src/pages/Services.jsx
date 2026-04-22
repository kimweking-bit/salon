import { useMemo } from "react";
import PageShell from "../components/common/PageShell";
import ActionLink from "../components/ui/ActionLink";
import { servicesData } from "../data/servicesData";
import { salonInfo, servicePromises } from "../data/siteData";

const categoryDescriptions = {
  "Hair Styling":
    "Polished finishes for office days, brunch plans, dinner looks, and that fresh salon reset before the week gets busy.",
  "Protective Styling":
    "Braids, installs, and loc care balanced for neatness, comfort, longevity, and a finish that holds up in Nairobi routines.",
  Nails:
    "Clean prep, durable detail, and self-care services that still feel elevated enough for meetings, events, and bridal prep.",
  Treatments:
    "Scalp and moisture services that support healthy hair between installs, wash days, and texture-focused styling appointments.",
  "Makeup & Bridal":
    "Soft glam, bridal artistry, and occasion beauty with longer wear for full days, photos, and event schedules.",
};

const quickServiceNotes = [
  "M-Pesa ready",
  "WhatsApp confirmations",
  "Clear KES pricing",
  "Bridal planning support",
];
const staggeredEntryClasses = [
  "animate-delay-1",
  "animate-delay-2",
  "animate-delay-3",
  "animate-delay-4",
];

function Services() {
  const servicesByCategory = useMemo(
    () =>
      servicesData.reduce((groups, service) => {
        if (!groups[service.category]) {
          groups[service.category] = [];
        }

        groups[service.category].push(service);
        return groups;
      }, {}),
    [],
  );

  return (
    <PageShell
      eyebrow="Services"
      title="Salon services priced and presented for Nairobi clients who like clarity."
      description="Compare hair, nails, treatments, glam, and bridal services with clear KES pricing, WhatsApp-friendly support, and appointment details that are easy to scan on mobile."
      actions={
        <>
          <ActionLink to="/booking" showArrow>
            Book a Service
          </ActionLink>
          <ActionLink href={salonInfo.whatsappHref} variant="secondary" showArrow>
            Ask on WhatsApp
          </ActionLink>
        </>
      }
    >
      <div className="grid gap-5 rounded-[1.9rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,244,242,0.92)_100%)] p-5 shadow-[0_22px_42px_-34px_rgba(88,56,57,0.3)] lg:grid-cols-[0.88fr_1.12fr] lg:p-6">
        <div className="animate-fade-up">
          <p className="eyebrow-label">What Stays True</p>
          <h2 className="mt-4 text-3xl font-semibold text-salon-strong sm:text-4xl">
            Clear pricing, polished prep, and easier salon planning.
          </h2>
          <p className="mt-4 text-sm leading-7 text-salon-copy">
            Clients can browse confidently, book quickly, and keep follow-up
            simple whether they are planning a weekday refresh, weekend braids,
            or bridal beauty.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {quickServiceNotes.map((item) => (
              <span
                key={item}
                className="rounded-full border border-rose-100 bg-white px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {servicePromises.map((promise, index) => (
            <div
              key={promise}
              className={`rounded-[1.45rem] border border-rose-100 bg-white px-4 py-4 shadow-[0_16px_32px_-28px_rgba(88,56,57,0.24)] animate-fade-up ${
                staggeredEntryClasses[index] ?? "animate-delay-1"
              }`}
            >
              <p className="text-sm leading-7 text-salon-copy">{promise}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {Object.entries(servicesByCategory).map(([category, items], categoryIndex) => (
          <section
            key={category}
            className="grid gap-6 border-t border-rose-100 pt-7 lg:grid-cols-[220px_1fr]"
          >
            <div className="animate-fade-up">
              <p className="eyebrow-label">{category}</p>
              <h2 className="mt-4 text-4xl font-semibold text-salon-strong">
                {category}
              </h2>
              <p className="mt-4 text-sm leading-7 text-salon-copy">
                {categoryDescriptions[category] ??
                  "Salon services presented in a clearer, easier-to-book format."}
              </p>
              <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-rose-700">
                {items.length} services in this edit
              </p>
            </div>

            <div className="space-y-4">
              {items.map((service, index) => (
                <article
                  key={service.name}
                  className={`hover-rise rounded-[1.7rem] border border-rose-100 bg-white px-4 py-4 shadow-[0_18px_38px_-32px_rgba(88,56,57,0.28)] animate-fade-up ${
                    staggeredEntryClasses[(categoryIndex + index) % staggeredEntryClasses.length] ??
                    "animate-delay-1"
                  }`}
                >
                  <div className="grid gap-4 sm:grid-cols-[130px_minmax(0,1fr)_auto] sm:items-start">
                    <div className="media-frame rounded-[1.2rem] bg-rose-50">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="aspect-[4/3] h-full w-full object-cover"
                      />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3 sm:hidden">
                        <h3 className="text-2xl font-semibold text-salon-strong">
                          {service.name}
                        </h3>
                        <span className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-700">
                          {service.price}
                        </span>
                      </div>

                      <p className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-rose-700 sm:block">
                        {service.category}
                      </p>
                      <h3 className="mt-2 hidden text-2xl font-semibold text-salon-strong sm:block">
                        {service.name}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-salon-copy">
                        {service.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.features.map((feature) => (
                          <span
                            key={feature}
                            className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-rose-700"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:items-end">
                      <div className="hidden rounded-[1.2rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,246,244,0.96)_0%,rgba(255,255,255,0.98)_100%)] px-4 py-3 text-right sm:block">
                        <p className="text-lg font-semibold text-rose-700">
                          {service.price}
                        </p>
                        <p className="mt-1 text-sm text-salon-muted">
                          {service.duration}
                        </p>
                      </div>

                      <p className="sm:hidden text-sm text-salon-muted">
                        {service.duration}
                      </p>

                      <div className="border-l-2 border-rose-200 pl-3 text-sm font-semibold text-salon-strong sm:max-w-[15rem] sm:border-l-0 sm:pl-0 sm:text-right">
                        {service.benefit}
                      </div>

                      <ActionLink to="/booking" showArrow>
                        Book Now
                      </ActionLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}

export default Services;
