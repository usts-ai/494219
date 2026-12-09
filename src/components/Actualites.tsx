import React from "react";
import { motion } from "framer-motion";
import { actualites } from "../data/mock";

const Actualites: React.FC = () => {
  const une = actualites.find((a) => a.une) ?? actualites[0];
  const autres = actualites.filter((a) => a.id !== une.id);

  return (
    <section id="actualites" className="bg-[#F5F8FC] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
              Module actualités
            </p>
            <h2 className="font-[Syne] text-3xl font-extrabold text-[#002D62] md:text-4xl lg:text-5xl">
              À la une du réseau
            </h2>
          </div>
          <a
            href="#newsletter"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#002D62] transition hover:text-[#00AEEF]"
          >
            Voir toutes les actualités
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-3xl lg:col-span-3"
          >
            <div className="relative aspect-[16/11] overflow-hidden md:aspect-[16/10]">
              <img
                src={une.image}
                alt={une.titre}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] via-[#002D62]/40 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
              <span className="mb-3 inline-block rounded-full bg-[#00AEEF] px-3 py-1 text-xs font-semibold text-white">
                {une.categorie}
              </span>
              <h3 className="font-[Syne] text-xl font-bold text-white md:text-3xl">{une.titre}</h3>
              <p className="mt-2 max-w-xl text-sm text-white/80 md:text-base">{une.extrait}</p>
              <p className="mt-3 text-xs text-white/60">{une.date}</p>
            </div>
          </motion.article>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {autres.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ x: 4 }}
                className="group flex gap-4 overflow-hidden rounded-2xl bg-white p-3 shadow-md shadow-[#002D62]/5 ring-1 ring-[#002D62]/5 transition hover:shadow-lg"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                  <img
                    src={item.image}
                    alt={item.titre}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-center py-1 pr-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#00AEEF]">
                    {item.categorie} · {item.date}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-[Syne] text-sm font-bold text-[#002D62] sm:text-base">
                    {item.titre}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#333333]/70 sm:text-sm">{item.extrait}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Actualites;
