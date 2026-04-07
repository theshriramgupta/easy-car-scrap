import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { useRef } from "react";
import { useInView } from "motion/react";

interface TestimonialCardProps {
  name: string;
  location: string;
  rating: number;
  comment: string;
  vehicle: string;
  index: number;
}

function TestimonialCard({ name, location, rating, comment, vehicle, index }: TestimonialCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow relative"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
        className="absolute -top-3 sm:-top-4 -left-3 sm:-left-4 w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30"
      >
        <Quote className="text-white" size={20} />
      </motion.div>

      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} fill="#8B5CF6" color="#8B5CF6" />
        ))}
      </div>

      <p className="text-slate-700 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base" style={{ fontFamily: "'Inter', sans-serif" }}>
        "{comment}"
      </p>

      <div className="border-t border-gray-100 pt-4">
        <div className="font-bold text-base sm:text-lg text-slate-900" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {name}
        </div>
        <div className="text-xs sm:text-sm text-slate-600" style={{ fontFamily: "'Inter', sans-serif" }}>
          {location} • {vehicle}
        </div>
      </div>
    </motion.div>
  );
}

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai",
      rating: 5,
      comment: "Excellent service! They gave me the best price for my old Maruti 800. The entire process was smooth and hassle-free. Highly recommended!",
      vehicle: "Maruti 800"
    },
    {
      name: "Priya Sharma",
      location: "Delhi",
      rating: 5,
      comment: "Very professional team. They handled all the documentation and picked up my car on time. Got instant payment as promised.",
      vehicle: "Hyundai i10"
    },
    {
      name: "Amit Patel",
      location: "Bangalore",
      rating: 5,
      comment: "I was worried about scrapping my damaged car, but EasyCarScrap made it so simple. Fair pricing and zero hassle. Will definitely recommend to friends.",
      vehicle: "Honda City"
    }
  ];

  return (
    <section id="testimonials" className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            TESTIMONIALS
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-slate-900 px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            What Our Customers Say
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-[700px] mx-auto px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Join thousands of satisfied customers who chose EasyCarScrap
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              {...testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}