"use client";

import { useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockProducts } from "@/lib/mock/products";
import { ProductCard } from "@/components/shared/product-card";
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, ArrowLeft, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/useCartStore";
import { useWishlistStore } from "@/lib/store/useWishlistStore";
import { toast } from "sonner";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;
  const product = mockProducts.find(p => p.id === productId);
  const relatedProducts = mockProducts.filter(p => p.categoryId === product?.categoryId && p.id !== productId).slice(0, 4);

  const [mainImage, setMainImage] = useState(product?.images[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [showBurst, setShowBurst] = useState(false);

  const { addItem: addToCart } = useCartStore();
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist } = useWishlistStore();
  
  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Product not found</div>;
  }

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart({
      id: `${product.id}-${JSON.stringify(selectedVariants)}`,
      product,
      quantity,
      selectedVariants,
    });
    
    toast.success("Added to cart");
    // Burst animation logic
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1000);
  };

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
      toast("Removed from wishlist");
    } else {
      addToWishlist(product);
      toast.success("Added to wishlist");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link href="/products" className="inline-flex items-center gap-2 text-muted hover:text-foreground mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Left: Image Gallery */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-surface border border-border">
            <motion.img 
              key={mainImage}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover cursor-zoom-in hover:scale-125 transition-transform duration-500 origin-center"
            />
            {showBurst && (
              <motion.div
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-50"
              >
                <div className="w-full h-full bg-primary rounded-full blur-3xl opacity-50" />
              </motion.div>
            )}
          </div>
          
          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                onClick={() => setMainImage(img)}
                className={`w-24 h-24 rounded-xl border-2 overflow-hidden flex-shrink-0 transition-colors ${
                  mainImage === img ? "border-primary" : "border-transparent hover:border-border"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col">
          {product.badge && (
            <span className="w-fit bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {product.badge}
            </span>
          )}
          
          <h1 className="text-3xl md:text-5xl font-bold font-heading mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}`} />
              ))}
            </div>
            <span className="text-foreground font-medium">{product.rating} Rating</span>
            <span className="text-muted">|</span>
            <span className="text-muted">{product.reviewCount} Reviews</span>
          </div>

          <div className="flex items-end gap-3 mb-8">
            <span className="text-4xl font-bold text-foreground">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted line-through mb-1">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="text-lg text-muted mb-8 leading-relaxed">
            {product.description}
          </p>

          <hr className="border-border mb-8" />

          {/* Variants */}
          {product.variants.length > 0 && (
            <div className="flex flex-col gap-6 mb-8">
              {product.variants.map((variant) => (
                <div key={variant.id}>
                  <h3 className="font-medium mb-3">{variant.name}</h3>
                  <div className="flex gap-3">
                    {/* Mocking a few options per variant */}
                    {[variant.value, "Option B", "Option C"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedVariants(prev => ({ ...prev, [variant.name]: opt }))}
                        className={`px-4 py-2 rounded-xl border transition-all ${
                          selectedVariants[variant.name] === opt
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-surface text-muted hover:border-primary/50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex items-center bg-surface border border-border rounded-full p-1 h-14">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center text-muted hover:text-foreground transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center text-muted hover:text-foreground transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex-1 min-w-[200px] h-14 bg-primary text-white rounded-full flex items-center justify-center gap-2 font-bold shadow-[var(--shadow-glow)] hover:bg-primary/90 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleWishlist}
              className={`w-14 h-14 rounded-full border border-border flex items-center justify-center transition-colors ${
                isWishlisted ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-surface text-muted hover:text-foreground"
              }`}
            >
              <Heart className={`w-6 h-6 ${isWishlisted ? "fill-red-500" : ""}`} />
            </motion.button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-surface/50 border border-border rounded-2xl">
              <Truck className="w-6 h-6 text-primary" />
              <div className="flex flex-col">
                <span className="text-sm font-medium">Free Shipping</span>
                <span className="text-xs text-muted">On orders over $100</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-surface/50 border border-border rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-primary" />
              <div className="flex flex-col">
                <span className="text-sm font-medium">1 Year Warranty</span>
                <span className="text-xs text-muted">100% Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mb-24">
        <div className="flex border-b border-border gap-8 mb-8">
          {["Description", "Specifications", "Reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`pb-4 text-lg font-medium transition-colors relative ${
                activeTab === tab.toLowerCase() ? "text-primary" : "text-muted hover:text-foreground"
              }`}
            >
              {tab}
              {activeTab === tab.toLowerCase() && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>
        
        <div className="min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-muted leading-relaxed"
            >
              {activeTab === "description" && (
                <div className="prose prose-invert max-w-none">
                  <p>{product.description} Experience premium quality and unparalleled performance. Designed with attention to detail and built to last. Our commitment to excellence ensures that you receive only the best.</p>
                  <ul className="list-disc pl-5 mt-4 space-y-2">
                    <li>Premium materials for maximum durability</li>
                    <li>Ergonomic design for everyday comfort</li>
                    <li>Eco-friendly packaging</li>
                  </ul>
                </div>
              )}
              {activeTab === "specifications" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
                  {["Brand", "Model", "Weight", "Dimensions", "Material"].map(spec => (
                    <div key={spec} className="flex justify-between py-3 border-b border-border">
                      <span className="text-foreground">{spec}</span>
                      <span className="text-muted">Placeholder Value</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === "reviews" && (
                <div>
                  <p>Reviews coming soon...</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold font-heading mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
