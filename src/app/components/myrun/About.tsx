"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Users, Award, Heart } from "lucide-react";
import { Language, translations } from "./translations";

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const t = translations[language].about;

  const features = [
    {
      icon: Zap,
      title: t.features.speed.title,
      description: t.features.speed.description
    },
    {
      icon: Users,
      title: t.features.community.title,
      description: t.features.community.description
    },
    {
      icon: Award,
      title: t.features.award.title,
      description: t.features.award.description
    },
    {
      icon: Heart,
      title: t.features.health.title,
      description: t.features.health.description
    }
  ];

  return (
    <section ref={ref} className="relative py-16 md:py-24 lg:py-32 bg-myrun-black overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial opacity-20" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-radial opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="h-1 w-16 md:w-20 bg-gradient-myrun" />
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
          <p className="text-white/70 text-base md:text-lg lg:text-xl max-w-3xl font-inter leading-relaxed">
            {t.description}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                className="group relative p-6 md:p-8 bg-myrun-charcoal/30 border border-white/5 rounded-2xl backdrop-blur-sm hover:border-myrun-neon/50 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 md:mb-6 inline-flex p-3 md:p-4 bg-gradient-myrun rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-poppins font-bold text-xl md:text-2xl text-white mb-2 md:mb-3">
                  {feature.title}
                </h3>
                <p className="text-white/60 font-inter leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-myrun opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 md:mt-20 text-center"
        >
          <div className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-r from-myrun-red-hot/10 via-myrun-orange/10 to-transparent border-l-4 border-myrun-neon rounded-r-2xl">
            <p className="font-poppins text-xl md:text-2xl lg:text-3xl text-white/90 italic mb-4">
              &quot;{t.quote}&quot;
            </p>
            <div className="flex items-center justify-center gap-2 text-myrun-neon">
              <div className="w-8 md:w-12 h-0.5 bg-myrun-neon" />
              <span className="uppercase tracking-widest text-xs md:text-sm font-bold">{t.quoteAuthor}</span>
              <div className="w-8 md:w-12 h-0.5 bg-myrun-neon" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
