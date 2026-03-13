import { motion } from "framer-motion";
import { MapPin, ArrowRight, Package } from "lucide-react";

const routeStops = [
  "Baramati",
  "Bhigwan",
  "Indapur",
  "Loni Kalbhor",
  "Daund",
  "Kashti",
  "Shrigondha",
  "Rashin",
  "Karjat",
  "Mirajgaon",
  "Kada",
  "Paithan",
  "Ambad",
  "Jalna",
];

const cargoTypes = [
  { label: "Meal Scrap", icon: "♻️", desc: "Agricultural & industrial meal scrap collection and transport" },
  { label: "Steel", icon: "⚙️", desc: "Heavy steel rods, sheets, and structural materials" },
  { label: "General Cargo", icon: "📦", desc: "All types of bulk goods across Maharashtra" },
];

export function Routes() {
  return (
    <section id="routes" className="py-24 bg-muted/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-primary/10 text-primary font-bold text-sm uppercase tracking-widest px-4 py-2 rounded-full mb-4">
              Maharashtra Coverage
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              OUR <span className="text-primary">FAVOURITE ROUTES</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Specialist pickup & delivery routes across Maharashtra — optimised for meal scrap and steel transport.
            </p>
          </motion.div>
        </div>

        {/* Route Strip - Scrolling */}
        <div className="relative mb-16">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-muted/30 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-muted/30 to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-0 items-center"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{ width: "max-content" }}
            >
              {/* Duplicate for seamless loop */}
              {[...routeStops, ...routeStops].map((stop, idx) => (
                <div key={idx} className="flex items-center shrink-0">
                  <div className="flex items-center gap-2 bg-card border border-border rounded-full px-5 py-3 shadow-sm mx-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-bold text-foreground whitespace-nowrap">{stop}</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary/40 shrink-0" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Full Route Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary text-white rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
            <MapPin className="w-64 h-64" />
          </div>

          <h3 className="text-2xl font-display font-bold mb-8 text-primary uppercase tracking-wide">
            Full Route Corridor
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 relative z-10">
            {routeStops.map((stop, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-black text-sm shrink-0 shadow-lg">
                  {idx + 1}
                </div>
                <span className="text-center text-sm font-semibold text-gray-200 leading-tight">{stop}</span>
                {idx < routeStops.length - 1 && (
                  <div className="hidden lg:block w-px h-4 bg-primary/30" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cargo Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cargoTypes.map((cargo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-card border border-border rounded-2xl p-7 shadow-md flex items-start gap-5 hover:border-primary/50 transition-colors"
            >
              <span className="text-4xl">{cargo.icon}</span>
              <div>
                <h4 className="text-xl font-display font-bold mb-1">{cargo.label}</h4>
                <p className="text-muted-foreground text-sm">{cargo.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
