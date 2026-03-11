import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from './PulseButton';

interface SectionBadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  color?: 'lime' | 'orange' | 'gold';
}

export default function SectionBadge({ children, icon, className, color = 'lime' }: SectionBadgeProps) {
  const colorStyles = {
    lime: "border-lime/25 bg-lime/10 text-lime",
    orange: "border-orange/25 bg-orange/10 text-orange",
    gold: "border-gold/25 bg-gold/10 text-gold",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] md:text-[13px] font-syne font-bold uppercase tracking-[2px]",
        colorStyles[color],
        className
      )}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </motion.div>
  );
}
