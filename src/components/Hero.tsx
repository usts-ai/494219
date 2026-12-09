import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const mots = ["Le réseau", "qui relie", "les territoires"];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=2000&q=80"
          alt="Réunion collaborative d'équipes associatives"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#002D62]/95 via-[#002D62]/75 to-[#00AEEF]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,174,239,0.35),transparent_55%)]" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{
              width: 80 + i * 40,
              height: 80 + i * 40,
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 20}%`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00AEEF]" />
          Site institutionnel · Boutique · Membres
        </motion.p>

        <h1 className="max-w-4xl font-[Syne] text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {mots.map((mot, i) => (
            <motion.span
              key={mot}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mr-3 inline-block md:mr-4"
            >
              {mot}
              {i === 1 ? (
                <span className="bg-gradient-to-r from-[#00AEEF] to-white bg-clip-text text-transparent">
                  {" "}
                </span>
              ) : null}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          Actualités, annuaire des associations, carte interactive de France,
          trombinoscope, boutique en ligne et espaces membres — une expérience
          fluide pour toute l&apos;organisation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#actualites"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#00AEEF] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#00AEEF]/35 transition hover:bg-white hover:text-[#002D62]"
          >
            Découvrir les actualités
            <svg
              className="transition-transform group-hover:translate-x-1"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a
            href="#carte"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/15"
          >
            Explorer la carte
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-8"
        >
          {[
            { value: "13", label: "Régions" },
            { value: "240+", label: "Associations" },
            { value: "12k", label: "Membres" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-[Syne] text-2xl font-bold text-white md:text-3xl">{stat.value}</p>
              <p className="text-xs uppercase tracking-wider text-white/60 md:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
