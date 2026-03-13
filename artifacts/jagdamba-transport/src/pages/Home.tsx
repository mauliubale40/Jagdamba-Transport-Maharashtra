import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Fleet } from "@/components/Fleet";
import { Deals } from "@/components/Deals";
import { Routes } from "@/components/Routes";
import { Calculator } from "@/components/Calculator";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <Fleet />
        <Deals />
        <Routes />
        <Calculator />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
