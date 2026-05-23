"use client";

import { motion } from "framer-motion";
import { Package, ChevronRight, Eye } from "lucide-react";
import Link from "next/link";

const mockOrders = [
  { id: "ORD-843921", date: "May 20, 2026", total: 349.00, items: 1, status: "Processing", color: "blue" },
  { id: "ORD-739201", date: "May 15, 2026", total: 129.00, items: 2, status: "Shipped", color: "purple" },
  { id: "ORD-621098", date: "Apr 28, 2026", total: 1499.00, items: 1, status: "Delivered", color: "green" },
  { id: "ORD-519023", date: "Mar 10, 2026", total: 89.99, items: 1, status: "Delivered", color: "green" },
  { id: "ORD-402918", date: "Feb 14, 2026", total: 299.99, items: 1, status: "Cancelled", color: "red" },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-500",
  purple: "bg-purple-500/10 text-purple-500",
  green: "bg-green-500/10 text-green-500",
  red: "bg-red-500/10 text-red-500",
};

export default function OrdersPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-bold font-heading">Order History</h1>

      <div className="bg-surface border border-border rounded-3xl overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider">Order ID</th>
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider">Date</th>
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider">Items</th>
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider">Total</th>
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider">Status</th>
                <th className="p-4 font-heading font-semibold text-muted text-sm uppercase tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border hover:bg-background/50 transition-colors group"
                >
                  <td className="p-4 font-bold">{order.id}</td>
                  <td className="p-4 text-muted">{order.date}</td>
                  <td className="p-4 text-muted">{order.items} item(s)</td>
                  <td className="p-4 font-medium">${order.total.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${colorMap[order.color]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link href={`/dashboard/track/${order.id.split('-')[1]}`} className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors">
                      <span className="text-sm font-medium">Track</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
