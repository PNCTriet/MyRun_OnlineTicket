"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Camera } from "lucide-react";
import Image from "next/image";
import { Language, translations } from "./translations";

interface GalleryProps {
  language: Language;
}

export default function Gallery({ language }: GalleryProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const t = translations[language].gallery;

const galleryImages = [
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Runner at sunrise",
    span: "col-span-2 row-span-2"
  },
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Marathon finish line",
    span: "col-span-1 row-span-1"
  },
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Community celebration",
    span: "col-span-1 row-span-1"
  },
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Medal ceremony",
    span: "col-span-1 row-span-2"
  },
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Training session",
    span: "col-span-2 row-span-1"
  },
  {
    src: "/images/hero_backround_ss3_alt1.svg",
    alt: "Race preparation",
    span: "col-span-1 row-span-1"
  }
];

  return (
    <section ref={ref} className="relative py-16 md:py-24 lg:py-32 bg-myrun-black overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-radial opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-myrun-neon/10 border border-myrun-neon/30 rounded-full">
            <Camera className="w-4 h-4 md:w-5 md:h-5 text-myrun-neon" />
            <span className="text-myrun-neon uppercase tracking-widest text-xs md:text-sm font-bold">
              {t.preTitle}
            </span>
          </div>
          <h2 className="font-poppins font-bold text-3xl md:text-5xl lg:text-6xl text-white mb-4 md:mb-6">
            {t.title}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-myrun">
              {t.titleHighlight}
            </span>
          </h2>
          <p className="text-white/70 text-base md:text-lg lg:text-xl max-w-3xl mx-auto font-inter px-4">
            {t.description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4">
          {galleryImages.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative ${image.span} rounded-xl overflow-hidden cursor-pointer`}
            >
              {/* Image */}
              <div className="relative w-full h-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                
                {/* Motion Blur Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-myrun-red-hot/30 to-myrun-neon/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />

                {/* Text */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold text-sm md:text-base opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {image.alt}
                  </p>
                </div>

                {/* Border Glow on Hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-myrun-neon/50 rounded-xl transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center px-4"
        >
          <button className="group px-6 md:px-8 py-3 md:py-4 bg-myrun-charcoal/50 border-2 border-white/20 text-white font-bold rounded-full backdrop-blur-sm transition-all duration-300 hover:border-myrun-neon hover:text-myrun-neon hover:shadow-[0_0_20px_rgba(158,255,0,0.3)] inline-flex items-center gap-2 text-sm md:text-base">
            <Camera className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>{t.viewMore}</span>
          </button>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 p-6 md:p-8 bg-gradient-to-r from-myrun-charcoal/30 to-transparent border border-white/5 rounded-2xl backdrop-blur-sm"
        >
          {[
            { value: "50K+", label: t.stats.photos },
            { value: "15K+", label: t.stats.runners },
            { value: "3", label: t.stats.years },
            { value: "4.9/5", label: t.stats.rating }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-myrun-neon font-poppins mb-2">
                {stat.value}
              </div>
              <div className="text-white/60 text-xs md:text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

