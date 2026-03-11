import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from '@phosphor-icons/react';
import { cn } from './PulseButton';

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  key?: number | string;
}

export default function AccordionItem({ question, answer, isOpen, onClick }: AccordionItemProps) {
  return (
    <div className={cn(
      "border-b transition-colors duration-300",
      isOpen ? "border-orange bg-orange/5" : "border-border hover:bg-white/5"
    )}>
      <button
        onClick={onClick}
        className="w-full py-6 px-4 md:px-6 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange rounded"
      >
        <span className="font-syne font-bold text-lg md:text-xl text-white pr-8">{question}</span>
        <div className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300",
          isOpen ? "bg-orange text-white" : "bg-white/10 text-muted"
        )}>
          {isOpen ? <X weight="bold" /> : <Plus weight="bold" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-6 px-4 md:px-6 text-muted font-dm text-[17px] leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
