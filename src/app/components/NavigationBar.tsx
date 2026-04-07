import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { motion } from "motion/react";

interface NavigationBarProps {
  onGetQuoteClick: () => void;
}

export function NavigationBar({ onGetQuoteClick }: NavigationBarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-lg shadow-purple-500/10"
          : "bg-white/90 backdrop-blur-sm shadow-md"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <Logo size="md" />
          <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: "'Poppins', sans-serif" }}>
            EasyCarScrap
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.05, y: -2 }}
            className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            How It Works
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="#benefits"
            whileHover={{ scale: 1.05, y: -2 }}
            className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Benefits
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="#vehicles"
            whileHover={{ scale: 1.05, y: -2 }}
            className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Vehicles
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="#testimonials"
            whileHover={{ scale: 1.05, y: -2 }}
            className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Testimonials
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="#faq"
            whileHover={{ scale: 1.05, y: -2 }}
            className="text-slate-700 hover:text-blue-600 transition-colors font-medium relative group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            FAQ
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(139, 92, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetQuoteClick}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all relative overflow-hidden group"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <span className="relative z-10">Get Quote</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-blue-600 transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 shadow-lg"
        >
          <div className="px-4 py-4 space-y-2">
            <motion.a
              href="#how-it-works"
              whileTap={{ scale: 0.98 }}
              className="block py-3 px-4 text-slate-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all font-medium text-base"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </motion.a>
            <motion.a
              href="#benefits"
              whileTap={{ scale: 0.98 }}
              className="block py-3 px-4 text-slate-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all font-medium text-base"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => setIsMenuOpen(false)}
            >
              Benefits
            </motion.a>
            <motion.a
              href="#vehicles"
              whileTap={{ scale: 0.98 }}
              className="block py-3 px-4 text-slate-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all font-medium text-base"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => setIsMenuOpen(false)}
            >
              Vehicles
            </motion.a>
            <motion.a
              href="#testimonials"
              whileTap={{ scale: 0.98 }}
              className="block py-3 px-4 text-slate-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all font-medium text-base"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => setIsMenuOpen(false)}
            >
              Testimonials
            </motion.a>
            <motion.a
              href="#faq"
              whileTap={{ scale: 0.98 }}
              className="block py-3 px-4 text-slate-700 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-lg transition-all font-medium text-base"
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </motion.a>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                onGetQuoteClick();
                setIsMenuOpen(false);
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3.5 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all text-base mt-2"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get Quote
            </motion.button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}