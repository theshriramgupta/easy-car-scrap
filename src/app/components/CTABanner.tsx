import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";

interface CTABannerProps {
  onGetQuoteClick: () => void;
}

export function CTABanner({ onGetQuoteClick }: CTABannerProps) {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 py-16 sm:py-20 px-4 sm:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-purple-600 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2,
        }}
        className="absolute bottom-0 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-blue-600 rounded-full blur-[120px]"
      />

      <div className="max-w-[1000px] mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Ready to Turn Your Old Car Into{" "}
            <span className="text-transparent bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text">Cash?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-8 sm:mb-10 max-w-[700px] mx-auto px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Join thousands of satisfied customers who chose EasyCarScrap for the best prices, fastest service, and zero hassle
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetQuoteClick}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get Your Free Quote Now
              <ArrowRight className="w-5 h-5 inline-block ml-2" />
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+911234567890"
              className="w-full sm:w-auto bg-white text-slate-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <Phone className="w-5 h-5" />
              Call Us Now
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300 px-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              Available 24/7
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              Response in 2 hours
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              Free pickup anywhere
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}