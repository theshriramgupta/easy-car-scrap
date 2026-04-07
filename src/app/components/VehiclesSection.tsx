import { motion } from "motion/react";
import { Car, Truck, Bus, Bike } from "lucide-react";
import { useRef } from "react";
import { useInView } from "motion/react";

interface VehicleCardProps {
  icon: React.ReactNode;
  title: string;
  types: string[];
  index: number;
}

function VehicleCard({ icon, title, types, index }: VehicleCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ scale: 1.05 }}
      className="bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-300 transition-all cursor-pointer shadow-sm hover:shadow-lg"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        className="w-12 sm:w-16 h-12 sm:h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-4 sm:mb-6 mx-auto shadow-lg shadow-purple-500/30"
      >
        <div className="text-white">
          {icon}
        </div>
      </motion.div>
      <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-center text-slate-900" style={{ fontFamily: "'Poppins', sans-serif" }}>
        {title}
      </h3>
      <ul className="space-y-2">
        {types.map((type, idx) => (
          <li key={idx} className="flex items-center gap-2 text-sm sm:text-base text-slate-600" style={{ fontFamily: "'Inter', sans-serif" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex-shrink-0" />
            {type}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function VehiclesSection() {
  const vehicles = [
    {
      icon: <Car size={32} strokeWidth={2} />,
      title: "Cars",
      types: ["Sedan", "Hatchback", "SUV", "Luxury Cars"]
    },
    {
      icon: <Truck size={32} strokeWidth={2} />,
      title: "Commercial",
      types: ["Pickup Trucks", "Mini Trucks", "Vans", "Tempo"]
    },
    {
      icon: <Bus size={32} strokeWidth={2} />,
      title: "Heavy Vehicles",
      types: ["Buses", "Lorries", "Dumpers", "JCB"]
    },
    {
      icon: <Bike size={32} strokeWidth={2} />,
      title: "Two Wheelers",
      types: ["Motorcycles", "Scooters", "Mopeds", "E-bikes"]
    }
  ];

  return (
    <section id="vehicles" className="bg-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 sm:mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            VEHICLES WE ACCEPT
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-slate-900 px-4" style={{ fontFamily: "'Poppins', sans-serif" }}>
            We Scrap All Types of Vehicles
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-[700px] mx-auto px-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            From cars to heavy commercial vehicles - we handle them all with expertise
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {vehicles.map((vehicle, index) => (
            <VehicleCard
              key={index}
              icon={vehicle.icon}
              title={vehicle.title}
              types={vehicle.types}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}