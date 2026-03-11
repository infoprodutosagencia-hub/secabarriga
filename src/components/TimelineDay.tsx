import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { cn } from './PulseButton';

interface TimelineDayProps {
  day: number;
  title: string;
  description: string;
  result: string;
  icon: ReactNode;
  align: 'left' | 'right';
}

export default function TimelineDay({ day, title, description, result, icon, align }: TimelineDayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className={cn(
        "relative flex flex-col md:flex-row items-center w-full my-12",
        align === 'left' ? "md:justify-start" : "md:justify-end"
      )}
    >
      {/* Connector Line (Desktop) */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange/50 to-transparent -translate-x-1/2 z-0" />

      {/* Center Node (Desktop) */}
      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-surface border-2 border-orange rounded-full items-center justify-center z-10 shadow-[0_0_20px_rgba(255,92,26,0.3)] text-orange">
        {icon}
      </div>

      {/* Content Card */}
      <div className={cn(
        "w-full md:w-[45%] glass rounded-2xl p-8 relative z-10",
        align === 'left' ? "md:mr-auto" : "md:ml-auto"
      )}>
        <div className="flex items-start justify-between mb-4">
          <div className="font-bebas text-6xl text-orange leading-none">DIA {day}</div>
          <div className="md:hidden w-10 h-10 bg-surface border-2 border-orange rounded-full flex items-center justify-center text-orange">
            {icon}
          </div>
        </div>
        <h3 className="font-syne font-bold text-2xl text-white mb-2">{title}</h3>
        <p className="text-muted font-dm text-[17px] mb-6">{description}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-lime/10 border border-lime/20 text-lime font-syne font-bold text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse"></span>
          {result}
        </div>
      </div>
    </motion.div>
  );
}
