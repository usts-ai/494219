import React from "react";
import { motion } from "framer-motion";
import { partenaires } from "../data/mock";

const Partenaires: React.FC = () => {
  return (
    <section className="border-y border-[#002D62]/8 bg-[#F5F8FC] px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
          Nos partenaires
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {partenaires.map((p, i) => (
            <motion.a
              key={p.nom}
              href="#contact"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white px-3 py-5 shadow-sm ring-1 ring-[#002D62]/5 transition hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#002D62] font-[Syne] text-sm font-bold text-white">
                {p.initiale}
              </span>
              <span className="text-center text-[11px] font-medium text-[#333333]/80">{p.nom}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partenaires;
