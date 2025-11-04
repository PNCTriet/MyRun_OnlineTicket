"use client";
import Image from "next/image";
import { useState } from "react";

// List of 9 artist groups, each with its own main and sub image
const ARTISTS = [
  {
    main: "/images/ticket_vip1_main_quyech_alt1.png",
    sub: "/images/ticket_vip1_sub_quyech_alt1.png",
    name: "Vip 1"
  },
  {
    main: "/images/ticket_vip2_main_quyech_alt1.png",
    sub: "/images/ticket_vip2_sub_quyech_alt1.png",
    name: "Vip 2"
  },
  {
    main: "/images/ticket_vip3_main_quyech_alt1.png",
    sub: "/images/ticket_vip3_sub_quyech_alt1.png",
    name: "Vip 3"
  }
];

export default function LineupSection({ lang }: { lang: "vi" | "en" }) {
  // Track hovered card index
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section 
      id="lineup" 
      className="pt-5 pb-16 relative"
      style={{
        backgroundImage: 'url(/images/hero_backround_ss3_alt1.svg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'BDStreetSignSans' }}>
          {lang === "vi" ? "LOẠI VÉ" : "TICKET"}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {ARTISTS.map((artist, i) => (
            <div
              key={i}
              className="relative w-full aspect-[3/5] overflow-hidden rounded-xl cursor-pointer shadow-2xl hover:shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-shadow duration-300"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Main Image */}
              <Image
                src={artist.main}
                alt={`Lineup Main ${i+1}`}
                fill
                className="object-contain transition-transform duration-500 rounded-xl"
                priority={i === 0}
              />
              {/* Sub Image with Slice Effect */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  hovered === i ? 'translate-y-0' : 'translate-y-full'
                }`}
              >
                <Image
                  src={artist.sub}
                  alt={`Lineup Sub ${i+1}`}
                  fill
                  className="object-contain rounded-xl"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 