import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const scrollToCatalog = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Graphic Element - Diagonal - REMOVED to avoid double scrollbar and white space */}
      {/* <div className="absolute top-0 right-0 w-2/3 h-full bg-gray-50 -skew-x-12 translate-x-1/4 z-0" /> */}
      
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary font-bold tracking-wider uppercase text-sm"
            >
              Potencia &bull; Precisión &bull; Control
            </motion.h2>
            
            <div className="overflow-hidden">
              <motion.h1 
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                className="text-2xl md:text-4xl lg:text-5xl font-display font-black italic leading-[1.1] md:leading-[0.9] text-gray-900"
              >
                NEUMÁTICOS DE CALIDAD MUNDIAL CON ENTREGA RÁPIDA EN <span className="text-accent">URUGUAY</span>
              </motion.h1>
            </div>
            
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-gray-500 text-sm md:text-base max-w-lg font-light leading-relaxed"
            >
              Especialistas en neumáticos para motos de <span className="text-accent font-semibold">300cc en adelante</span>. 
              Te asesoramos según tu moto, tu uso y tu estilo de conducción. Trabajamos con marcas top como Mitas y Dunlop, con envíos rápidos a todo el país.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <Button 
              onClick={scrollToCatalog}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-5 text-sm md:text-base font-bold tracking-wider group transition-all duration-300 shadow-xl hover:shadow-primary/20 hover:scale-105 active:scale-95"
            >
              VER CATÁLOGO
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>

        {/* Right Content - Hero Image */}
        <div className="relative flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, x: 100, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ 
              duration: 1.2, 
              ease: "easeOut",
              delay: 0.4 
            }}
            className="relative z-10 w-full max-w-[600px]"
          >
             <img 
               src="/assets/hero-tire.png" 
               alt="Premium Motorcycle Tire" 
               className="w-full h-auto drop-shadow-2xl object-contain"
             />
          </motion.div>

          {/* Decorative Elements behind tire */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-primary rounded-full z-0"
          />
        </div>

      </div>
      
      {/* Scroll Indicator - Removed bottom padding/margin to fit content strictly */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
      >
        <span className="text-xs uppercase tracking-widest">Descubrí más</span>
        <div className="w-[1px] h-8 bg-gray-300 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
