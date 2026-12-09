import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { associations } from "../data/mock";

const Annuaire: React.FC = () => {
  const [filtre, setFiltre] = useState("Toutes");
  const regions = ["Toutes", ...Array.from(new Set(associations.map((a) => a.region)))];
  const liste =
    filtre === "Toutes" ? associations : associations.filter((a) => a.region === filtre);

  return (
    <section id="annuaire" className="bg-white px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 md:mb-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
            Annuaire des associations
          </p>
          <h2 className="font-[Syne] text-3xl font-extrabold text-[#002D62] md:text-4xl lg:text-5xl">
            Trouver un relais en région
          </h2>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setFiltre(r)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                filtre === r
                  ? "bg-[#002D62] text-white shadow-lg shadow-[#002D62]/25"
                  : "bg-[#F5F8FC] text-[#333333] hover:bg-[#00AEEF]/15"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {liste.map((asso) => (
              <motion.article
                key={asso.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -6 }}
                className="flex flex-col rounded-3xl border border-[#002D62]/8 bg-[#F5F8FC] p-5 transition hover:border-[#00AEEF] hover:shadow-xl hover:shadow-[#00AEEF]/10"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#002D62] font-[Syne] text-sm font-bold text-white">
                    {asso.nom
                      .split(" ")
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <div>
                    <h3 className="font-[Syne] text-lg font-bold text-[#002D62]">{asso.nom}</h3>
                    <p className="text-xs font-medium text-[#00AEEF]">{asso.region}</p>
                  </div>
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-[#333333]/80">{asso.descriptif}</p>
                <div className="space-y-1 border-t border-[#002D62]/10 pt-4 text-xs text-[#333333]/70">
                  <p>
                    <span className="font-semibold text-[#002D62]">Responsable :</span> {asso.responsable}
                  </p>
                  <p>{asso.adresse}</p>
                  <p>{asso.telephone}</p>
                </div>
                <a
                  href={asso.site}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#00AEEF] transition hover:text-[#002D62]"
                >
                  Visiter le site
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Annuaire;
