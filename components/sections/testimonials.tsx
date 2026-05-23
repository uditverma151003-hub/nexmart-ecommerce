"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

const mockTestimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Tech Enthusiast",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    text: "NEXMART completely changed how I shop for premium tech. The quality of the products and the speed of delivery are simply unmatched. A truly futuristic experience.",
  },
  {
    id: 2,
    name: "David Chen",
    role: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    rating: 5,
    text: "The UI is stunning and the curated fashion pieces are exactly what I was looking for. It doesn't feel like a store, it feels like an exclusive club.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    rating: 4,
    text: "I found unique home accessories here that I couldn't find anywhere else. The packaging was beautiful and sustainable. Will definitely shop here again.",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % mockTestimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-surface/30 border-y border-border overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <Quote className="w-16 h-16 mx-auto text-primary/20 mb-8" />
        
        <div className="h-[250px] sm:h-[200px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center"
            >
              <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed mb-8">
                "{mockTestimonials[currentIndex].text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={mockTestimonials[currentIndex].avatar}
                  alt={mockTestimonials[currentIndex].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                />
                <div className="text-left">
                  <h4 className="font-bold text-foreground">
                    {mockTestimonials[currentIndex].name}
                  </h4>
                  <p className="text-sm text-muted">
                    {mockTestimonials[currentIndex].role}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < mockTestimonials[currentIndex].rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {mockTestimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentIndex ? "w-8 bg-primary" : "bg-border hover:bg-muted"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
