"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, ChevronDown, Check } from "lucide-react";
import { mockProducts } from "@/lib/mock/products";
import { mockCategories } from "@/lib/mock/categories";
import { ProductCard } from "@/components/shared/product-card";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("popular");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Simple filtering and sorting logic
  const filteredProducts = useMemo(() => {
    let result = mockProducts;
    if (selectedCategory !== "all") {
      result = result.filter(p => p.categoryId === selectedCategory);
    }
    
    // Sort
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else {
      // popular
      result = [...result].sort((a, b) => b.reviewCount - a.reviewCount);
    }
    
    return result;
  }, [selectedCategory, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8 min-h-screen">
      {/* Mobile Filter Toggle */}
      <div className="md:hidden flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold font-heading">Products</h1>
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex items-center gap-2 border border-border px-4 py-2 rounded-full"
        >
          <Filter className="w-4 h-4" /> Filters
        </button>
      </div>

      {/* Sidebar Filters */}
      <AnimatePresence>
        {(isFilterOpen || typeof window !== "undefined" && window.innerWidth >= 768) && (
          <motion.aside
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:w-64 flex-shrink-0 md:block md:sticky md:top-32 md:h-[calc(100vh-120px)] overflow-y-auto pr-4 custom-scrollbar overflow-hidden md:overflow-visible"
          >
            <div className="hidden md:block mb-8">
              <h1 className="text-3xl font-bold font-heading">Products</h1>
            </div>
            
            <div className="space-y-8">
              {/* Category Filter */}
              <div>
                <h3 className="font-heading font-semibold mb-4 text-foreground">Categories</h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => { setSelectedCategory("all"); setCurrentPage(1); }}
                      className={`flex items-center justify-between w-full text-left transition-colors ${
                        selectedCategory === "all" ? "text-primary font-medium" : "text-muted hover:text-foreground"
                      }`}
                    >
                      All Products
                      {selectedCategory === "all" && <Check className="w-4 h-4" />}
                    </button>
                  </li>
                  {mockCategories.map((category) => (
                    <li key={category.id}>
                      <button
                        onClick={() => { setSelectedCategory(category.id); setCurrentPage(1); }}
                        className={`flex items-center justify-between w-full text-left transition-colors ${
                          selectedCategory === category.id ? "text-primary font-medium" : "text-muted hover:text-foreground"
                        }`}
                      >
                        {category.name}
                        {selectedCategory === category.id && <Check className="w-4 h-4" />}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <p className="text-muted">
            Showing <span className="text-foreground font-medium">{currentProducts.length}</span> of <span className="text-foreground font-medium">{filteredProducts.length}</span> results
          </p>

          <div className="relative group">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-surface border border-border rounded-full px-6 py-2 pr-10 text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {currentProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted text-lg">No products found matching your criteria.</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12 gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentPage(i + 1);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                  currentPage === i + 1
                    ? "bg-primary text-white shadow-[var(--shadow-glow)]"
                    : "bg-surface border border-border text-muted hover:text-foreground hover:border-primary/50"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
