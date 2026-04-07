import { motion } from "motion/react";
import { DollarSign, Clock, Truck, Shield, FileText, CheckCircle } from "lucide-react";
import { useRef } from "react";
import { useInView } from "motion/react";

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

function BenefitCard({ icon, title, description, index }: BenefitCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.3 }}
        className="w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center mb-4 sm:mb-6"
      >
        <div className="text-purple-600">
          {icon}
        </div>
      </motion.div>
      <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-slate-900" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {title}
      </h3>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
        {description}
      </p>
    </motion.div>
  );
}

export function BenefitsSection() {
  const benefits = [
    {
      icon: <DollarSign size={28} />,
      title: "Best Price Guarantee",
      description: "We ensure you get the highest value for your scrap vehicle with transparent pricing and no hidden charges."
    },
    {
      icon: <Clock size={28} />,
      title: "Quick & Easy Process",
      description: "From quote to cash in hand - the entire process takes less than 24 hours with minimal paperwork."
    },
    {
      icon: <Truck size={28} />,
      title: "Free Vehicle Pickup",
      description: "We come to your location anywhere in the city and tow your vehicle at absolutely no cost to you."
    },
    {
      icon: <Shield size={28} />,
      title: "Safe & Legal",
      description: "Fully compliant with government regulations. We handle all documentation and provide proper certificates."
    },
    {
      icon: <FileText size={28} />,
      title: "Complete Documentation",
      description: "We take care of all paperwork including deregistration and provide you with all necessary certificates."
    },
    {
      icon: <CheckCircle size={28} />,
      title: "Instant Payment",
      description: "Get paid immediately upon vehicle pickup via cash, bank transfer, or your preferred payment method."
    }
  ];

  return (
    <section id="benefits" className="bg-slate-50 py-16 sm:py-20 md:py-24 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            WHY CHOOSE US
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-slate-900 px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            India's Most Trusted Car Scrapping Service
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-[700px] mx-auto px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            We make car scrapping simple, transparent, and rewarding with our comprehensive services
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}