import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

function StatItem({ value, suffix, label, duration = 2 }: StatItemProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
        
        setCount(Math.floor(progress * value));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, value, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="text-center px-2"
    >
      <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {count}{suffix}
      </div>
      <div className="text-slate-600 text-xs sm:text-sm md:text-base lg:text-lg" style={{ fontFamily: "'Inter', sans-serif" }}>
        {label}
      </div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-8 border-y border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
          <StatItem value={15000} suffix="+" label="Cars Scrapped" />
          <StatItem value={98} suffix="%" label="Customer Satisfaction" />
          <StatItem value={24} suffix=" Hrs" label="Average Response Time" duration={1.5} />
          <StatItem value={50} suffix="+" label="Cities Covered" />
        </div>
      </div>
    </section>
  );
}