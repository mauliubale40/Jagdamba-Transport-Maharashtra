import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator as CalcIcon, MapPin, ReceiptText } from "lucide-react";

const truckTypes = [
  { id: "6-tyre", label: "6-Tyre Truck", rate: 54, capacity: "Up to 16 Tons", color: "bg-orange-500" },
  { id: "8-tyre", label: "8-Tyre Truck", rate: 58, capacity: "Up to 18 Tons", color: "bg-orange-600" },
  { id: "12-tyre", label: "12-Tyre Truck", rate: 65, capacity: "Up to 26 Tons", color: "bg-orange-700" },
];

function TruckCalculator({ truck }: { truck: typeof truckTypes[0] }) {
  const [distance, setDistance] = useState<string>("");
  const [total, setTotal] = useState<number | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const distNum = parseFloat(distance);
    if (!isNaN(distNum) && distNum > 0) {
      setTotal(distNum * truck.rate);
    } else {
      setTotal(null);
    }
  };

  const formatRupee = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-card border border-border rounded-3xl shadow-xl overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="bg-secondary text-white px-8 py-5 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-display font-bold">{truck.label}</h3>
          <p className="text-gray-400 text-sm">{truck.capacity}</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-primary">₹{truck.rate}</span>
          <span className="text-gray-400 text-sm block">/ KM</span>
        </div>
      </div>

      {/* Form */}
      <div className="p-7 flex flex-col gap-5 flex-1">
        <form onSubmit={handleCalculate} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
              Distance (Kilometers)
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                step="0.1"
                placeholder="e.g. 150"
                value={distance}
                onChange={(e) => { setDistance(e.target.value); setTotal(null); }}
                className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 text-lg font-medium focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                required
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-sm">KM</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-xl font-bold text-base uppercase tracking-wider hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-lg flex justify-center items-center gap-2"
          >
            <CalcIcon className="w-4 h-4" />
            Calculate
          </button>
        </form>

        {/* Result */}
        <div className="bg-secondary/5 border border-secondary/10 rounded-2xl p-5 flex-1 flex flex-col justify-center">
          {total !== null ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-3"
            >
              <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Distance</span>
                <span className="text-foreground font-bold">{distance} KM</span>
              </div>
              <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Rate per KM</span>
                <span className="text-foreground font-bold">₹{truck.rate}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between items-center">
                <span className="font-bold uppercase tracking-wide text-sm">Total Cost</span>
                <span className="text-2xl font-black text-primary">{formatRupee(total)}</span>
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-muted-foreground py-4">
              <ReceiptText className="w-10 h-10 mx-auto mb-2 opacity-20" />
              <p className="text-sm">Enter distance to calculate</p>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          * Estimate excludes tolls, loading/unloading & GST.
        </p>
      </div>
    </motion.div>
  );
}

export function Calculator() {
  return (
    <section id="calculator" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            FREIGHT <span className="text-primary">CALCULATOR</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose your truck type and instantly estimate transport costs across Maharashtra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {truckTypes.map((truck) => (
            <TruckCalculator key={truck.id} truck={truck} />
          ))}
        </div>
      </div>
    </section>
  );
}
