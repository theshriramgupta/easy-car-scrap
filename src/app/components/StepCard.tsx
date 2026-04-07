import { motion } from "motion/react";
import { useRef } from "react";
import { useInView } from "motion/react";

interface StepCardProps {
  number: string;
  title: string;
  description: string;
}

export function StepCard({ number, title, description }: StepCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: parseInt(number) * 0.2 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white p-6 sm:p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-300 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transition-all relative overflow-hidden group"
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        initial={{ scale: 0, rotate: 0 }}
        whileHover={{ scale: 1.5, rotate: 45 }}
        transition={{ duration: 0.8 }}
      />

      {/* Glowing orb effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40"
      />

      <div className="relative z-10">
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="w-16 sm:w-20 h-16 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-xl shadow-purple-500/40 group-hover:shadow-2xl group-hover:shadow-purple-500/60 transition-shadow"
        >
          <motion.span
            whileHover={{ scale: 1.2 }}
            className="text-2xl sm:text-3xl font-bold text-white"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {number}
          </motion.span>
        </motion.div>
        
        <h3
          className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3 text-center text-slate-900 group-hover:text-purple-600 transition-colors"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {title}
        </h3>
        
        <p
          className="text-sm sm:text-base text-slate-600 text-center leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {description}
        </p>
      </div>

      {/* Corner accent */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: parseInt(number) * 0.2 + 0.3 }}
        className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full"
      />
    </motion.div>
  );
}