import { motion } from "framer-motion";
import { ArrowRight, Menu, Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "wouter";

export function Navbar() {
  const [location, setLocation] = useLocation();
  
  const scrollTo = (id: string) => {
    if (location !== "/") {
      setLocation("/");
      // Give time for route change then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100"
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/">
            <div className="text-2xl font-display font-black tracking-tighter italic text-black cursor-pointer">
              BIG <span className="text-primary">BANG</span>
            </div>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-wide">
          <button onClick={() => location === "/" ? window.scrollTo({top: 0, behavior: 'smooth'}) : setLocation("/")} className="hover:text-primary transition-colors cursor-pointer">Inicio</button>
          <button onClick={() => scrollTo('catalogo')} className="hover:text-primary transition-colors cursor-pointer">Catálogo</button>
          <button onClick={() => scrollTo('categorias')} className="hover:text-primary transition-colors cursor-pointer">Productos extra</button>
          <Link href="/sobre-nosotros">
            <button className={`hover:text-primary transition-colors cursor-pointer ${location === '/sobre-nosotros' ? 'text-primary font-bold' : ''}`}>Sobre el negocio</button>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hover:text-primary">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-primary relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
