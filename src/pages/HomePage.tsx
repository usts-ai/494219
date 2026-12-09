import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Raccourcis from "../components/Raccourcis";
import Actualites from "../components/Actualites";
import CarteRegions from "../components/CarteRegions";
import Annuaire from "../components/Annuaire";
import Boutique from "../components/Boutique";
import Equipe from "../components/Equipe";
import Membres from "../components/Membres";
import Partenaires from "../components/Partenaires";
import Newsletter from "../components/Newsletter";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-[Figtree] text-[#333333] antialiased">
      <Header />
      <main>
        <Hero />
        <Raccourcis />
        <Actualites />
        <CarteRegions />
        <Annuaire />
        <Boutique />
        <Equipe />
        <Membres />
        <Partenaires />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
};

export default HomePage;
