import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Catalog } from "@/components/Catalog";
import { Categories } from "@/components/Categories";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar />
      <main>
        <div id="inicio">
          <Hero />
        </div>
        <div id="catalogo">
          <Catalog />
        </div>
        <div id="categorias">
          <Categories />
        </div>
        
        {/* Placeholder for About Us anchor if needed on home */}
        <div id="sobre-nosotros" className="h-0" />
      </main>
      
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
          <p>&copy; 2024 Big Bang Neumáticos. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
