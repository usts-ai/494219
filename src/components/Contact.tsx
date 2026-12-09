import React from "react";
import { motion } from "framer-motion";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-[#F5F8FC] px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
            Contact
          </p>
          <h2 className="font-[Syne] text-3xl font-extrabold text-[#002D62] md:text-4xl">
            Écrire à l&apos;équipe
          </h2>
          <p className="mt-3 text-sm text-[#333333]/75 md:text-base">
            Formulaire de contact et localisation. Réponse sous 48 heures ouvrées.
          </p>

          <div className="mt-8 space-y-4 text-sm text-[#333333]">
            <p>
              <span className="font-semibold text-[#002D62]">Adresse :</span> 18 avenue
              de la République, 75011 Paris
            </p>
            <p>
              <span className="font-semibold text-[#002D62]">Téléphone :</span> 01 40 00
              00 00
            </p>
            <p>
              <span className="font-semibold text-[#002D62]">E-mail :</span>{" "}
              contact@reseau-france.fr
            </p>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#00AEEF] transition hover:text-[#002D62]"
            >
              Suivre la page Facebook
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl bg-white p-6 shadow-xl shadow-[#002D62]/8 ring-1 ring-[#002D62]/5 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Nom"
              className="rounded-xl border border-[#002D62]/15 bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#00AEEF]"
            />
            <input
              type="email"
              placeholder="E-mail"
              className="rounded-xl border border-[#002D62]/15 bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#00AEEF]"
            />
          </div>
          <input
            type="text"
            placeholder="Sujet"
            className="mt-4 w-full rounded-xl border border-[#002D62]/15 bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#00AEEF]"
          />
          <textarea
            rows={4}
            placeholder="Votre message"
            className="mt-4 w-full resize-none rounded-xl border border-[#002D62]/15 bg-[#F5F8FC] px-4 py-3 text-sm outline-none focus:border-[#00AEEF]"
          />
          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-[#002D62] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#00AEEF] sm:w-auto"
          >
            Envoyer le message
          </button>
        </motion.form>
      </div>

      <div className="mx-auto mt-10 max-w-7xl overflow-hidden rounded-3xl ring-1 ring-[#002D62]/10">
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80"
          alt="Carte de localisation Paris"
          className="h-48 w-full object-cover md:h-64"
        />
      </div>
    </section>
  );
};

export default Contact;
