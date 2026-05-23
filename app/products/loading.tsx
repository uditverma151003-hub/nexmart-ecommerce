"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-8 min-h-screen">
      {/* Sidebar Skeleton */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="h-10 w-32 bg-surface animate-pulse rounded-lg mb-8" />
        <div className="space-y-4">
          <div className="h-6 w-24 bg-surface animate-pulse rounded mb-4" />
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-8 w-full bg-surface animate-pulse rounded-lg" />
          ))}
        </div>
      </aside>

      {/* Main Content Skeleton */}
      <main className="flex-1">
        <div className="flex justify-between mb-8">
          <div className="h-6 w-32 bg-surface animate-pulse rounded" />
          <div className="h-10 w-48 bg-surface animate-pulse rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="bg-surface border border-border rounded-2xl overflow-hidden h-full flex flex-col">
              <div className="h-64 bg-background animate-pulse" />
              <div className="p-5 flex flex-col flex-1 gap-4">
                <div className="h-4 w-24 bg-background animate-pulse rounded" />
                <div className="h-6 w-full bg-background animate-pulse rounded" />
                <div className="mt-auto pt-4 flex justify-between items-center">
                  <div className="h-6 w-20 bg-background animate-pulse rounded" />
                  <div className="h-10 w-10 bg-background animate-pulse rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
