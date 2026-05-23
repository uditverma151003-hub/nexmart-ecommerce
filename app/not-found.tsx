"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-20 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-5">
        <span className="text-[30vw] font-bold font-heading">404</span>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center relative z-10"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="w-32 h-32 mx-auto bg-gradient-to-br from-primary/20 to-accent/20 rounded-full border border-border backdrop-blur-xl flex items-center justify-center mb-8 shadow-[var(--shadow-glow)]"
        >
          <span className="text-6xl font-bold font-heading text-gradient">?</span>
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Page Not Found</h1>
        <p className="text-lg text-muted max-w-md mx-auto mb-10">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-[var(--shadow-glow)] hover:bg-primary/90 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            <Home className="w-5 h-5" /> Back to Home
          </Link>
          <button onClick={() => window.history.back()} className="bg-surface border border-border text-foreground px-8 py-4 rounded-full font-bold hover:bg-surface/80 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
            <ArrowLeft className="w-5 h-5" /> Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}
