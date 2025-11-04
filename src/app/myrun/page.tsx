"use client";

import { useState } from "react";
import Hero from "@/app/components/myrun/Hero";
import About from "@/app/components/myrun/About";
import RaceInfo from "@/app/components/myrun/RaceInfo";
import Gallery from "@/app/components/myrun/Gallery";
import RegisterCTA from "@/app/components/myrun/RegisterCTA";
import MyRunFooter from "@/app/components/myrun/MyRunFooter";
import LanguageToggle from "@/app/components/myrun/LanguageToggle";
import { Language, translations } from "@/app/components/myrun/translations";
import { X, Menu } from "lucide-react";

export default function MyRunPage() {
  const [language, setLanguage] = useState<Language>("vi");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  // Close mobile menu when clicking nav links
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <main className="relative bg-myrun-black scroll-smooth">
      {/* Fixed Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-myrun-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="font-poppins font-black text-xl md:text-2xl">
              <span className="text-myrun-red-hot">MY</span>
              <span className="text-myrun-orange"> RUN</span>
              <span className="text-myrun-neon"> 2026</span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              <a
                href="#about"
                className="text-white/70 hover:text-myrun-neon transition-colors text-sm font-medium uppercase tracking-wider"
              >
                {t.nav.about}
              </a>
              <a
                href="#race"
                className="text-white/70 hover:text-myrun-neon transition-colors text-sm font-medium uppercase tracking-wider"
              >
                {t.nav.distances}
              </a>
              <a
                href="#gallery"
                className="text-white/70 hover:text-myrun-neon transition-colors text-sm font-medium uppercase tracking-wider"
              >
                {t.nav.gallery}
              </a>
              
              <LanguageToggle language={language} onLanguageChange={setLanguage} />
              
              <a
                href="#register"
                className="px-6 py-2.5 bg-myrun-neon text-myrun-black font-bold rounded-full hover:scale-105 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(158,255,0,0.5)] text-sm uppercase tracking-wider"
              >
                {t.nav.register}
              </a>
            </div>

            {/* Mobile Menu Controls */}
            <div className="flex md:hidden items-center gap-3">
              <LanguageToggle language={language} onLanguageChange={setLanguage} />
              
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:text-myrun-neon transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen 
              ? 'max-h-96 opacity-100' 
              : 'max-h-0 opacity-0 pointer-events-none'
          } overflow-hidden bg-myrun-black/98 border-t border-white/5`}
        >
          <div className="px-4 py-6 space-y-4">
            <a
              href="#about"
              onClick={handleNavClick}
              className="block py-3 text-white/90 hover:text-myrun-neon transition-colors font-medium uppercase tracking-wider border-b border-white/5"
            >
              {t.nav.about}
            </a>
            <a
              href="#race"
              onClick={handleNavClick}
              className="block py-3 text-white/90 hover:text-myrun-neon transition-colors font-medium uppercase tracking-wider border-b border-white/5"
            >
              {t.nav.distances}
            </a>
            <a
              href="#gallery"
              onClick={handleNavClick}
              className="block py-3 text-white/90 hover:text-myrun-neon transition-colors font-medium uppercase tracking-wider border-b border-white/5"
            >
              {t.nav.gallery}
            </a>
            <a
              href="#register"
              onClick={handleNavClick}
              className="block w-full mt-4 px-6 py-3 bg-myrun-neon text-myrun-black text-center font-bold rounded-full hover:scale-105 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(158,255,0,0.5)] uppercase tracking-wider"
            >
              {t.nav.register}
            </a>
          </div>
        </div>
      </nav>

      {/* Page Sections */}
      <Hero language={language} />
      
      <div id="about">
        <About language={language} />
      </div>

      <div id="race">
        <RaceInfo language={language} />
      </div>

      <div id="gallery">
        <Gallery language={language} />
      </div>

      <div id="register">
        <RegisterCTA language={language} />
      </div>

      <MyRunFooter language={language} />

      {/* Floating Action Button - Desktop Only */}
      <a
        href="#register"
        className="fixed bottom-6 right-6 z-40 p-4 bg-myrun-neon text-myrun-black rounded-full shadow-lg hover:scale-110 transition-transform duration-300 hover:shadow-[0_0_30px_rgba(158,255,0,0.6)] group hidden lg:flex items-center gap-2"
        aria-label="Quick register"
      >
        <svg
          className="w-6 h-6 group-hover:rotate-12 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </a>
    </main>
  );
}

