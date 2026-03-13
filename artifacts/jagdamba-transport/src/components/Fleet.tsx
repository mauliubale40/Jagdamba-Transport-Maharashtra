import { motion } from "framer-motion";
import { Package, Gauge, Weight } from "lucide-react";

const trucks = [
  {
    id: "6-tyre",
    name: "6-Tyre Truck",
    image: "8tyretruck.jpg",
    capacity: "Up to 16 Tons",
    idealFor: "City Routes & Light Industrial",
    desc: "Perfect for swift deliveries within cities and inter-district short hauls. Highly maneuverable."
  },
  {
    id: "8-tyre",
    name: "8-Tyre Truck",
    image: "6tyre.jpg",
    capacity: "Up to 18 Tons",
    idealFor: "District Routes & Medium Loads",
    desc: "The workhorse of our fleet. Excellent balance of payload capacity and fuel efficiency across Maharashtra."
  },
  {
    id: "12-tyre",
    name: "12-Tyre Truck",
    image: "12tyretruck.jpg",
    capacity: "Up to 26 Tons",
    idealFor: "Full State Coverage & Heavy Loads",
    desc: "Designed for maximum payload. Ideal for industrial machinery, bulk raw materials, and long statewide hauls."
  }
];

export function Fleet() {
  return (
    <section id="fleet" className="py-24 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/fleet-bg.png`}
          alt="Fleet Background"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            OUR <span className="text-primary">FLEET</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A versatile range of well-maintained transport vehicles ready to handle any load requirement across Maharashtra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trucks.map((truck, idx) => (
            <motion.div
              key={truck.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden shadow-lg hover:shadow-2xl hover:border-primary/60 transition-all duration-300 group"
            >
              <div className="h-64 overflow-hidden relative bg-white/5 p-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10" />
                <img
                  src={`${import.meta.env.BASE_URL}images/${truck.image}`}
                  alt={truck.name}
                  className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500 z-0"
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-display font-bold mb-3 text-white">{truck.name}</h3>
                <p className="text-white/70 mb-6 h-16">{truck.desc}</p>
                
                <div className="space-y-3 pt-4 border-t border-white/20">
                  <div className="flex items-center gap-3 text-sm font-semibold text-white/80">
                    <Weight className="w-5 h-5 text-primary" />
                    <span>CAPACITY: <span className="text-white">{truck.capacity}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-white/80">
                    <Package className="w-5 h-5 text-primary" />
                    <span>IDEAL FOR: <span className="text-white">{truck.idealFor}</span></span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
