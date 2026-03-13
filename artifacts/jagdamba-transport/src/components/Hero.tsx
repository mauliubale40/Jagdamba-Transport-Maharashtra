import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-secondary">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-truck.png`}
          alt="Jagdamba Transport Truck"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary mb-6"
          >
            <MapPin className="w-4 h-4" />
            <span className="font-bold text-sm tracking-wide">MAHARASHTRA'S PREMIER LOGISTICS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] mb-6"
          >
            HEAVY DUTY <span className="text-primary">TRANSPORT</span> <br />
            MADE RELIABLE.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg"
          >
            Jagdamba Transport provides specialized trucking and freight services exclusively across Maharashtra. We deliver your heavy loads safely, on time, and at the best rates.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#calculator"
              className="inline-flex justify-center items-center gap-2 bg-primary text-white px-8 py-4 rounded-md font-bold text-lg tracking-wide uppercase hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all hover:-translate-y-1"
            >
              Calculate Freight
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#fleet"
              className="inline-flex justify-center items-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-md font-bold text-lg tracking-wide uppercase hover:bg-white/20 transition-all"
            >
              View Our Fleet
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex items-center gap-6 text-sm font-semibold text-gray-400 uppercase tracking-widest"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              100% Insured
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              Verified Drivers
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
