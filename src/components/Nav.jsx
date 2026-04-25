import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import Cow from "./Cow.jsx";

export default function Nav({ current = "home", ctaLabel = "ORDER NOW" }) {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home", key: "home" },
    { to: "/menu", label: "Our Menu", key: "menu" },
    { to: "/#flavors", label: "Flavors", key: "flavors", disabled: true },
    { to: "/#visit", label: "Visit", key: "visit", disabled: true },
    { to: "/#about", label: "About", key: "about", disabled: true },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-30 bg-paper border-b-[1.5px] border-ink">
        <div className="flex items-center justify-between px-5 md:px-8 py-3">
          <Link to="/" className="flex items-center gap-3 font-display tracking-[0.02em]">
            <Cow className="w-[34px] h-[34px]" />
            <span className="text-[15px] md:text-[17px]">RUNAWAY COW</span>
          </Link>

          <ul className="hidden lg:flex gap-7 list-none m-0 p-0 text-[14px] font-medium">
            {links.map((l) =>
              l.disabled ? (
                <li key={l.key}>
                  <span className="relative py-1 opacity-30 cursor-not-allowed select-none">
                    {l.label}
                  </span>
                </li>
              ) : (
                <li key={l.key}>
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `relative py-1 ${
                        current === l.key || isActive ? "text-pink" : ""
                      } hover:after:content-[''] hover:after:absolute hover:after:left-0 hover:after:right-0 hover:after:-bottom-[2px] hover:after:h-[3px] hover:after:bg-pink ${
                        current === l.key
                          ? "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[2px] after:h-[3px] after:bg-pink"
                          : ""
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          <div className="flex items-center gap-3">
            <a
              className="hidden lg:inline-flex items-center gap-2 bg-ink text-cream px-3 md:px-4 py-2 rounded-full font-display text-[11px] md:text-[12px] tracking-[0.08em]"
              href="#order"
            >
              <span className="w-[7px] h-[7px] rounded-full bg-lime pulse-dot" />
              {ctaLabel}
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="lg:hidden flex flex-col justify-center gap-[5px] w-9 h-9"
            >
              <span className="block w-[22px] h-[2px] bg-ink rounded-full" />
              <span className="block w-[22px] h-[2px] bg-ink rounded-full" />
              <span className="block w-[22px] h-[2px] bg-ink rounded-full" />
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-ink/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* Slide-out drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-paper z-50 border-l-[1.5px] border-ink flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b-[1.5px] border-ink">
          <Link
            to="/"
            className="flex items-center gap-3 font-display tracking-[0.02em]"
            onClick={() => setOpen(false)}
          >
            <Cow className="w-[28px] h-[28px]" />
            <span className="text-[14px]">RUNAWAY COW</span>
          </Link>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="w-9 h-9 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <line x1="1" y1="1" x2="17" y2="17" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
              <line x1="17" y1="1" x2="1" y2="17" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="list-none m-0 p-0 flex flex-col">
            {links.map((l) =>
              l.disabled ? (
                <li key={l.key}>
                  <span className="block py-3.5 font-display text-[15px] tracking-[0.04em] uppercase border-b border-dashed border-ink/20 opacity-30 cursor-not-allowed select-none">
                    {l.label}
                  </span>
                </li>
              ) : (
                <li key={l.key}>
                  <NavLink
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block py-3.5 font-display text-[15px] tracking-[0.04em] uppercase border-b border-dashed border-ink/20 ${
                        current === l.key || isActive ? "text-pink" : ""
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="px-5 py-5 border-t-[1.5px] border-ink font-mono uppercase text-[11px] tracking-[0.1em] text-ink-2 flex flex-col gap-3">
          <div>
            <div className="font-display text-[12px] tracking-[0.04em] text-ink mb-1.5">VISIT</div>
            606 W 31st St · Chicago, IL 60616
            <br />
            12P–Close, Daily
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-display text-[12px] tracking-[0.04em] text-ink mb-0.5">CONTACT</div>
            <a href="tel:3128461626" className="hover:text-pink transition-colors">312.846.1626</a>
            <a href="mailto:hi@runawaycow.example" className="hover:text-pink transition-colors normal-case">hi@runawaycow.example</a>
          </div>
        </div>

        <div className="px-5 py-5 border-t-[1.5px] border-ink">
          <a
            href="#order"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 bg-ink text-cream px-4 py-3 rounded-full font-display text-[12px] tracking-[0.08em] w-full"
          >
            <span className="w-[7px] h-[7px] rounded-full bg-lime pulse-dot" />
            {ctaLabel}
          </a>
        </div>
      </div>
    </>
  );
}
