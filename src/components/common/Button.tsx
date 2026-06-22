/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, HTMLMotionProps } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
}

export function SoftButton({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: "bg-geo-green text-geo-leaf border-2 border-geo-green-border hover:bg-[#C8E0C0]",
    secondary: "bg-white text-geo-text border-2 border-geo-border hover:bg-geo-sidebar/20",
    accent: "bg-geo-yellow text-geo-gold border-2 border-geo-yellow-border hover:bg-[#F9E8B0]",
    ghost: "bg-transparent text-geo-text hover:bg-geo-sidebar/20",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs font-bold uppercase tracking-widest",
    md: "px-6 py-3 text-sm font-bold uppercase tracking-widest",
    lg: "px-8 py-4 text-base font-bold uppercase tracking-widest",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-2xl geo-border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-geo-border focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-sans",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
