"use client";

import { motion } from "framer-motion";
import { mockBrands } from "@/lib/mock/brands";

export function MarqueeBanner() {
  // Duplicate array for infinite scroll effect
  const items = [...mockBrands, ...mockBrands, ...mockBrands];

  return (
    <section className="py-10 border-y border-border bg-surface/30 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      <div className="flex w-fit">
        <motion.div
          animate={{ x: [0, -1035] }} // Adjust based on content width roughly
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
          className="flex items-center gap-16 px-8"
        >
          {items.map((brand, i) => (
            <div key={`${brand.id}-${i}`} className="flex items-center gap-4 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 filter cursor-pointer">
              <img src={brand.logoUrl} alt={brand.name} className="h-8 w-auto object-contain brightness-0 invert" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
