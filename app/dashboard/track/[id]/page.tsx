"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { Package, Truck, CheckCircle2, ClipboardList, MapPin } from "lucide-react";
import Link from "next/link";

const stages = [
  { id: 1, title: "Order Placed", date: "May 20, 2026 - 10:00 AM", icon: ClipboardList, status: "completed" },
  { id: 2, title: "Packed", date: "May 21, 2026 - 02:30 PM", icon: Package, status: "completed" },
  { id: 3, title: "Shipped", date: "May 22, 2026 - 09:15 AM", icon: Truck, status: "current" },
  { id: 4, title: "Delivered", date: "Expected May 23, 2026", icon: CheckCircle2, status: "upcoming" },
];

export default function TrackOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const orderId = `ORD-${resolvedParams.id}`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-1">Track Order</h1>
          <p className="text-muted text-lg">{orderId}</p>
        </div>
        <Link href="/dashboard/orders" className="text-primary hover:underline font-medium text-sm">
          Back to Orders
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Timeline */}
        <div className="bg-surface border border-border rounded-3xl p-8">
          <h2 className="text-xl font-bold font-heading mb-8">Tracking Status</h2>
          
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-border -z-10" />
            
            <div className="flex flex-col gap-8">
              {stages.map((stage, i) => {
                const Icon = stage.icon;
                return (
                  <motion.div
                    key={stage.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-6"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors border-4 border-surface z-10 ${
                      stage.status === "completed" ? "bg-primary text-white" :
                      stage.status === "current" ? "bg-primary text-white shadow-[var(--shadow-glow)]" :
                      "bg-background border-border text-muted"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    <div className="flex flex-col pt-2 pb-4">
                      <h3 className={`font-bold text-lg ${stage.status === "upcoming" ? "text-muted" : "text-foreground"}`}>
                        {stage.title}
                      </h3>
                      <p className={`text-sm ${stage.status === "current" ? "text-primary font-medium" : "text-muted"}`}>
                        {stage.date}
                      </p>
                      
                      {stage.status === "current" && (
                        <div className="mt-3 bg-background border border-border rounded-xl p-4">
                          <p className="text-sm text-muted mb-2">Package is in transit. Arrived at sort facility in Tech City, TC.</p>
                          <div className="w-full bg-border h-2 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "70%" }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="bg-primary h-full rounded-full"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="flex flex-col gap-8">
          <div className="bg-surface border border-border rounded-3xl p-2 relative h-[300px] overflow-hidden flex items-center justify-center">
            {/* Simulated Map Background */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale" />
            <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]" />
            
            <div className="relative z-10 flex flex-col items-center bg-surface/90 backdrop-blur-md border border-border p-6 rounded-2xl shadow-xl">
              <MapPin className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-bold font-heading text-lg">In Transit</h3>
              <p className="text-muted text-sm text-center max-w-[200px]">Your package is 12 miles away from the destination.</p>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-3xl p-8">
            <h2 className="text-xl font-bold font-heading mb-4">Delivery Address</h2>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold">John Doe</p>
                <p className="text-muted text-sm">123 Innovation Dr<br/>Apt 4B<br/>Tech City, TC 90210<br/>United States</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
