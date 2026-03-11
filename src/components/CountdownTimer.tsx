import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  initialMinutes?: number;
}

export default function CountdownTimer({ initialMinutes = 47 }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const endTimeKey = 'detox_timer_end';
    let endTime = localStorage.getItem(endTimeKey);

    if (!endTime) {
      const newEndTime = new Date().getTime() + initialMinutes * 60 * 1000;
      localStorage.setItem(endTimeKey, newEndTime.toString());
      endTime = newEndTime.toString();
    }

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = parseInt(endTime!) - now;

      if (difference > 0) {
        return {
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [initialMinutes]);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-1 font-syne font-bold text-white text-[13px] tracking-wider">
      <div className="bg-black/20 px-1.5 py-0.5 rounded backdrop-blur-sm shadow-inner">
        {formatNumber(timeLeft.hours)}
      </div>
      <span>:</span>
      <div className="bg-black/20 px-1.5 py-0.5 rounded backdrop-blur-sm shadow-inner">
        {formatNumber(timeLeft.minutes)}
      </div>
      <span>:</span>
      <div className="bg-black/20 px-1.5 py-0.5 rounded backdrop-blur-sm shadow-inner text-lime">
        {formatNumber(timeLeft.seconds)}
      </div>
    </div>
  );
}
