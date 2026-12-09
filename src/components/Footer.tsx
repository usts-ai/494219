import React from "react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  const socials = [
    {
      label: "Facebook",
      href: "https://facebook.com",
      path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
    },
    {
      label: "LinkedIn",
      href: "#",
      path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z",
    },
    {
      label: "YouTube",
      href: "#",
      path: "M22.5 6.5s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16.2 3 12 3 12 3h0s-4.2 0-7.4.2c-.5.1-1.4.1-2.2 1-.7.7-.9 2.3-.9 2.3S1.3 8.4 1.3 10.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.2 7.2.2 7.2.2s4.2 0 7.4-.2c.5-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8zM9.8 14.5v-5l5.2 2.5-5.2 2.5z",
    },
  ];

  const colonnes = [
    {
      titre: "Navigation",
      liens: [
        { label: "Accueil", href: "#accueil" },
        { label: "Actualités", href: "#actualites" },
        { label: "Annuaire", href: "#annuaire" },
        { label: "Boutique", href: "#boutique" },
      ],
    },
    {
      titre: "Ressources",
      liens: [
        { label: "Espace membres", href: "#membres" },
        { label: "Carte interactive", href: "#carte" },
        { label: "Trombinoscope", href: "#equipe" },
        { label: "Newsletter", href: "#newsletter" },
      ],
    },
    {
      titre: "Légal",
      liens: [
        { label: "Mentions légales", href: "#mentions" },
        { label: "Politique de cookies", href: "#cookies" },
        { label: "RGPD", href: "#rgpd" },
        { label: "Contact", href: "#contact" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#001a3a] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#00AEEF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-[#002D62]/80 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#accueil" className="mb-4 inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00AEEF] font-bold">
                RF
              </span>
              <span className="font-[Syne] text-xl font-bold">Réseau France</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Site institutionnel au service des associations en régions :
              actualités, annuaire, carte interactive, boutique et espaces
              membres.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#00AEEF] hover:bg-[#00AEEF]"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {colonnes.map((col) => (
            <div key={col.titre}>
              <h4 className="mb-4 font-[Syne] text-sm font-bold uppercase tracking-[0.15em] text-[#00AEEF]">
                {col.titre}
              </h4>
              <ul className="space-y-2">
                {col.liens.map((lien) => (
                  <li key={lien.label}>
                    <a
                      href={lien.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#00AEEF] transition-all duration-300 group-hover:w-3" />
                      {lien.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 Réseau France — Tous droits réservés</p>
          <p>Hébergement sécurisé · Conformité RGPD · Accessibilité</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
