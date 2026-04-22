import PageShell from "../components/common/PageShell";
import ActionLink from "../components/ui/ActionLink";
import {
  businessHours,
  contactFaqs,
  contactSupportChannels,
  salonInfo,
} from "../data/siteData";

function Contact() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Contact the salon in the channel that matches your day."
      description="Use WhatsApp for quick inspiration and confirmations, call when timing is urgent, or email for bridal and group planning."
      actions={
        <>
          <ActionLink href={salonInfo.whatsappHref} showArrow>
            Chat on WhatsApp
          </ActionLink>
          <ActionLink href={salonInfo.phoneHref} variant="secondary" showArrow>
            Call the Salon
          </ActionLink>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="rounded-[1.75rem] bg-rose-600 px-6 py-7 text-white shadow-[0_24px_48px_-36px_rgba(202,90,113,0.58)] sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-100">
            Visit Us
          </p>
          <h2 className="mt-4 text-4xl font-semibold">
            {salonInfo.neighborhood}
          </h2>
          <p className="mt-3 text-base leading-8 text-rose-50">
            {salonInfo.address}, {salonInfo.location}
          </p>

          <div className="mt-8 border-t border-white/20 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rose-100">
              Opening Hours
            </p>
            <div className="mt-4 space-y-3">
              {businessHours.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="font-semibold">{item.label}</span>
                  <span className="text-rose-50">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {["Open daily", salonInfo.payments].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <ActionLink href={salonInfo.phoneHref} variant="inverse">
              Call the Salon
            </ActionLink>
            <ActionLink href={salonInfo.whatsappHref} variant="subtle">
              Send a WhatsApp
            </ActionLink>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {contactSupportChannels.map((channel) => (
            <a
              key={channel.title}
              href={channel.href}
              className="hover-rise rounded-[1.55rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_18px_36px_-32px_rgba(88,56,57,0.28)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-700">
                {channel.title}
              </p>
              <p className="mt-2 text-2xl font-semibold text-salon-strong">
                {channel.detail}
              </p>
              <p className="text-sm leading-7 text-salon-copy">
                {channel.description}
              </p>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 border-t border-rose-100 pt-8 md:grid-cols-2 xl:grid-cols-4">
        {contactFaqs.map((item, index) => (
          <div
            key={item.question}
            className="rounded-[1.5rem] border border-rose-100 bg-white px-5 py-5 shadow-[0_18px_36px_-32px_rgba(88,56,57,0.24)]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-salon-strong">
              {item.question}
            </h2>
            <p className="mt-3 text-sm leading-7 text-salon-copy">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

export default Contact;
