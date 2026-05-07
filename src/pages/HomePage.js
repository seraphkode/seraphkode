import { Link } from "react-router-dom";
import CounterCard from "../shared/CounterCard";

export default function HomePage() {
  return (
    <>
      <section id="home" className="relative mx-auto max-w-7xl px-6 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
        <div className="rounded-[2.4rem] border border-slate-200/70 bg-white/80 p-6 shadow-soft backdrop-blur md:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full border border-coral/20 bg-coral/10 px-4 py-2 text-sm font-semibold text-coral">
                  Seraph Kode
                </span>
                <span className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">
                  Responsive web design and business apps
                </span>
              </div>

              <h1 className="mt-8 max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
                Web design and apps for businesses that want a stronger online presence.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                I create service websites, startup landing pages, clean business interfaces, and custom web experiences that look sharp and work well on every screen.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to="/contact" className="rounded-full bg-coral px-7 py-4 text-center text-sm font-semibold text-white transition hover:bg-ink">
                  Book a Project Call
                </Link>
                <Link to="/services" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-center text-sm font-semibold transition hover:border-ink">
                  See What I Build
                </Link>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-3">
                <CounterCard target={25} suffix="+" description="Responsive sections built for modern brands." />
                <CounterCard target={12} suffix="+" description="UI blocks focused on clarity and trust." />
                <CounterCard target={100} suffix="%" description="Built with mobile-first attention to detail." />
              </div>
            </div>

            <div className="grid gap-5">
              <div className="rounded-[2rem] bg-ink p-7 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-coral">Current Focus</p>
                <h2 className="mt-4 text-3xl font-bold">Business websites that feel modern and easy to trust.</h2>
                <p className="mt-4 text-slate-300">
                  Built for companies, service brands, consultants, startups, and freelancers who need a better first impression online.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-[2rem] border border-slate-200 bg-white p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pine">Services</p>
                  <p className="mt-4 text-lg font-semibold">Websites, landing pages, UI design, internal tools.</p>
                </div>
                <div className="rounded-[2rem] border border-slate-200 bg-sand p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">Approach</p>
                  <p className="mt-4 text-lg font-semibold">Clear messaging, clean structure, responsive code.</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-mist p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pine">Best for</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-ink">
                  <span className="rounded-full bg-white px-4 py-2">Startups</span>
                  <span className="rounded-full bg-white px-4 py-2">Freelancers</span>
                  <span className="rounded-full bg-white px-4 py-2">Companies</span>
                  <span className="rounded-full bg-white px-4 py-2">Consultants</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-[1.8rem] border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-600 shadow-soft">Responsive websites</div>
          <div className="rounded-[1.8rem] border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-600 shadow-soft">Business landing pages</div>
          <div className="rounded-[1.8rem] border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-600 shadow-soft">UI design systems</div>
          <div className="rounded-[1.8rem] border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-600 shadow-soft">Custom web apps</div>
        </div>
      </section>

      <main>
        <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[2rem] bg-ink p-8 text-white shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">Who it serves</p>
              <h2 className="mt-4 text-4xl font-bold">Built for people who need their site to do real business work.</h2>
              <p className="mt-5 text-slate-300">
                Whether you are launching, rebranding, or improving an outdated site, the goal is the same: present your offer clearly and look professional.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <article className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">01</p>
                <h2 className="mt-4 text-2xl font-bold">Businesses</h2>
                <p className="mt-4 text-slate-600">Service pages and company websites that explain offers cleanly and build trust.</p>
              </article>
              <article className="rounded-[2rem] border border-slate-200 bg-mist p-7 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-pine">02</p>
                <h2 className="mt-4 text-2xl font-bold">Freelancers</h2>
                <p className="mt-4 text-slate-600">Portfolio and personal brand pages that feel polished without being complicated.</p>
              </article>
              <article className="rounded-[2rem] border border-slate-200 bg-sand p-7 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral">03</p>
                <h2 className="mt-4 text-2xl font-bold">Startups</h2>
                <p className="mt-4 text-slate-600">Launch pages and product-facing UI built to support traction and growth.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="rounded-[2.2rem] border border-slate-200 bg-white p-8 shadow-soft lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pine">Layout Principles</p>
                <h2 className="mt-4 text-4xl font-bold">A better homepage feels clear before it feels impressive.</h2>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[1.8rem] bg-slate-50 p-6">
                  <h3 className="text-xl font-bold">Clear offer</h3>
                  <p className="mt-3 text-slate-600">People should know what you do in the first few seconds.</p>
                </div>
                <div className="rounded-[1.8rem] bg-slate-50 p-6">
                  <h3 className="text-xl font-bold">Better trust</h3>
                  <p className="mt-3 text-slate-600">The design should make the business feel reliable and current.</p>
                </div>
                <div className="rounded-[1.8rem] bg-slate-50 p-6">
                  <h3 className="text-xl font-bold">Responsive flow</h3>
                  <p className="mt-3 text-slate-600">Every section should stay clean across mobile, tablet, and desktop.</p>
                </div>
                <div className="rounded-[1.8rem] bg-slate-50 p-6">
                  <h3 className="text-xl font-bold">Useful action</h3>
                  <p className="mt-3 text-slate-600">Calls to action should appear naturally, not feel forced or repetitive.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
          <div className="rounded-[2rem] bg-gradient-to-r from-coral to-ink px-8 py-12 text-white shadow-soft lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Ready to build</p>
                <h2 className="mt-3 text-4xl font-bold">Let’s create a homepage that attracts the right clients and presents your business properly.</h2>
                <p className="mt-4 max-w-2xl text-white/85">
                  Ideal for startups, freelancers, service brands, agencies, consultants, and companies that need a stronger digital first impression.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-ink transition hover:bg-sand"
              >
                Contact for a Project
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
