"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Package, MapPin, CalendarDays, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function OrderConfirmationPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Confetti burst on load
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  const orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  if (!mounted) return null;

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-20 px-6">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="mb-8"
      >
        <div className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.3)]">
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-center max-w-2xl w-full"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Payment Successful!</h1>
        <p className="text-lg text-muted mb-8">
          Thank you for your purchase. Your order has been placed and is currently being processed.
        </p>

        <div className="bg-surface border border-border rounded-3xl p-8 mb-8 text-left">
          <h2 className="text-xl font-bold font-heading mb-6 border-b border-border pb-4">Order Details</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-1">Order Number</span>
                <span className="font-bold">{orderNumber}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-1">Estimated Delivery</span>
                <span className="font-bold">{deliveryDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-1">Shipping To</span>
                <span className="font-bold text-sm">John Doe<br/>123 Innovation Dr, Tech City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard/track/1" className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[var(--shadow-glow)] hover:bg-primary/90 transition-colors flex items-center gap-2">
            Track Order <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/products" className="bg-surface border border-border text-foreground px-8 py-4 rounded-full font-bold hover:bg-surface/80 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
