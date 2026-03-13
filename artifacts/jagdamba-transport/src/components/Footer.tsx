import { Truck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex items-center gap-2">
          <Truck className="w-6 h-6 text-primary" />
          <span className="font-display font-bold text-xl tracking-wider">
            JAGDAMBA <span className="text-primary">TRANSPORT</span>
          </span>
        </div>

        <div className="text-gray-400 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} Jagdamba Transport. Serving Maharashtra State. All rights reserved.
        </div>

        <div className="flex gap-4">
          <a href="#home" className="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wider font-bold">Top</a>
          <a href="#contact" className="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wider font-bold">Contact</a>
        </div>
      </div>
    </footer>
  );
}
