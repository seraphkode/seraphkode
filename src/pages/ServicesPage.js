export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">Services</p>
        <h1 className="mt-4 text-5xl font-bold">Web solutions built for business results</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          I build websites and web apps that help businesses present their value clearly, improve trust, and turn visitors into inquiries.
        </p>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pine">01</p>
          <h2 className="mt-4 text-2xl font-bold">Business Websites</h2>
          <p className="mt-4 text-slate-600">Professional service websites for companies, agencies, consultants, and local brands.</p>
        </article>
        <article className="rounded-[1.8rem] border border-slate-200 bg-sand p-7 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">02</p>
          <h2 className="mt-4 text-2xl font-bold">Responsive Design</h2>
          <p className="mt-4 text-slate-600">Mobile-first layouts that stay polished and readable on every screen size.</p>
        </article>
        <article className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pine">03</p>
          <h2 className="mt-4 text-2xl font-bold">UI Design Systems</h2>
          <p className="mt-4 text-slate-600">Interface blocks, sections, and visual consistency for a strong modern brand presence.</p>
        </article>
        <article className="rounded-[1.8rem] border border-slate-200 bg-mist p-7 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">04</p>
          <h2 className="mt-4 text-2xl font-bold">Custom Web Apps</h2>
          <p className="mt-4 text-slate-600">Dashboards, client tools, portals, and internal systems designed around your workflow.</p>
        </article>
      </section>

      <section className="mt-16 rounded-[2rem] bg-ink px-8 py-10 text-white shadow-soft">
        <h2 className="text-3xl font-bold">Best fit for</h2>
        <p className="mt-4 max-w-3xl text-slate-300">
          Startups, business owners, freelancers, service providers, agencies, and teams that need a serious web presence with room to scale.
        </p>
      </section>
    </main>
  );
}
