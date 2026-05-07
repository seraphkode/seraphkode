export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pine">Process</p>
        <h1 className="mt-4 text-5xl font-bold">A simple path from idea to launch</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          The process stays focused so you can move from concept to a finished business-ready website without unnecessary complexity.
        </p>
      </section>

      <section className="mt-14 grid gap-5">
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <p className="text-sm font-semibold text-coral">Step 1</p>
          <h2 className="mt-2 text-2xl font-bold">Discovery</h2>
          <p className="mt-3 text-slate-600">We define your audience, offers, goals, and the kind of website or app experience you need.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-sand p-7 shadow-soft">
          <p className="text-sm font-semibold text-coral">Step 2</p>
          <h2 className="mt-2 text-2xl font-bold">Planning and design</h2>
          <p className="mt-3 text-slate-600">I shape the page flow, content hierarchy, and visual structure around your business message.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <p className="text-sm font-semibold text-coral">Step 3</p>
          <h2 className="mt-2 text-2xl font-bold">Development</h2>
          <p className="mt-3 text-slate-600">The design becomes responsive front-end code using clean React, Tailwind, and JavaScript.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-mist p-7 shadow-soft">
          <p className="text-sm font-semibold text-coral">Step 4</p>
          <h2 className="mt-2 text-2xl font-bold">Review and launch</h2>
          <p className="mt-3 text-slate-600">Final refinements are made so the site is ready to present your brand professionally.</p>
        </div>
      </section>
    </main>
  );
}
