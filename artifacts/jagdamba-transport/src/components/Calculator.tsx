import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator as CalcIcon, MapPin, ReceiptText } from "lucide-react";

export function Calculator() {
  const [distance, setDistance] = useState<string>("");
  const [total, setTotal] = useState<number | null>(null);

  const BASE_RATE = 110;

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const distNum = parseFloat(distance);
    if (!isNaN(distNum) && distNum > 0) {
      setTotal(distNum * BASE_RATE);
    } else {
      setTotal(null);
    }
  };

  const formatRupee = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section id="calculator" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            FREIGHT <span className="text-primary">CALCULATOR</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Instantly estimate your transport costs across Maharashtra. Based on our standard rate of ₹{BASE_RATE} per kilometer.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 bg-card rounded-3xl border border-border shadow-xl overflow-hidden">
          
          {/* Input Form */}
          <div className="md:col-span-3 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold">Enter Route Details</h3>
            </div>

            <form onSubmit={handleCalculate} className="space-y-6">
              <div>
                <label htmlFor="distance" className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
                  Total Distance (in Kilometers)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    id="distance"
                    min="1"
                    step="0.1"
                    placeholder="e.g. 150"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    className="w-full bg-background border-2 border-border rounded-xl px-4 py-4 text-lg font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    required
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold">KM</span>
                </div>
              </div>

              <div className="bg-secondary/5 border border-secondary/10 rounded-xl p-4 flex items-center justify-between">
                <span className="font-semibold text-secondary">Standard Rate:</span>
                <span className="font-bold text-lg text-primary">₹{BASE_RATE} / KM</span>
              </div>

              <button
                type="submit"
                className="w-full bg-secondary text-white py-4 rounded-xl font-bold text-lg uppercase tracking-wider hover:bg-secondary/90 transition-all hover:-translate-y-1 shadow-lg flex justify-center items-center gap-2"
              >
                <CalcIcon className="w-5 h-5" />
                Calculate Cost
              </button>
            </form>
          </div>

          {/* Receipt Output */}
          <div className="md:col-span-2 bg-secondary text-white p-8 md:p-10 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <ReceiptText className="w-48 h-48" />
            </div>
            
            <h4 className="text-xl font-display font-bold mb-8 opacity-80 uppercase tracking-widest">Estimation</h4>
            
            {total !== null ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10"
              >
                <div className="space-y-4 mb-8 text-sm font-medium border-b border-white/10 pb-8">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Distance</span>
                    <span>{distance} KM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rate per KM</span>
                    <span>₹{BASE_RATE}</span>
                  </div>
                </div>

                <div className="text-gray-400 font-bold uppercase tracking-wider text-sm mb-2">Total Estimated Cost</div>
                <div className="text-5xl font-black text-primary">{formatRupee(total)}</div>
                
                <p className="mt-6 text-xs text-gray-500 leading-relaxed">
                  * Note: Estimate excludes state tolls, loading/unloading labor, and GST. Exact quote may vary slightly based on cargo type.
                </p>
              </motion.div>
            ) : (
              <div className="text-center text-gray-400 relative z-10 py-12">
                <ReceiptText className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter distance to see your estimated freight cost instantly.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
