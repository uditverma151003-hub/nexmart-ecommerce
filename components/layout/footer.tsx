"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Col */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.3 }}
                className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center shadow-[var(--shadow-glow)]"
              >
                <span className="text-white font-bold font-heading text-lg">N</span>
              </motion.div>
              <span className="text-2xl font-bold font-heading tracking-wider">
                NEXMART
              </span>
            </Link>
            <p className="text-muted leading-relaxed">
              Elevating the e-commerce experience with premium, curated products and cutting-edge design. Welcome to the future of shopping.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all">
                <span className="font-bold font-heading text-sm">X</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all">
                <span className="font-bold font-heading text-sm">IG</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all">
                <span className="font-bold font-heading text-sm">IN</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold font-heading text-foreground">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              <li><Link href="/products" className="text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> All Products</Link></li>
              <li><Link href="/categories" className="text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Categories</Link></li>
              <li><Link href="/trending" className="text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Trending</Link></li>
              <li><Link href="/sale" className="text-muted hover:text-primary transition-colors flex items-center gap-2 group"><ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" /> Flash Sale</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold font-heading text-foreground">Support</h3>
            <ul className="flex flex-col gap-4">
              <li><Link href="/faq" className="text-muted hover:text-primary transition-colors">FAQ & Help Center</Link></li>
              <li><Link href="/shipping" className="text-muted hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/track" className="text-muted hover:text-primary transition-colors">Track Your Order</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold font-heading text-foreground">Contact</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-muted">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5" />
                <span>123 Innovation Drive, Tech City, TC 90210</span>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <Mail className="w-5 h-5 shrink-0" />
                <span>support@nexmart.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            © {currentYear} NEXMART. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="/privacy" className="text-muted hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-muted hover:text-foreground transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="text-muted hover:text-foreground transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
