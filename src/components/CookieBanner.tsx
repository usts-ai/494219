import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#002D62]/95 p-4 text-white shadow-2xl backdrop-blur-md md:inset-x-auto md:bottom-6 md:right-6 md:left-auto md:w-[420px]"
        >
          <p className="text-sm leading-relaxed text-white/85">
            Ce site utilise des cookies pour mesurer l&apos;audience et améliorer
            votre expérience. Vous pouvez accepter ou refuser (conformité RGPD).
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full bg-[#00AEEF] px-4 py-2 text-xs font-semibold text-white"
            >
              Accepter
            </button>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white"
            >
              Refuser
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
