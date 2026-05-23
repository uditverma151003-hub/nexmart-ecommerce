"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { mockProducts } from "@/lib/mock/products";
import { ProductCard } from "@/components/shared/product-card";
import { ArrowRight, ArrowLeft } from "lucide-react";

export function TrendingProducts() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  const trendingProducts = mockProducts.filter(p => p.badge === "Trending" || p.rating > 4.7).slice(0, 8);

  return (
    <section className="py-24 bg-background overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            <span className="text-gradient">Trending</span> Now
          </h2>
          <p className="text-muted max-w-2xl">
            Discover what everyone's talking about. Our most popular products this week.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <button onClick={scrollLeft} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button onClick={scrollRight} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-surface text-muted hover:text-foreground transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {trendingProducts.map((product, index) => (
            <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start shrink-0">
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
