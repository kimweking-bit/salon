import PageShell from "../components/common/PageShell";
import ActionLink from "../components/ui/ActionLink";
import { galleryImages } from "../data/siteData";

const featuredLook =
  galleryImages.find((item) => item.title === "Protective Styles") ??
  galleryImages[0];

const collectionDefinitions = [
  {
    title: "Protective Styling",
    description:
      "Neat, wearable braids, installs, and loc looks designed for comfort, longevity, and that polished first impression clients expect.",
    itemTitles: ["Protective Styles", "Wig Installs", "Loc Styling"],
  },
  {
    title: "Healthy Hair & Finish",
    description:
      "Texture-led appointments focused on softness, shine, scalp care, and movement for clients who want healthy hair to read beautifully in person.",
    itemTitles: ["Natural Hair Care", "Soft Blowouts", "Scalp Rituals"],
  },
  {
    title: "Occasion Beauty",
    description:
      "Bridal mornings, soft glam appointments, and detail-led finishing work made for events, content, and big days that start early and run long.",
    itemTitles: ["Bridal Looks", "Soft Glam Beauty", "Nail Finishes"],
  },
];

const galleryCollections = collectionDefinitions.map((collection) => ({
  ...collection,
  items: collection.itemTitles
    .map((title) => galleryImages.find((item) => item.title === title))
    .filter(Boolean),
}));

const totalLooks = galleryCollections.reduce(
  (total, collection) => total + collection.items.length,
  0,
);
const staggeredEntryClasses = [
  "animate-delay-1",
  "animate-delay-2",
  "animate-delay-3",
  "animate-delay-4",
];

function SupportingLook({ item, delayClass }) {
  return (
    <article
      className={`hover-rise overflow-hidden rounded-[1.6rem] border border-rose-100 bg-white shadow-[0_18px_36px_-32px_rgba(88,56,57,0.3)] animate-fade-up ${delayClass}`}
    >
      <div className="media-frame bg-rose-50">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="aspect-[4/4.2] h-full w-full object-cover"
        />
      </div>

      <div className="px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
          {item.category}
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-salon-strong">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-salon-copy">{item.caption}</p>
      </div>
    </article>
  );
}

function GalleryCollection({ collection, index }) {
  const leadItem = collection.items[0];
  const supportingItems = collection.items.slice(1);
  const isReversed = index % 2 === 1;

  return (
    <section className="grid gap-6 border-t border-rose-100 pt-7 lg:grid-cols-[220px_1fr]">
      <div className="animate-fade-up">
        <p className="eyebrow-label">{collection.title}</p>
        <p className="mt-4 text-sm leading-7 text-salon-copy">
          {collection.description}
        </p>
        <div className="mt-6 rounded-[1.35rem] border border-rose-100 bg-[linear-gradient(180deg,rgba(255,246,244,0.92)_0%,rgba(255,255,255,0.98)_100%)] px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
            {collection.items.length} curated looks
          </p>
          <p className="mt-2 text-sm leading-7 text-salon-copy">
            Clean framing, stronger color rhythm, and quicker scanning on
            mobile.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {leadItem ? (
          <article className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div className={`${isReversed ? "lg:order-2" : ""} animate-fade-up animate-delay-1`}>
              <div className="group relative overflow-hidden rounded-[1.95rem] bg-rose-50 shadow-[0_24px_48px_-36px_rgba(88,56,57,0.36)]">
                <img
                  src={leadItem.image}
                  alt={leadItem.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(59,32,35,0.72)] via-transparent to-transparent" />
              </div>
            </div>

            <div className={`${isReversed ? "lg:order-1" : ""} animate-fade-up animate-delay-2`}>
              <div className="rounded-[1.7rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_20px_40px_-34px_rgba(88,56,57,0.3)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                  Lead look
                </p>
                <h2 className="mt-3 text-4xl font-semibold text-salon-strong sm:text-[2.8rem]">
                  {leadItem.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-salon-copy">
                  {leadItem.caption}
                </p>

                <div className="mt-6 grid gap-4 border-t border-rose-100 pt-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salon-muted">
                      Category
                    </p>
                    <p className="mt-2 text-lg font-semibold text-salon-strong">
                      {leadItem.category}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-salon-muted">
                      Visual direction
                    </p>
                    <p className="mt-2 text-sm leading-7 text-salon-copy">
                      Stronger hierarchy, richer warmth, and a preview style
                      that feels better on the move.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {supportingItems.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {supportingItems.map((item, itemIndex) => (
              <SupportingLook
                key={item.title}
                item={item}
                delayClass={staggeredEntryClasses[itemIndex + 2] ?? "animate-delay-2"}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <PageShell
      eyebrow="Gallery"
      title="A salon portfolio curated for Nairobi clients scrolling on mobile."
      description="Protective styles, bridal glam, healthy-hair finishes, and nail detail are grouped into cleaner edits so the work feels premium before a client even taps into a full image."
      actions={
        <>
          <ActionLink to="/booking" showArrow>
            Book a Look
          </ActionLink>
          <ActionLink to="/services" variant="secondary" showArrow>
            See Services
          </ActionLink>
        </>
      }
    >
      <div className="grid gap-6 border-b border-rose-100 pb-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <div className="flex items-center gap-4 animate-fade-up">
            <span className="h-px w-12 bg-rose-300" />
            <p className="eyebrow-label">Portfolio Edit</p>
          </div>

          <h2 className="mt-6 text-4xl font-semibold text-salon-strong sm:text-5xl animate-fade-up animate-delay-1">
            The work should feel composed before a client finishes the first scroll.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-salon-copy animate-fade-up animate-delay-2">
            We tightened the structure, cut back the repeated-card feeling, and
            grouped images into clearer service-led edits that suit protective
            styles, event beauty, and healthy-hair appointments.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { value: totalLooks, label: "Portfolio looks" },
              { value: galleryCollections.length, label: "Curated edits" },
              { value: "Mobile", label: "First impression" },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`hover-rise rounded-[1.35rem] border border-rose-100 bg-white px-4 py-4 shadow-[0_18px_34px_-30px_rgba(88,56,57,0.28)] animate-fade-up ${
                  staggeredEntryClasses[index] ?? "animate-delay-1"
                }`}
              >
                <p className="text-3xl font-semibold text-salon-strong">
                  {item.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-salon-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="animate-fade-up animate-delay-3">
          <div className="group relative overflow-hidden rounded-[2rem] bg-rose-50 shadow-[0_26px_52px_-38px_rgba(88,56,57,0.42)]">
            <img
              src={featuredLook.image}
              alt={featuredLook.alt}
              loading="eager"
              className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(59,32,35,0.8)] via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-100">
                Featured Look
              </p>
              <p className="mt-2 text-2xl font-semibold">{featuredLook.title}</p>
              <p className="mt-2 max-w-lg text-sm leading-7 text-rose-50">
                {featuredLook.caption}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        {galleryCollections.map((collection, index) => (
          <GalleryCollection
            key={collection.title}
            collection={collection}
            index={index}
          />
        ))}
      </div>
    </PageShell>
  );
}

export default Gallery;
