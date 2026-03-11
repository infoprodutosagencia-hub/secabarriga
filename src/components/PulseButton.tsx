import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PulseButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  fullWidth?: boolean;
}

export default function PulseButton({ children, className, onClick, fullWidth = false }: PulseButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative group overflow-hidden rounded-xl bg-gradient-to-br from-orange to-orange-hot",
        "text-white font-syne font-bold uppercase tracking-widest text-[15px]",
        "h-14 px-8 flex items-center justify-center gap-2 shadow-lg",
        "animate-pulse-glow transition-all duration-300",
        "focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bg outline-none",
        fullWidth ? "w-full" : "w-auto",
        className
      )}
    >
      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
