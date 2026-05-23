"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, X, ArrowRight, TrendingUp } from "lucide-react";
import { mockProducts } from "@/lib/mock/products";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      // Prevent scrolling when search is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const filteredProducts = query.trim() === "" 
    ? [] 
    : mockProducts.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5);

  const trendingTags = ["Headphones", "Smartwatch", "Jacket", "Chair", "Laptop"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-background/95 backdrop-blur-xl overflow-y-auto custom-scrollbar"
        >
          <div className="max-w-4xl mx-auto px-6 py-12 md:py-24">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-surface text-muted hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-12"
            >
              <div className="relative group flex items-center">
                <SearchIcon className="absolute left-6 w-8 h-8 text-muted group-focus-within:text-primary transition-colors" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full bg-transparent border-b-2 border-border focus:border-primary text-3xl md:text-5xl py-6 pl-20 pr-12 focus:outline-none font-heading text-foreground placeholder:text-muted transition-colors"
                />
                {query && (
                  <button onClick={() => setQuery("")} className="absolute right-6 text-muted hover:text-foreground">
                    <X className="w-6 h-6" />
                  </button>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {query === "" ? (
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-medium text-muted mb-4">
                    <TrendingUp className="w-5 h-5" /> Trending Searches
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {trendingTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setQuery(tag)}
                        className="px-6 py-3 bg-surface border border-border rounded-full hover:border-primary hover:text-primary transition-colors font-medium"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-medium text-muted mb-6">
                    Results for "{query}"
                  </h3>
                  
                  {filteredProducts.length > 0 ? (
                    <div className="flex flex-col gap-4">
                      {filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            onClose();
                            router.push(`/products/${product.id}`);
                          }}
                          className="flex items-center justify-between p-4 bg-surface border border-border rounded-2xl hover:border-primary/50 cursor-pointer group transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-background rounded-xl overflow-hidden shrink-0">
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{product.name}</h4>
                              <p className="text-muted">${product.price.toFixed(2)}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-muted group-hover:text-primary group-hover:translate-x-1 transition-all hidden sm:block" />
                        </div>
                      ))}
                      
                      <button
                        onClick={() => {
                          onClose();
                          router.push(`/products?q=${encodeURIComponent(query)}`);
                        }}
                        className="text-center py-4 text-primary font-medium hover:underline mt-4"
                      >
                        View all results
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-xl text-muted">No products found matching your search.</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
