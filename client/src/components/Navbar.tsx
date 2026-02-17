import { motion } from "framer-motion";
import { ArrowRight, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "wouter";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cartStore";
import { CartDrawer } from "@/components/CartDrawer";

export function Navbar() {
  const [location, setLocation] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { items, openCart } = useCartStore();
  
  const scrollTo = (id: string) => {
    setIsOpen(false);
    if (location !== "/") {
      setLocation("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const NavItems = () => (
    <>
      <button 
        onClick={() => { 
          setIsOpen(false); 
          if (location !== "/") {
            setLocation("/");
            setTimeout(() => window.scrollTo({top: 0, behavior: 'smooth'}), 100);
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }} 
        className="hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide"
      >
        Inicio
      </button>
      <button onClick={() => scrollTo('catalogo')} className="hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide">Catálogo</button>
      <button onClick={() => scrollTo('categorias')} className="hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide">Productos extra</button>
      <Link href="/sobre-nosotros">
        <button onClick={() => { setIsOpen(false); window.scrollTo({top: 0, behavior: 'smooth'}); }} className={`hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide ${location === '/sobre-nosotros' ? 'text-primary font-bold' : ''}`}>Sobre el negocio</button>
      </Link>
      <Link href="/testimonios">
        <button onClick={() => { setIsOpen(false); window.scrollTo({top: 0, behavior: 'smooth'}); }} className={`hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide ${location === '/testimonios' ? 'text-primary font-bold' : ''}`}>Testimonios</button>
      </Link>
      <Link href="/sobre-nosotros?section=faq">
        <button onClick={() => { setIsOpen(false); if(location === '/sobre-nosotros') { document.getElementById('faq')?.scrollIntoView({behavior: 'smooth'}) } else { setTimeout(() => document.getElementById('faq')?.scrollIntoView({behavior: 'smooth'}), 100); } }} className="hover:text-primary transition-colors cursor-pointer text-left uppercase font-medium tracking-wide">Preguntas Frecuentes</button>
      </Link>
    </>
  );

  return (
    <>
      <CartDrawer />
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

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm uppercase tracking-wide">
            <NavItems />
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hover:text-primary hidden sm:flex">
              <Search className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:text-primary relative"
              onClick={openCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {items.length > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              )}
            </Button>
            
            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                <div className="flex flex-col gap-8 mt-8">
                  <NavItems />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
