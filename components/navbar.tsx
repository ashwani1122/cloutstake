"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navItems = ["Work", "Services", "Pricing", "Contact"];

export default function FloatingNav() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav className="flex items-center justify-center p-4 bg-white/80 backdrop-blur-md border-b border-zinc-200 sticky top-0 z-50 bg-black">
        <div className="flex item-center justify-between w-[80%]">
        <div className="text-3xl bold">
            cloutstake
        </div>
      <div className="flex space-x-1 relative">
        {navItems.map((item, idx) => (
          <button
            key={item}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={cn(
              "relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full",
              hoveredIndex === idx ? "text-black" : "text-zinc-500 hover:text-zinc-800"
            )}
          >
            {/* This is the magic "sliding" pill */}
            {hoveredIndex === idx && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 bg-zinc-100 rounded-full -z-10"
                transition={{
                  type: "spring",
                  bounce: 0.25,
                  duration: 0.5,
                }}
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        ))}
      </div>
      </div>
    </nav>
  );
}