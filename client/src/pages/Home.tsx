import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Catalog } from "@/components/Catalog";
import { Categories } from "@/components/Categories";

export default function Home() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 relative overflow-x-hidden" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)' }}>
      {/* CAPA 2 - Blobs Decorativos */}
      {/* Blob Rojo (Top-Left) */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/20 blur-3xl rounded-full z-0 pointer-events-none" />

      {/* Blob Azul (Bottom-Right) */}
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-blue-500/15 blur-3xl rounded-full z-0 pointer-events-none" />

      {/* Blob Blanco-Azul (Center) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-white/40 to-blue-400/10 blur-2xl rounded-full z-0 pointer-events-none" />

      <Navbar />
      <main className="relative z-10">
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
