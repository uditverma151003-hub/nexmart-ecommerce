"use client";

import { motion } from "framer-motion";
import { mockCategories } from "@/lib/mock/categories";
import * as Icons from "lucide-react";
import Link from "next/link";

const containerVars = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVars = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function CategoriesGrid() {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Shop by <span className="text-gradient">Category</span>
          </h2>
          <p className="text-muted max-w-2xl">
            Explore our curated selection of premium products across various categories.
          </p>
        </div>
        <Link href="/categories" className="text-primary hover:text-primary/80 font-medium transition-colors flex items-center gap-1 group">
          View All
          <Icons.ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <motion.div
        variants={containerVars}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
      >
        {mockCategories.map((category) => {
          const Icon = (Icons as any)[category.icon] || Icons.HelpCircle;
          return (
            <motion.div key={category.id} variants={itemVars}>
              <Link href={`/category/${category.slug}`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group flex flex-col items-center justify-center p-8 bg-surface border border-border rounded-2xl hover:border-primary/50 transition-colors shadow-sm hover:shadow-[var(--shadow-glow)] h-full"
                >
                  <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-8 h-8 text-muted group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-medium font-heading text-foreground">{category.name}</h3>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
