import React from "react";
import { motion } from "framer-motion";
import { raccourcis } from "../data/mock";

const Raccourcis: React.FC = () => {
  return (
    <section className="relative z-10 -mt-8 px-4 md:-mt-12 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {raccourcis.map((item, i) => (
          <motion.a
            key={item.titre}
            href={item.href}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-xl shadow-[#002D62]/10 ring-1 ring-[#002D62]/5"
          >
            <span
              className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 transition-transform duration-500 group-hover:scale-150"
              style={{ background: item.accent }}
            />
            <span
              className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl text-white"
              style={{ background: item.accent }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
            <h3 className="font-[Syne] text-lg font-bold text-[#002D62]">{item.titre}</h3>
            <p className="mt-1 text-sm text-[#333333]/75">{item.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Raccourcis;
