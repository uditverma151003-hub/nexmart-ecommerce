"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Heart, Award, Clock } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Total Orders", value: "12", icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Wishlist Items", value: "8", icon: Heart, color: "text-red-500", bg: "bg-red-500/10" },
  { label: "Reward Points", value: "2,450", icon: Award, color: "text-yellow-500", bg: "bg-yellow-500/10" },
];

export default function DashboardOverview() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-heading">Overview</h1>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface border border-border rounded-2xl p-6 flex items-center gap-4"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-surface border border-border rounded-3xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-heading">Recent Orders</h2>
          <Link href="/dashboard/orders" className="text-primary text-sm hover:underline font-medium">
            View All
          </Link>
        </div>
        
        <div className="flex flex-col gap-4">
          {/* Placeholder recent order */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-xl gap-4 hover:bg-background transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold">ORD-843921</p>
                <p className="text-sm text-muted">Placed on May 20, 2026</p>
              </div>
            </div>
            <div className="flex items-center gap-4 justify-between sm:justify-end">
              <span className="bg-blue-500/10 text-blue-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Processing
              </span>
              <span className="font-bold">$349.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
