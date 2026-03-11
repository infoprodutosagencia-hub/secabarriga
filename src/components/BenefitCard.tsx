import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from './PulseButton';

interface BenefitCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  color: 'orange' | 'lime' | 'green' | 'gold';
  delay?: number;
}

export default function BenefitCard({ title, description, icon, color, delay = 0 }: BenefitCardProps) {
  const colorMap = {
    orange: { border: 'border-t-orange', bg: 'bg-orange/10', text: 'text-orange', shadow: 'hover:shadow-[0_10px_30px_rgba(255,92,26,0.15)]' },
    lime: { border: 'border-t-lime', bg: 'bg-lime/10', text: 'text-lime', shadow: 'hover:shadow-[0_10px_30px_rgba(200,255,0,0.15)]' },
    green: { border: 'border-t-green', bg: 'bg-green/10', text: 'text-green', shadow: 'hover:shadow-[0_10px_30px_rgba(0,229,160,0.15)]' },
    gold: { border: 'border-t-gold', bg: 'bg-gold/10', text: 'text-gold', shadow: 'hover:shadow-[0_10px_30px_rgba(255,209,102,0.15)]' },
  };

  const style = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -6 }}
      className={cn(
        "glass h-[280px] rounded-2xl p-8 relative overflow-hidden transition-all duration-300",
        "border-t-2", style.border, style.shadow
      )}
    >
      <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mb-6", style.bg, style.text)}>
        {icon}
      </div>
      <h3 className="font-syne font-bold text-xl text-white mb-3">{title}</h3>
      <p className="font-dm text-[15px] text-muted leading-relaxed">{description}</p>
    </motion.div>
  );
}
