import { NavLink } from "react-router-dom";
import { useState } from "react";
const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Why Choose Me" },
  { to: "/process", label: "Process" }
];

function navClass({ isActive }) {
  return isActive
    ? "text-sm font-semibold text-coral"
    : "text-sm font-semibold text-slate-700 transition hover:text-coral";
}

function mobileNavClass({ isActive }) {
  return isActive
    ? "text-sm font-semibold text-coral"
    : "text-sm font-semibold text-slate-700 transition hover:text-coral";
}

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="text-ink">
      <header className="relative overflow-hidden pt-24">
        <div className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
            <NavLink to="/" end className="flex items-center gap-3" onClick={closeMenu}>
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#141d34] text-sm font-semibold tracking-wide text-white">
                SK
              </span>
              <span className="flex flex-col">
                <span className="text-[1.15rem] font-semibold leading-none text-[#2e354f]">
                  Seraph Kode
                </span>
                <span className="mt-1 text-[0.62rem] uppercase tracking-[0.45em] text-slate-400">
                  Web • UI • Apps
                </span>
              </span>
            </NavLink>

            <button
              type="button"
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold lg:hidden"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
            >
              Menu
            </button>

            <div className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "rounded-full bg-[#141d34] px-6 py-3 text-sm font-semibold text-white"
                    : "rounded-full bg-[#141d34] px-6 py-3 text-sm font-semibold text-white transition hover:bg-coral"
                }
              >
                Start a Project
              </NavLink>
            </div>
          </nav>

          {isOpen ? (
            <div className="mx-6 mb-4 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-soft lg:hidden">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={mobileNavClass}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                ))}
                <NavLink to="/contact" className={mobileNavClass} onClick={closeMenu}>
                  Start a Project
                </NavLink>
              </div>
            </div>
          ) : null}
        </div>
      </header>

      {children}

      <footer className="border-t border-slate-200 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">Seraph Kode. Websites, UI design, and business web apps.</p>
          <p className="text-sm text-slate-500">Built with React, Tailwind CSS, and JavaScript.</p>
        </div>
      </footer>
    </div>
  );
}
