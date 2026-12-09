import React, { useState } from "react";
import { motion } from "framer-motion";

const Newsletter: React.FC = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="newsletter" className="bg-white px-4 py-16 md:px-8 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#002D62] via-[#003d7a] to-[#00AEEF] p-6 shadow-2xl shadow-[#002D62]/25 md:p-10 lg:p-14"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">
              Newsletter RGPD
            </p>
            <h2 className="font-[Syne] text-3xl font-extrabold text-white md:text-4xl">
              Restez informé des avancées du réseau
            </h2>
            <p className="mt-3 text-sm text-white/75 md:text-base">
              Inscription avec consentement explicite. Export CSV des inscrits
              disponible côté administration CMS.
            </p>
          </div>

          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <input
              type="email"
              required
              placeholder="Votre adresse e-mail"
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 outline-none focus:border-white"
            />
            <label className="flex items-start gap-3 text-xs text-white/75">
              <input type="checkbox" required className="mt-0.5 accent-[#00AEEF]" />
              <span>
                J&apos;accepte de recevoir la newsletter et j&apos;ai pris connaissance
                de la politique de confidentialité (RGPD).
              </span>
            </label>
            <button
              type="submit"
              className="w-full rounded-2xl bg-white px-5 py-3.5 text-sm font-bold text-[#002D62] transition hover:bg-[#F5F8FC] sm:w-auto"
            >
              {sent ? "Inscription enregistrée" : "S'inscrire"}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;
