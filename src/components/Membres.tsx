import React from "react";
import { motion } from "framer-motion";

const Membres: React.FC = () => {
  const avantages = [
    {
      titre: "Documents exclusifs",
      texte: "Modèles, guides et comptes-rendus réservés aux adhérents.",
    },
    {
      titre: "Agenda réseau",
      texte: "Formations, webinaires et rencontres territoriales.",
    },
    {
      titre: "Tarifs préférentiels",
      texte: "Réductions boutique et accès anticipé aux nouveautés.",
    },
  ];

  return (
    <section id="membres" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1800&q=80"
          alt="Communauté associative engagée"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#002D62]/88" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#00AEEF]">
            Espaces membres
          </p>
          <h2 className="font-[Syne] text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
            Votre portail sécurisé
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">
            Connexion, rôles personnalisés et ressources mutualisées pour les
            associations, les responsables régionaux et l&apos;équipe nationale.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#00AEEF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#00AEEF]/30 transition hover:bg-white hover:text-[#002D62]"
            >
              Se connecter
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Demander un accès
            </a>
          </div>
        </div>

        <div className="grid gap-4">
          {avantages.map((a, i) => (
            <motion.div
              key={a.titre}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition hover:bg-white/15"
            >
              <h3 className="font-[Syne] text-lg font-bold text-white">{a.titre}</h3>
              <p className="mt-1 text-sm text-white/70">{a.texte}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membres;
