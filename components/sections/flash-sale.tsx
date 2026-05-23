"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Timer, Zap } from "lucide-react";
import { mockProducts } from "@/lib/mock/products";
import { ProductCard } from "@/components/shared/product-card";

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-surface border border-border rounded-xl flex items-center justify-center mb-2 shadow-[var(--shadow-glow-accent)] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        <span className="text-xl md:text-3xl font-bold font-heading text-foreground z-10">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-xs text-muted uppercase tracking-wider">{label}</span>
    </div>
  );
}

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const saleProducts = mockProducts.filter((p) => p.badge === "Sale").slice(0, 4);

  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="bg-gradient-to-br from-surface to-background border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row gap-12 relative z-10">
          {/* Left Column: Info & Timer */}
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-6 text-primary">
              <Zap className="w-6 h-6 fill-primary" />
              <span className="font-bold uppercase tracking-widest text-sm">Flash Sale</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6 leading-tight">
              Up to <span className="text-gradient">50% Off</span> on Premium Items
            </h2>
            
            <p className="text-muted mb-10 max-w-md text-lg">
              Don't miss out on these exclusive deals. Quantities are limited and offers end soon.
            </p>

            <div className="flex items-center gap-4 md:gap-6 mb-8">
              <CountdownUnit value={timeLeft.hours} label="Hours" />
              <span className="text-2xl font-bold text-muted -mt-6">:</span>
              <CountdownUnit value={timeLeft.minutes} label="Mins" />
              <span className="text-2xl font-bold text-muted -mt-6">:</span>
              <CountdownUnit value={timeLeft.seconds} label="Secs" />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-fit bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[var(--shadow-glow)] hover:bg-primary/90 transition-colors"
            >
              Shop All Deals
            </motion.button>
          </div>

          {/* Right Column: Products */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {saleProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
