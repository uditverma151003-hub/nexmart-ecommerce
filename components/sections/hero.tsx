"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

const textRevealVars = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

// Simple magnetic button effect
function MagneticButton({ children, className, href }: { children: React.ReactNode, className: string, href?: string }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.2;
    const y = (clientY - (top + height / 2)) * 0.2;
    // max 8px shift as per requirements
    setPosition({ x: Math.max(-8, Math.min(8, x)), y: Math.max(-8, Math.min(8, y)) });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden w-full pt-20">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent/20 blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left text content */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap overflow-hidden">
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={textRevealVars}
              className="text-5xl md:text-7xl font-bold font-heading leading-tight"
            >
              Discover the <br />
              <span className="text-gradient">Future</span> of <br />
              Shopping.
            </motion.h1>
          </div>
          
          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textRevealVars}
            className="text-lg md:text-xl text-muted max-w-lg"
          >
            Experience unparalleled quality with our curated collection of premium tech, fashion, and lifestyle essentials.
          </motion.p>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={textRevealVars}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <MagneticButton href="/products" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-[var(--shadow-glow)]">
              Shop Now <ArrowRight className="w-5 h-5" />
            </MagneticButton>
            <MagneticButton href="/categories" className="flex items-center gap-2 bg-surface border border-border hover:bg-surface/80 text-foreground px-8 py-4 rounded-full font-semibold transition-colors">
              Explore <ShoppingBag className="w-5 h-5" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right 3D Mockups */}
        <div className="hidden lg:flex relative h-[600px] perspective-[1000px] items-center justify-center">
          <motion.div
            animate={{
              rotateX: mousePosition.y * 20,
              rotateY: mousePosition.x * 20,
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="relative w-full h-full transform-style-3d"
          >
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotateZ: -10 }}
              animate={{ opacity: 1, y: 0, rotateZ: -5 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-surface border border-border rounded-2xl backdrop-blur-md p-4 shadow-xl z-10"
              style={{ transform: "translate(-60%, -60%) rotate(-5deg) translateZ(50px)" }}
            >
              <div className="w-full h-3/5 bg-gradient-to-br from-primary/30 to-accent/30 rounded-xl mb-4 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=400&auto=format&fit=crop" alt="Product" className="object-cover w-full h-full mix-blend-overlay" />
              </div>
              <div className="h-4 w-3/4 bg-white/10 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-white/10 rounded"></div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 100, rotateZ: 10 }}
              animate={{ opacity: 1, y: 0, rotateZ: 5 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-surface border border-border rounded-2xl backdrop-blur-md p-4 shadow-xl z-20"
              style={{ transform: "translate(-30%, -40%) rotate(5deg) translateZ(100px)" }}
            >
              <div className="w-full h-3/5 bg-gradient-to-br from-accent/30 to-primary/30 rounded-xl mb-4 relative overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop" alt="Product" className="object-cover w-full h-full mix-blend-overlay" />
              </div>
              <div className="h-4 w-3/4 bg-white/10 rounded mb-2"></div>
              <div className="h-4 w-1/2 bg-white/10 rounded"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
