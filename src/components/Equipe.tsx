import React from "react";
import { motion } from "framer-motion";
import { equipe, competences } from "../data/mock";

const Equipe: React.FC = () => {
  return (
    <section id="equipe" className="bg-white px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
              Trombinoscope
            </p>
            <h2 className="font-[Syne] text-3xl font-extrabold text-[#002D62] md:text-4xl lg:text-5xl">
              L&apos;équipe nationale
            </h2>
            <p className="mt-3 max-w-lg text-sm text-[#333333]/75 md:text-base">
              Une gouvernance engagée et un organigramme clair au service des
              associations adhérentes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {competences.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#002D62]/15 bg-[#F5F8FC] px-3 py-1.5 text-xs font-medium text-[#002D62]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((m, i) => (
            <motion.article
              key={m.nom}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl bg-[#002D62]"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={m.photo}
                  alt={m.nom}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] via-[#002D62]/20 to-transparent opacity-90 transition group-hover:opacity-100" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-[Syne] text-lg font-bold text-white">{m.nom}</h3>
                <p className="text-sm text-[#00AEEF]">{m.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Equipe;
