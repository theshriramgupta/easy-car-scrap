import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

function FAQItem({ question, answer, index }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-gray-200 last:border-b-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left hover:text-purple-600 transition-colors group"
      >
        <span className="text-base sm:text-lg font-bold text-slate-900" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 w-7 sm:w-8 h-7 sm:h-8 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 group-hover:from-blue-600 group-hover:to-purple-600 flex items-center justify-center transition-all"
        >
          {isOpen ? (
            <Minus size={16} className="text-purple-600 group-hover:text-white" />
          ) : (
            <Plus size={16} className="text-purple-600 group-hover:text-white" />
          )}
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="pb-5 sm:pb-6 text-slate-600 leading-relaxed text-sm sm:text-base" style={{ fontFamily: "'Inter', sans-serif" }}>
          {answer}
        </p>
      </motion.div>
    </motion.div>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: "How much will I get for my old car?",
      answer: "The price depends on your car's make, model, year, and condition. We offer the most competitive rates in the market. Fill our form to get an instant quote, or call us for a detailed evaluation."
    },
    {
      question: "Is the pickup service really free?",
      answer: "Yes! We provide completely free towing and pickup service from anywhere in your city. There are no hidden charges or transportation fees."
    },
    {
      question: "How long does the entire process take?",
      answer: "Once you submit your details, we typically respond within a few hours with a quote. After acceptance, we can pick up your vehicle within 24-48 hours and complete the payment instantly."
    },
    {
      question: "What documents do I need to scrap my car?",
      answer: "You'll need your Registration Certificate (RC), valid ID proof, and address proof. Don't worry - our team will guide you through all the documentation and handle the RTO de-registration process."
    },
    {
      question: "Do you accept non-running or damaged vehicles?",
      answer: "Absolutely! We accept vehicles in any condition - running, non-running, damaged, or accidental. Our pricing is fair based on the scrap value and reusable parts."
    },
    {
      question: "Is car scrapping environmentally safe?",
      answer: "Yes, we follow all environmental guidelines. Our authorized scrapping facility ensures proper disposal of hazardous materials and maximum recycling of vehicle components in an eco-friendly manner."
    },
    {
      question: "Will I get a Certificate of Destruction?",
      answer: "Yes, we provide all necessary certificates including the Certificate of Deposit and help with RTO de-registration. This ensures you're legally clear of any future liabilities related to the vehicle."
    },
    {
      question: "Which cities do you operate in?",
      answer: "We currently operate in 50+ cities across India including all major metros and tier-2 cities. Enter your location in the form to check if we service your area."
    }
  ];

  return (
    <section id="faq" className="bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-slate-900 px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base sm:text-lg px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Everything you need to know about our car scrapping service
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-8 shadow-sm">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}