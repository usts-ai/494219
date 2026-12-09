import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { regionsCarte } from "../data/mock";

const CarteRegions: React.FC = () => {
  const [active, setActive] = useState(regionsCarte[0]);

  return (
    <section id="carte" className="relative overflow-hidden bg-[#002D62] px-4 py-16 md:px-8 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,174,239,0.25),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.08),transparent_35%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
            Carte interactive
          </p>
          <h2 className="font-[Syne] text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
            La France de votre réseau
          </h2>
          <p className="mt-3 text-sm text-white/70 md:text-base">
            Survolez une région pour accéder au contact local. Sur mobile, la carte
            devient une liste claire et accessible.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="relative hidden aspect-square max-h-[520px] w-full md:block">
            <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-2xl">
              <defs>
                <linearGradient id="mapGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00AEEF" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <path
                d="M22 26 C18 30 14 36 16 44 C18 54 24 60 26 70 C28 78 36 84 46 86 C56 88 66 84 72 76 C78 68 82 58 80 46 C78 34 72 26 62 20 C52 14 36 16 28 20 C26 21 24 24 22 26 Z"
                fill="url(#mapGrad)"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="0.6"
              />
              <ellipse cx="78" cy="88" rx="5" ry="7" fill="url(#mapGrad)" stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" />

              {regionsCarte.map((region) => {
                const isActive = active.id === region.id;
                return (
                  <g
                    key={region.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setActive(region)}
                    onClick={() => setActive(region)}
                  >
                    <motion.circle
                      cx={region.x}
                      cy={region.y}
                      r={isActive ? 3.2 : 2.2}
                      fill={isActive ? "#00AEEF" : "#ffffff"}
                      animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                      transition={{ duration: 1.4, repeat: isActive ? Infinity : 0 }}
                    />
                    {isActive && (
                      <circle
                        cx={region.x}
                        cy={region.y}
                        r="5"
                        fill="none"
                        stroke="#00AEEF"
                        strokeOpacity="0.5"
                        strokeWidth="0.4"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="space-y-3 md:hidden">
            {regionsCarte.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => setActive(region)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                  active.id === region.id
                    ? "bg-[#00AEEF] text-white shadow-lg shadow-[#00AEEF]/30"
                    : "bg-white/10 text-white hover:bg-white/15"
                }`}
              >
                <span className="font-semibold">{region.nom}</span>
                <span className="text-xs opacity-80">{region.contact}</span>
              </button>
            ))}
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md md:p-8"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-[#00AEEF]">Région sélectionnée</p>
                <h3 className="mt-2 font-[Syne] text-2xl font-bold text-white md:text-3xl">{active.nom}</h3>
                <p className="mt-4 text-sm text-white/75 md:text-base">
                  Contact local : <span className="font-semibold text-white">{active.contact}</span>
                </p>
                <p className="mt-2 text-sm text-white/60">
                  Accédez à l&apos;annuaire, aux services régionaux et aux actualités
                  du territoire en un clic.
                </p>
                <a
                  href="#annuaire"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#002D62] transition hover:bg-[#00AEEF] hover:text-white"
                >
                  Voir les associations
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 hidden grid-cols-2 gap-2 md:grid lg:grid-cols-3">
              {regionsCarte.slice(0, 6).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onMouseEnter={() => setActive(r)}
                  onClick={() => setActive(r)}
                  className={`rounded-xl px-3 py-2 text-left text-xs transition ${
                    active.id === r.id
                      ? "bg-[#00AEEF] text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {r.nom}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarteRegions;
