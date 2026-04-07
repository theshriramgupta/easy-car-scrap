import { TrustChip } from "./TrustChip";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-slate-50 via-white to-purple-50 pt-[100px] sm:pt-[120px] pb-16 sm:pb-24 px-4 sm:px-8 overflow-hidden relative">
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute top-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-purple-400 rounded-full blur-3xl opacity-20"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute bottom-20 left-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-400 rounded-full blur-3xl opacity-20"
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
      
      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-purple-200 mb-6 sm:mb-8 shadow-lg shadow-purple-500/20"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-4 h-4 text-purple-600" />
          </motion.div>
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
            🚗 India's Trusted Car Scrapping Service
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 sm:mb-6 px-2"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          <span className="text-slate-900">Turn Your Old Car Into </span>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent relative inline-block"
          >
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundSize: "200% 200%",
              }}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent"
            >
              Instant Cash
            </motion.span>
          </motion.span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-slate-600 text-base sm:text-lg mb-8 sm:mb-12 max-w-[600px] mx-auto leading-relaxed px-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Fast, free, and hassle-free car scrapping. We pick up your vehicle and pay you on the spot.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex items-center justify-center gap-3 sm:gap-8 flex-wrap px-4"
        >
          <TrustChip text="Free Pickup" />
          <TrustChip text="Same Day Response" />
          <TrustChip text="Best Price Guaranteed" />
        </motion.div>
      </div>
    </section>
  );
}