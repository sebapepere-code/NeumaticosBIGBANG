import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Catalog } from "@/components/Catalog";
import { Categories } from "@/components/Categories";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="bb">
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <div className="noche"><Categories /></div>
      </main>
      <Footer />
    </div>
  );
}
