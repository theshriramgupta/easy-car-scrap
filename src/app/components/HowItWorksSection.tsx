import { StepCard } from "./StepCard";
import { motion } from "motion/react";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-20 md:py-24 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            HOW IT WORKS
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900" style={{ fontFamily: "'Poppins', sans-serif" }}>
            3 Simple Steps
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <StepCard
            number="1"
            title="Fill the Form"
            description="Share your car and contact details"
          />
          <StepCard
            number="2"
            title="Get a Quote"
            description="We call you with the best offer"
          />
          <StepCard
            number="3"
            title="Get Paid"
            description="Free pickup and instant payment"
          />
        </div>
      </div>
    </section>
  );
}