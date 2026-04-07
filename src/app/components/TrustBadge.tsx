import { motion } from "motion/react";

interface TrustBadgeProps {
  text: string;
}

export function TrustBadge({ text }: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05, x: 5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex items-center gap-2 group cursor-pointer"
    >
      <motion.svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "linear",
        }}
      >
        <circle cx="8" cy="8" r="8" fill="url(#gradient)" className="drop-shadow-lg" />
        <motion.path
          d="M5 8L7 10L11 6"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="16" y2="16">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </motion.svg>
      <span className="text-sm text-slate-600 font-medium group-hover:text-purple-600 transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
        {text}
      </span>
    </motion.div>
  );
}