"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import { Language, translations } from "./translations";

interface RegisterCTAProps {
  language: Language;
}

export default function RegisterCTA({ language }: RegisterCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const t = translations[language].register;

  return (
    <section ref={ref} className="relative py-20 md:py-32 lg:py-40 bg-myrun-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-myrun-red-hot rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-myrun-neon rounded-full blur-3xl"
        />
      </div>

      {/* Light Streaks */}
      <div className="absolute top-1/3 left-0 w-full h-1 bg-gradient-to-r from-transparent via-myrun-orange to-transparent opacity-40 blur-sm" />
      <div className="absolute bottom-1/3 right-0 w-full h-0.5 bg-gradient-to-r from-transparent via-myrun-neon to-transparent opacity-30 blur-md" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6 md:mb-8"
          >
            <span className="inline-block px-4 md:px-6 py-2 md:py-3 bg-myrun-neon/10 border-2 border-myrun-neon/30 rounded-full text-myrun-neon text-xs md:text-sm font-bold uppercase tracking-widest animate-pulse">
              {t.preTitle}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-poppins font-black text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 md:mb-8 leading-tight px-4"
          >
            <span className="block">{t.title1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-myrun">
              {t.title2}
            </span>
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 text-base md:text-xl lg:text-2xl font-inter mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
          >
            {t.subtitle}
          </motion.p>

          {/* Event Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12 max-w-4xl mx-auto px-4"
          >
            {[
              { icon: Calendar, label: t.eventDate, value: t.date },
              { icon: MapPin, label: t.location, value: t.locationValue },
              { icon: Users, label: t.expected, value: t.expectedValue }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 md:p-6 bg-myrun-charcoal/30 border border-white/10 rounded-xl backdrop-blur-sm"
                >
                  <Icon className="w-6 h-6 md:w-8 md:h-8 text-myrun-neon mx-auto mb-2 md:mb-3" />
                  <div className="text-white/60 text-xs md:text-sm mb-1">{item.label}</div>
                  <div className="text-white font-bold text-sm md:text-base lg:text-lg">{item.value}</div>
                </div>
              );
            })}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center px-4"
          >
            {/* Primary CTA */}
            <button className="group relative px-8 md:px-10 py-4 md:py-5 bg-myrun-neon text-white font-bold text-base md:text-lg lg:text-xl rounded-full overflow-hidden transition-all duration-300 hover:scale-110 shadow-[0_0_30px_rgba(158,255,0,0.4)] hover:shadow-[0_0_50px_rgba(158,255,0,0.8)] flex items-center gap-2 md:gap-3 w-full sm:w-auto justify-center">
              <span className="relative z-10">{t.registerButton}</span>
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform duration-300" />
              
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-myrun-neon via-white to-myrun-neon opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </button>

            {/* Secondary CTA */}
            <button className="group px-8 md:px-10 py-4 md:py-5 border-2 border-white/30 text-white font-bold text-base md:text-lg lg:text-xl rounded-full backdrop-blur-sm transition-all duration-300 hover:border-myrun-electric-blue hover:text-myrun-electric-blue hover:shadow-[0_0_30px_rgba(0,196,255,0.4)] flex items-center gap-2 md:gap-3 w-full sm:w-auto justify-center">
              <span>{t.viewDetails}</span>
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 md:mt-16 px-4"
          >
            <div className="text-white/50 text-xs md:text-sm uppercase tracking-widest mb-4">
              {t.countdownTitle}
            </div>
            <div className="flex justify-center gap-2 md:gap-4 lg:gap-8">
              {[
                { value: "145", label: t.countdown.days },
                { value: "18", label: t.countdown.hours },
                { value: "32", label: t.countdown.minutes },
                { value: "47", label: t.countdown.seconds }
              ].map((time, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center p-3 md:p-4 bg-myrun-charcoal/50 border border-white/10 rounded-xl backdrop-blur-sm min-w-[60px] md:min-w-[80px]"
                >
                  <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-myrun-neon font-poppins">
                    {time.value}
                  </div>
                  <div className="text-white/60 text-xs uppercase mt-1">
                    {time.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 md:mt-12 flex flex-wrap justify-center items-center gap-4 md:gap-8 text-white/40 text-xs md:text-sm px-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-myrun-neon rounded-full" />
              <span>{t.trust.secure}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-myrun-neon rounded-full" />
              <span>{t.trust.instant}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-myrun-neon rounded-full" />
              <span>{t.trust.support}</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

