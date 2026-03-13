import { motion } from "framer-motion";
import { CheckCircle2, Banknote } from "lucide-react";

export function Deals() {
  return (
    <section id="rates" className="py-24 bg-secondary text-white relative overflow-hidden">
      {/* Abstract Map Background */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
        <img 
          src={`${import.meta.env.BASE_URL}images/maharashtra-map.png`}
          alt="Maharashtra Map"
          className="w-full h-full object-contain object-right"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                EXCLUSIVE <span className="text-primary">MAHARASHTRA</span> DEALS
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Because we focus exclusively on Maharashtra state routes, we pass the operational savings directly to you. Transparent pricing, no hidden fees.
              </p>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-primary/20 p-3 rounded-xl">
                    <Banknote className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold">Standard Base Rate</h3>
                    <p className="text-3xl font-black text-primary">₹110 <span className="text-base text-gray-400 font-sans font-normal">/ kilometer</span></p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {[
                    "Short Distance (1-100 km): Flat ₹110/km",
                    "Medium Distance (101-500 km): Discounted to ₹105/km",
                    "Long Distance (500+ km): Best Value ₹100/km",
                    "Zero toll charges for priority partners",
                    "24/7 dedicated state-wide support"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-gray-200 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-secondary p-10 rounded-3xl shadow-2xl relative"
          >
            {/* Decorative pattern */}
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <svg width="100" height="100" fill="currentColor" viewBox="0 0 100 100">
                <pattern id="pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="2" />
                </pattern>
                <rect x="0" y="0" width="100" height="100" fill="url(#pattern)" />
              </svg>
            </div>

            <h3 className="text-3xl font-display font-black mb-4 uppercase">Why Choose Jagdamba?</h3>
            <p className="font-medium text-secondary/80 mb-8">
              We know every highway, toll, and district road in Maharashtra. This local expertise guarantees faster transit times and lower costs.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-black mb-1">100%</div>
                <div className="text-sm font-bold uppercase tracking-wider text-secondary/70">On-time Delivery</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-1">36</div>
                <div className="text-sm font-bold uppercase tracking-wider text-secondary/70">Districts Covered</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-1">24/7</div>
                <div className="text-sm font-bold uppercase tracking-wider text-secondary/70">GPS Tracking</div>
              </div>
              <div>
                <div className="text-4xl font-black mb-1">₹110</div>
                <div className="text-sm font-bold uppercase tracking-wider text-secondary/70">Fixed Base Rate</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
