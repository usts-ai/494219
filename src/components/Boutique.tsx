import React from "react";
import { motion } from "framer-motion";
import { produits } from "../data/mock";

const Boutique: React.FC = () => {
  return (
    <section id="boutique" className="relative overflow-hidden bg-[#F5F8FC] px-4 py-16 md:px-8 md:py-24">
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-[#00AEEF]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
              Boutique en ligne
            </p>
            <h2 className="font-[Syne] text-3xl font-extrabold text-[#002D62] md:text-4xl lg:text-5xl">
              Ressources & produits solidaires
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#333333]/75 md:text-base">
              Catalogue, panier et paiement sécurisé pour les adhérents et le grand public.
            </p>
          </div>
          <a
            href="#membres"
            className="inline-flex items-center justify-center rounded-full bg-[#002D62] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#00AEEF]"
          >
            Accéder à la boutique
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {produits.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-[#002D62]/8 ring-1 ring-[#002D62]/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.nom}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#002D62]">
                  {p.badge}
                </span>
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-[Syne] text-base font-bold text-[#002D62] md:text-lg">{p.nom}</h3>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#00AEEF]">{p.prix}</p>
                  <button
                    type="button"
                    className="rounded-full bg-[#002D62] px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-[#00AEEF]"
                  >
                    Ajouter
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Boutique;
