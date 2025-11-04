"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Youtube } from "lucide-react";
import Link from "next/link";
import { Language, translations } from "./translations";

interface MyRunFooterProps {
  language: Language;
}

export default function MyRunFooter({ language }: MyRunFooterProps) {
  const t = translations[language].footer;

const footerLinks = {
  event: {
    title: t.event.title,
    links: [
      { label: t.event.about, href: "#about" },
      { label: t.event.categories, href: "#race" },
      { label: t.event.registration, href: "#register" },
      { label: t.event.route, href: "#route" }
    ]
  },
  info: {
    title: t.info.title,
    links: [
      { label: t.info.faq, href: "#faq" },
      { label: t.info.terms, href: "#terms" },
      { label: t.info.privacy, href: "#privacy" },
      { label: t.info.refund, href: "#refund" }
    ]
  },
  support: {
    title: t.support.title,
    links: [
      { label: t.support.contact, href: "#contact" },
      { label: t.support.help, href: "#help" },
      { label: t.support.training, href: "#training" },
      { label: t.support.sponsors, href: "#sponsors" }
    ]
  }
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook", color: "hover:text-blue-400" },
  { icon: Instagram, href: "#", label: "Instagram", color: "hover:text-pink-400" },
  { icon: Twitter, href: "#", label: "Twitter", color: "hover:text-sky-400" },
  { icon: Youtube, href: "#", label: "YouTube", color: "hover:text-red-500" }
];
  return (
    <footer className="relative bg-myrun-black border-t border-white/5 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-radial opacity-5" />
      <div className="absolute bottom-0 right-0 w-1/3 h-full bg-gradient-radial opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {/* Logo */}
              <div className="mb-6">
                <h3 className="font-poppins font-black text-4xl text-white mb-2">
                  <span className="text-myrun-red-hot">MY</span>
                  <span className="text-myrun-orange"> RUN</span>
                  <span className="text-myrun-neon"> 2026</span>
                </h3>
                <p className="text-white/60 font-inter text-sm italic">
                  {t.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-white/70 font-inter leading-relaxed mb-6 text-sm md:text-base">
                {t.description}
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/60 hover:text-myrun-neon transition-colors">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:info@myrun2026.com" className="text-sm">
                    info@myrun2026.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-white/60 hover:text-myrun-neon transition-colors">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+84123456789" className="text-sm">
                    +84 123 456 789
                  </a>
                </div>
                <div className="flex items-start gap-3 text-white/60">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span className="text-sm">
                    District 1, Ho Chi Minh City, Vietnam
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([key, section], idx) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
            >
              <h4 className="font-poppins font-bold text-white text-lg mb-6">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-myrun-neon transition-colors text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 h-0.5 bg-myrun-neon group-hover:w-4 transition-all duration-300" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/5" />

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className={`p-3 bg-myrun-charcoal/30 border border-white/10 rounded-full text-white/60 ${social.color} transition-all duration-300 hover:scale-110 hover:border-current`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-white/40 text-sm text-center md:text-right"
          >
            <p className="mb-1 text-xs md:text-sm">
              {t.copyright}
            </p>
            <p className="text-xs">
              {t.poweredBy}{" "}
              <span className="text-myrun-neon font-semibold">TroubleMakers</span>
              {" × "}
              <span className="text-myrun-orange font-semibold">OnlineTicketing</span>
            </p>
          </motion.div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="pb-8"
        >
          <div className="max-w-2xl mx-auto text-center p-6 md:p-8 bg-gradient-to-r from-myrun-charcoal/30 to-transparent border border-white/5 rounded-2xl backdrop-blur-sm">
            <h4 className="font-poppins font-bold text-white text-lg md:text-xl mb-2 md:mb-3">
              {t.newsletter.title}
            </h4>
            <p className="text-white/60 text-xs md:text-sm mb-4 md:mb-6">
              {t.newsletter.description}
            </p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder={t.newsletter.placeholder}
                className="flex-1 px-4 md:px-6 py-2.5 md:py-3 bg-myrun-charcoal/50 border border-white/10 rounded-full text-white text-sm md:text-base placeholder:text-white/40 focus:outline-none focus:border-myrun-neon transition-colors"
              />
              <button
                type="submit"
                className="px-6 md:px-8 py-2.5 md:py-3 bg-myrun-neon text-white font-bold rounded-full hover:scale-105 transition-transform duration-300 hover:shadow-[0_0_20px_rgba(158,255,0,0.5)] text-sm md:text-base"
              >
                {t.newsletter.subscribe}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

