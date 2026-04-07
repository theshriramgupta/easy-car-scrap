import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function ParallaxBackground() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  return (
    <div ref={ref} className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient orb 1 */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-3xl opacity-20"
      />
      
      {/* Gradient orb 2 */}
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full blur-3xl opacity-20"
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
    </div>
  );
}
