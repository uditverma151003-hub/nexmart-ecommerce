"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section className="py-24 max-w-5xl mx-auto px-6">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary background-animate opacity-90" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay opacity-30" />
        
        <div className="relative z-10 p-10 md:p-16 flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center mb-6 shadow-xl"
          >
            <Send className="w-8 h-8 text-white" />
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">
            Join the VIP Club
          </h2>
          <p className="text-white/80 max-w-lg mb-10 text-lg">
            Subscribe to get early access to exclusive drops, special discounts, and curated premium selections.
          </p>

          <form onSubmit={handleSubmit} className="w-full max-w-md relative group">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="w-full bg-white/10 border border-white/20 backdrop-blur-md rounded-full py-4 pl-6 pr-32 text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/50 transition-all"
              required
              disabled={status !== "idle"}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <motion.button
                whileHover={status === "idle" ? { scale: 1.05 } : {}}
                whileTap={status === "idle" ? { scale: 0.95 } : {}}
                type="submit"
                disabled={status !== "idle"}
                className={`flex items-center justify-center h-10 px-6 rounded-full font-bold transition-all ${
                  status === "success" 
                    ? "bg-green-500 text-white" 
                    : "bg-white text-primary hover:bg-white/90"
                }`}
              >
                {status === "loading" ? (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                ) : status === "success" ? (
                  <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Done</span>
                ) : (
                  "Subscribe"
                )}
              </motion.button>
            </div>
          </form>
          <p className="text-white/50 text-xs mt-4">
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
}
