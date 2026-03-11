import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowsLeftRight } from '@phosphor-icons/react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  name: string;
  result: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage, name, result }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div className="relative w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-2xl group">
      {/* Top Label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
        <span className="text-white font-syne font-bold text-sm">{name}</span>
        <span className="w-1 h-1 rounded-full bg-lime"></span>
        <span className="text-lime font-bold text-sm">{result}</span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-[4/5] md:aspect-[16/9] cursor-ew-resize select-none"
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onMouseMove={handleMouseMove}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img src={afterImage} alt="Depois" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur px-3 py-1 rounded text-white font-syne font-bold text-sm">DEPOIS</div>
        </div>

        {/* Before Image (Foreground) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img src={beforeImage} alt="Antes" className="absolute top-0 left-0 w-full h-full object-cover max-w-none" style={{ width: containerRef.current?.offsetWidth || '100vw' }} loading="lazy" referrerPolicy="no-referrer" />
          <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded text-white font-syne font-bold text-sm">ANTES</div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-orange transition-transform group-hover:scale-110">
            <ArrowsLeftRight weight="bold" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
