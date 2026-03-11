import { motion } from 'motion/react';
import { Star } from '@phosphor-icons/react';
import { cn } from './PulseButton';

interface TestimonialCardProps {
  name: string;
  image: string;
  text: string;
  result: string;
  delay?: number;
}

export default function TestimonialCard({ name, image, text, result, delay = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-6 md:p-8 flex flex-col h-full"
    >
      <div className="flex items-center gap-4 mb-6">
        <img src={image} alt={name} className="w-14 h-14 rounded-full object-cover border-2 border-orange/50" loading="lazy" referrerPolicy="no-referrer" />
        <div>
          <h4 className="font-syne font-bold text-lg text-white">{name}</h4>
          <div className="flex items-center gap-1 text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} weight="fill" size={14} />
            ))}
          </div>
        </div>
      </div>
      <p className="font-dm text-[17px] text-muted italic mb-6 flex-grow leading-relaxed">"{text}"</p>
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-green/10 border border-green/20 text-green font-syne font-bold text-sm self-start">
        <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse"></span>
        {result}
      </div>
    </motion.div>
  );
}
