import { useState } from "react";
import { Phone, User, MessageSquare, Send, CheckCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const OWNER_NAME = "Prajwal Bharat Jadhav";
  const PHONE = "7972548948";
  const WHATSAPP_LINK = `https://wa.me/91${PHONE}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text =
      `🚛 *New Inquiry - Jagdamba Transport*\n\n` +
      `👤 *Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `📦 *Load Details / Destination:*\n${formData.message}\n\n` +
      `_Sent via Jagdamba Transport Website_`;

    const whatsappUrl = `https://wa.me/91${PHONE}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");

    setSent(true);
    setFormData({ name: "", phone: "", message: "" });

    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Contact Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
              GET IN <span className="text-primary">TOUCH</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-12">
              Ready to move your load? Contact us today for priority booking and the best transport deals in Maharashtra.
            </p>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-lg mb-8">
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="bg-primary/10 p-4 rounded-full text-primary">
                    <User className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Owner & Proprietor</p>
                    <p className="text-2xl font-display font-bold text-foreground">{OWNER_NAME}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="bg-primary/10 p-4 rounded-full text-primary">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">Direct Line</p>
                    <a href={`tel:${PHONE}`} className="text-2xl font-display font-bold text-foreground hover:text-primary transition-colors">
                      +91 {PHONE}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full justify-center items-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-xl font-bold text-lg uppercase tracking-wide hover:bg-[#20bd5a] transition-all hover:-translate-y-1 shadow-lg shadow-[#25D366]/20"
            >
              <MessageSquare className="w-6 h-6" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-xl">
            <h3 className="text-2xl font-display font-bold mb-2">Send us an Inquiry</h3>
            <p className="text-muted-foreground text-sm mb-8 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              Your inquiry will be sent directly to our WhatsApp
            </p>

            {sent && (
              <div className="mb-6 flex items-center gap-3 bg-green-500/10 border border-green-500/30 text-green-600 rounded-xl px-4 py-3 font-semibold">
                <CheckCircle className="w-5 h-5 shrink-0" />
                Inquiry sent to WhatsApp! We'll reply shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary transition-all"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary transition-all"
                  placeholder="Your mobile number"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-foreground mb-2 uppercase tracking-wide">
                  Load Details / Destination
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-background border-2 border-border rounded-xl px-4 py-3 font-medium focus:outline-none focus:border-primary transition-all resize-none"
                  placeholder="Describe your load, pickup & delivery location..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#25D366] text-white py-4 rounded-xl font-bold text-lg uppercase tracking-wider hover:bg-[#20bd5a] transition-all hover:-translate-y-1 shadow-lg flex justify-center items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send to WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
