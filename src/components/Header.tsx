import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mock";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#002D62]/95 backdrop-blur-md shadow-lg shadow-[#002D62]/20"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8 md:py-4">
        <a href="#accueil" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00AEEF] text-sm font-bold text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 md:h-11 md:w-11">
            RF
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-[Syne] text-base font-bold tracking-wide text-white md:text-lg">
              Réseau France
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/70 sm:block">
              Associations & Territoires
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute inset-x-2 bottom-1 h-0.5 origin-left scale-x-0 bg-[#00AEEF] transition-transform duration-300 hover:scale-x-100 group-hover:scale-x-100" />
              <span className="pointer-events-none absolute inset-0 rounded-lg bg-white/0 transition-colors duration-300 hover:bg-white/10" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            aria-label="Ouvrir la recherche"
            onClick={() => setSearchOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#00AEEF] hover:bg-[#00AEEF]/20"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <a
            href="#membres"
            className="hidden rounded-full bg-[#00AEEF] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#00AEEF]/30 transition hover:bg-[#33c2f5] hover:shadow-[#00AEEF]/50 sm:inline-flex"
          >
            Espace membres
          </a>
          <button
            type="button"
            aria-label="Menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-white/10 bg-[#002D62]/98 px-4 py-3 md:px-8"
          >
            <div className="mx-auto flex max-w-7xl gap-2">
              <input
                type="search"
                placeholder="Rechercher une actualité, une association, un document..."
                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#00AEEF]"
              />
              <button
                type="button"
                className="rounded-xl bg-[#00AEEF] px-5 text-sm font-semibold text-white"
              >
                Chercher
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#002D62] lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-white/90 transition hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#membres"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-[#00AEEF] px-4 py-3 text-center text-base font-semibold text-white"
              >
                Espace membres
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
