import { Check } from "lucide-react";
import { motion } from "motion/react";

interface TrustChipProps {
  text: string;
}

export function TrustChip({ text }: TrustChipProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      className="flex items-center gap-2 bg-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-lg shadow-blue-500/10 border border-blue-100 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/20 transition-all cursor-pointer group"
    >
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
        }}
        className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:shadow-purple-500/50"
      >
        <Check className="w-3 h-3 text-white" strokeWidth={3} />
      </motion.div>
      <span
        className="text-xs sm:text-sm font-medium text-slate-700 group-hover:text-purple-600 transition-colors"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {text}
      </span>
    </motion.div>
  );
}