"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, MapPin, Clock, Trophy, Users2, Sparkles } from "lucide-react";
import { Language, translations } from "./translations";

interface RaceInfoProps {
  language: Language;
}

export default function RaceInfo({ language }: RaceInfoProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const t = translations[language].race;

  const distances = [
    {
      distance: "5KM",
      title: t.distances["5k"].title,
      description: t.distances["5k"].description,
      price: "300,000 VND",
      time: "07:00 AM",
      participants: "2,000+",
      features: t.distances["5k"].features,
      gradient: "from-myrun-neon/20 to-transparent",
      accentColor: "myrun-neon"
    },
    {
      distance: "10KM",
      title: t.distances["10k"].title,
      description: t.distances["10k"].description,
      price: "450,000 VND",
      time: "06:30 AM",
      participants: "1,500+",
      features: t.distances["10k"].features,
      gradient: "from-myrun-orange/20 to-transparent",
      accentColor: "myrun-orange",
      popular: true,
      popularText: t.distances["10k"].popular
    },
    {
      distance: "21KM",
      title: t.distances["21k"].title,
      description: t.distances["21k"].description,
      price: "600,000 VND",
      time: "06:00 AM",
      participants: "1,000+",
      features: t.distances["21k"].features,
      gradient: "from-myrun-red-hot/20 to-transparent",
      accentColor: "myrun-red-hot"
    },
    {
      distance: "42KM",
      title: t.distances["42k"].title,
      description: t.distances["42k"].description,
      price: "800,000 VND",
      time: "05:30 AM",
      participants: "500+",
      features: t.distances["42k"].features,
      gradient: "from-myrun-electric-blue/20 to-transparent",
      accentColor: "myrun-electric-blue"
    }
  ];

  return (
    <section ref={ref} className="relative py-16 md:py-24 lg:py-32 bg-gradient-to-b from-myrun-black via-myrun-charcoal to-myrun-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-myrun-red-hot rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-myrun-neon rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4 px-4 py-2 bg-myrun-neon/10 border border-myrun-neon/30 rounded-full">
            <Activity className="w-4 h-4 md:w-5 md:h-5 text-myrun-neon" />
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

        {/* Distance Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {distances.map((race, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
              className="group relative"
            >
              {/* Popular Badge */}
              {race.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 px-3 md:px-4 py-1 bg-myrun-neon text-white text-xs font-bold uppercase rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {race.popularText}
                </div>
              )}

              {/* Card */}
              <div className={`relative h-full p-6 md:p-8 bg-myrun-charcoal/50 border-2 ${race.popular ? 'border-myrun-neon' : 'border-white/10'} rounded-2xl backdrop-blur-sm overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${race.popular ? 'hover:shadow-myrun-neon/30' : 'hover:shadow-white/20'}`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${race.gradient} opacity-50`} />

                {/* Content */}
                <div className="relative z-10">
                  {/* Distance */}
                  <div className="mb-4">
                    <div className={`text-4xl md:text-5xl font-poppins font-black text-${race.accentColor} mb-2`}>
                      {race.distance}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      {race.title}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm">
                      {race.description}
                    </p>
                  </div>

                  {/* Info Grid */}
                  <div className="space-y-2 md:space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-white/80 text-xs md:text-sm">
                      <Clock className="w-3 h-3 md:w-4 md:h-4 text-myrun-neon flex-shrink-0" />
                      <span>{t.startTime} {race.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 text-xs md:text-sm">
                      <Users2 className="w-3 h-3 md:w-4 md:h-4 text-myrun-neon flex-shrink-0" />
                      <span>{race.participants} {t.runners}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/80 text-xs md:text-sm">
                      <MapPin className="w-3 h-3 md:w-4 md:h-4 text-myrun-neon flex-shrink-0" />
                      <span>{t.location}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6 space-y-2">
                    {race.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/70 text-xs">
                        <div className="w-1.5 h-1.5 bg-myrun-neon rounded-full flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="pt-4 md:pt-6 border-t border-white/10">
                    <div className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4">
                      {race.price}
                    </div>
                    <button className={`w-full py-2.5 md:py-3 px-4 bg-gradient-myrun text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg ${race.popular ? 'hover:shadow-myrun-neon/50' : 'hover:shadow-white/30'} flex items-center justify-center gap-2 group-hover:scale-105 text-sm md:text-base`}>
                      <Trophy className="w-4 h-4" />
                      {t.registerButton}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center px-4"
        >
          <p className="text-white/50 text-xs md:text-sm">
            {t.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

