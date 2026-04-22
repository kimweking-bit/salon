function PageShell({ eyebrow, title, description, actions, children }) {
  return (
    <section className="px-4 pb-12 pt-8 sm:pb-16 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden border-b border-rose-100 pb-7 sm:pb-9">
          <div className="pointer-events-none absolute right-0 top-0 hidden h-28 w-28 rounded-full border border-rose-100 bg-[radial-gradient(circle,_rgba(255,244,242,0.96)_0%,_rgba(255,244,242,0.12)_72%,_transparent_100%)] lg:block animate-drift" />
          <div className="pointer-events-none absolute bottom-0 right-20 hidden h-px w-40 bg-gradient-to-r from-transparent via-rose-200 to-transparent lg:block" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 animate-fade-up">
                <span className="h-px w-10 bg-rose-300" />
                {eyebrow ? <p className="eyebrow-label">{eyebrow}</p> : null}
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-salon-strong sm:text-5xl lg:text-6xl animate-fade-up animate-delay-1">
                {title}
              </h1>
              {description ? (
                <p className="mt-5 max-w-2xl text-base leading-8 text-salon-copy sm:text-lg animate-fade-up animate-delay-2">
                  {description}
                </p>
              ) : null}
            </div>

            {actions ? (
              <div className="flex shrink-0 flex-wrap gap-3 animate-fade-up animate-delay-3">
                {actions}
              </div>
            ) : null}
          </div>
        </div>

        {children ? <div className="mt-7 sm:mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

export default PageShell;
