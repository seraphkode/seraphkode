export default function WorkPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8">
      <section className="rounded-[2rem] bg-ink px-8 py-12 text-white shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">Why Choose Me</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-bold">A practical design and development partner for modern businesses</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          I focus on useful layouts, clean front-end execution, and business messaging that helps your audience understand your value quickly.
        </p>
      </section>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <h2 className="text-2xl font-bold">Clear business communication</h2>
          <p className="mt-4 text-slate-600">Every design choice supports clarity, trust, and stronger calls to action.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <h2 className="text-2xl font-bold">Responsive first</h2>
          <p className="mt-4 text-slate-600">The experience is built to feel complete on mobile, tablet, and desktop from the start.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <h2 className="text-2xl font-bold">Startup-ready structure</h2>
          <p className="mt-4 text-slate-600">Landing pages and product sites are shaped so they can grow with your business.</p>
        </div>
        <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-soft">
          <h2 className="text-2xl font-bold">Design with intent</h2>
          <p className="mt-4 text-slate-600">The page should not only look good. It should also guide people toward contacting you.</p>
        </div>
      </section>
    </main>
  );
}
