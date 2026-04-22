import ActionLink from "../components/ui/ActionLink";
import TestimonialCarousel from "../components/ui/TestimonialCarousel";
import { servicesData } from "../data/servicesData";
import {
  contactSupportChannels,
  galleryImages,
  heroImage,
  homeStats,
  homeTestimonials,
  homeValueHighlights,
  marketHighlights,
  salonInfo,
} from "../data/siteData";

const featuredServices = servicesData.filter((service) => service.popular).slice(0, 4);
const galleryPreview = galleryImages.slice(0, 4);
const featuredLook = galleryPreview[0];
const supportingLooks = galleryPreview.slice(1, 3);
const supportingFeature = galleryPreview[3] ?? galleryPreview[1];
const staggeredEntryClasses = [
  "animate-delay-1",
  "animate-delay-2",
  "animate-delay-3",
  "animate-delay-4",
];

function Home() {
  return (
    <div className="pb-12 sm:pb-16">
      <section className="px-4 pb-10 pt-6 sm:pb-12 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 border-b border-rose-100 pb-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-end">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 animate-fade-up">
                <p className="eyebrow-label">Nairobi Beauty Atelier</p>
                <span className="rounded-full border border-rose-100 bg-white px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-rose-700 shadow-[0_14px_24px_-22px_rgba(88,56,57,0.35)]">
                  M-Pesa + WhatsApp ready
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold leading-none text-salon-strong sm:text-5xl lg:text-[4.4rem] animate-fade-up animate-delay-1">
                Beauty appointments that fit Nairobi&apos;s pace and still feel indulgent.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-salon-copy sm:text-lg animate-fade-up animate-delay-2">
                {salonInfo.name} blends hair, nails, glam, and bridal care into
                one polished studio experience with clear KES pricing, easy
                WhatsApp confirmations, and finishes designed for workdays,
                weekends, and special events.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row animate-fade-up animate-delay-3">
                <ActionLink to="/booking" showArrow>
                  Book Appointment
                </ActionLink>
                <ActionLink to="/services" variant="secondary" showArrow>
                  Explore Services
                </ActionLink>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {homeStats.map((item, index) => (
                  <div
                    key={item.label}
                    className={`hover-rise rounded-[1.35rem] border border-rose-100 bg-white px-4 py-4 shadow-[0_18px_34px_-30px_rgba(88,56,57,0.26)] animate-fade-up ${
                      staggeredEntryClasses[index] ?? "animate-delay-1"
                    }`}
                  >
                    <p className="text-2xl font-semibold text-salon-strong sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-salon-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 lg:gap-5">
              <div className="grid gap-4 sm:grid-cols-[0.84fr_0.56fr]">
                <div className="relative rounded-[2rem] bg-[linear-gradient(145deg,rgba(255,242,239,0.98)_0%,rgba(255,255,255,0.98)_58%,rgba(251,235,228,0.92)_100%)] p-3 shadow-[0_26px_54px_-38px_rgba(88,56,57,0.42)] animate-fade-up animate-delay-2">
                  <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.92)_0%,transparent_42%)]" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/70 bg-white/92 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-rose-700 shadow-[0_12px_24px_-18px_rgba(88,56,57,0.34)] animate-drift">
                    Kilimani studio
                  </div>

                  <div className="media-frame relative overflow-hidden rounded-[1.7rem]">
                    <img
                      src={heroImage.src}
                      alt={heroImage.alt}
                      className="aspect-[4/5] w-full object-cover"
                      fetchPriority="high"
                    />
                  </div>

                  <div className="absolute bottom-6 right-6 max-w-[13rem] rounded-[1.25rem] border border-white/70 bg-white/94 px-4 py-3 shadow-[0_18px_36px_-24px_rgba(88,56,57,0.34)]">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-rose-700">
                      Friday-ready
                    </p>
                    <p className="mt-2 text-sm leading-6 text-salon-copy">
                      Send your inspo on WhatsApp and we&apos;ll help match the
                      right finish before you arrive.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="hover-rise rounded-[1.6rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_18px_34px_-30px_rgba(88,56,57,0.28)] animate-fade-up animate-delay-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                      Concierge
                    </p>
                    <p className="mt-2 text-xl font-semibold text-salon-strong">
                      Mobile-first confirmations
                    </p>
                    <p className="mt-2 text-sm leading-6 text-salon-copy">
                      Best for weekday planning, same-day timing questions, and
                      quick adjustments without a long call.
                    </p>
                  </div>

                  <div className="hover-rise rounded-[1.6rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,246,244,0.96)_0%,rgba(255,255,255,0.98)_100%)] px-5 py-5 shadow-[0_18px_34px_-30px_rgba(88,56,57,0.28)] animate-fade-up animate-delay-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                      Popular today
                    </p>
                    <div className="mt-4 space-y-4">
                      {featuredServices.slice(0, 3).map((service) => (
                        <div
                          key={service.name}
                          className="border-l-2 border-rose-200 pl-3"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-salon-strong">
                                {service.name}
                              </p>
                              <p className="truncate text-[0.68rem] uppercase tracking-[0.16em] text-salon-muted">
                                {service.category}
                              </p>
                            </div>
                            <span className="text-[0.72rem] font-semibold text-rose-700">
                              {service.duration}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 rounded-[2rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(255,244,242,0.92)_100%)] p-5 shadow-[0_20px_42px_-34px_rgba(88,56,57,0.28)] md:grid-cols-3 md:p-6">
            {marketHighlights.map((item, index) => (
              <div
                key={item.title}
                className={`border-t border-rose-100 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0 ${
                  index === 0 ? "md:border-l-0 md:pl-0" : ""
                } animate-fade-up ${staggeredEntryClasses[index] ?? "animate-delay-1"}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-7 text-salon-copy">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Signature Services</p>
              <h2 className="mt-4 text-4xl font-semibold text-salon-strong sm:text-5xl">
                Most-booked looks for Nairobi workweeks, weekends, and events.
              </h2>
            </div>

            <ActionLink to="/services" showArrow>
              See Full Menu
            </ActionLink>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {featuredServices.map((service, index) => (
              <article
                key={service.name}
                className={`hover-rise soft-shine grid gap-5 rounded-[1.75rem] border border-rose-100 bg-white p-5 shadow-[0_20px_40px_-34px_rgba(88,56,57,0.3)] animate-fade-up ${
                  staggeredEntryClasses[index] ?? "animate-delay-1"
                } sm:grid-cols-[150px_1fr]`}
              >
                <div className="media-frame rounded-[1.3rem] bg-rose-50">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>

                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                        {service.category}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-salon-strong">
                        {service.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-700">
                      {service.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-salon-copy">
                    {service.benefit}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-rose-100 pt-4">
                    <span className="text-sm text-salon-muted">{service.duration}</span>
                    <span className="text-sm font-semibold text-rose-700">
                      Book now
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow-label">Gallery Preview</p>
              <h2 className="mt-4 text-4xl font-semibold text-salon-strong sm:text-5xl">
                Braids, glam, natural hair, and nail work shown in one tighter edit.
              </h2>
              <p className="mt-4 text-base leading-8 text-salon-copy">
                The preview now reads like a polished salon lookbook instead of
                three repeated cards, so clients can scan the range quickly on
                mobile before opening the full gallery.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "A stronger lead image for immediate visual impact.",
                  "Supporting looks that show category range without clutter.",
                  "Kenyan-market cues around mobile browsing, WhatsApp, and event prep.",
                ].map((item, index) => (
                  <div
                    key={item}
                    className={`flex items-start gap-3 border-t border-rose-100 pt-3 animate-fade-up ${
                      staggeredEntryClasses[index] ?? "animate-delay-1"
                    }`}
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xs font-semibold uppercase tracking-[0.18em] text-rose-700">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-7 text-salon-copy">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <ActionLink to="/gallery" variant="secondary" showArrow>
                  View Full Gallery
                </ActionLink>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.02fr_0.98fr]">
              <article className="group relative overflow-hidden rounded-[2rem] bg-rose-50 shadow-[0_24px_48px_-36px_rgba(88,56,57,0.4)] animate-fade-up animate-delay-2">
                <img
                  src={featuredLook.image}
                  alt={featuredLook.alt}
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(59,32,35,0.88)] via-[rgba(59,32,35,0.18)] to-transparent" />
                <div className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/14 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white">
                  Lead look
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-100">
                    {featuredLook.category}
                  </p>
                  <p className="mt-2 text-2xl font-semibold">{featuredLook.title}</p>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-rose-50">
                    {featuredLook.caption}
                  </p>
                </div>
              </article>

              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {supportingLooks.map((item, index) => (
                    <article
                      key={item.title}
                      className={`hover-rise overflow-hidden rounded-[1.6rem] border border-rose-100 bg-white shadow-[0_18px_36px_-32px_rgba(88,56,57,0.32)] animate-fade-up ${
                        staggeredEntryClasses[index + 2] ?? "animate-delay-2"
                      }`}
                    >
                      <div className="media-frame">
                        <img
                          src={item.image}
                          alt={item.alt}
                          loading="lazy"
                          className="aspect-[5/4] h-full w-full object-cover"
                        />
                      </div>
                      <div className="px-4 py-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                          {item.category}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-salon-strong">
                          {item.title}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="rounded-[1.8rem] border border-rose-100 bg-[linear-gradient(145deg,rgba(255,244,242,0.96)_0%,rgba(255,255,255,0.98)_100%)] p-5 shadow-[0_20px_40px_-34px_rgba(88,56,57,0.3)] animate-fade-up animate-delay-4">
                  <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr] sm:items-start">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                        {supportingFeature.category}
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-salon-strong">
                        {supportingFeature.title}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-salon-copy">
                        {supportingFeature.caption}
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-1">
                      {marketHighlights.map((item) => (
                        <div
                          key={item.title}
                          className="border-l-2 border-rose-200 pl-3"
                        >
                          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-rose-700">
                            {item.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="eyebrow-label">Why Clients Return</p>
            <h2 className="mt-4 text-4xl font-semibold text-salon-strong sm:text-5xl">
              Better flow, clearer planning, and finishes that hold up beyond the salon chair.
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {homeValueHighlights.map((item, index) => (
              <div
                key={item.title}
                className={`hover-rise rounded-[1.6rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_18px_36px_-32px_rgba(88,56,57,0.28)] animate-fade-up ${
                  staggeredEntryClasses[index] ?? "animate-delay-1"
                }`}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-salon-strong">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-salon-copy">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[0.86fr_1.14fr]">
            <div>
              <p className="eyebrow-label">Before You Visit</p>
              <h2 className="mt-4 text-4xl font-semibold text-salon-strong sm:text-5xl">
                Fast answers when you are planning around Nairobi traffic and a full day.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-salon-copy">
                Reach the salon team the way most clients already do: call when
                timing is urgent, use WhatsApp for inspo and confirmations, or
                email for bridal and group plans.
              </p>

              <div className="mt-6 rounded-[1.6rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,246,244,0.92)_0%,rgba(255,255,255,0.98)_100%)] px-5 py-5 shadow-[0_18px_36px_-32px_rgba(88,56,57,0.28)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                  Service footprint
                </p>
                <p className="mt-3 text-sm leading-7 text-salon-copy">
                  {salonInfo.serviceFootprint}
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {contactSupportChannels.map((channel, index) => (
                <a
                  key={channel.title}
                  href={channel.href}
                  className={`hover-rise rounded-[1.55rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_18px_36px_-32px_rgba(88,56,57,0.28)] animate-fade-up ${
                    staggeredEntryClasses[index] ?? "animate-delay-1"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                    {channel.title}
                  </p>
                  <p className="mt-2 text-xl font-semibold text-salon-strong">
                    {channel.detail}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-salon-copy">
                    {channel.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="eyebrow-label">Testimonials</p>
            <h2 className="mt-4 text-4xl font-semibold text-salon-strong sm:text-5xl">
              Real Nairobi reviews, with a little more rhythm and motion.
            </h2>
          </div>

          <div className="mt-8">
            <TestimonialCarousel testimonials={homeTestimonials} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
