import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Star, MapPin } from "lucide-react";
import { useState } from "react";

// Updated Real Testimonials Data
const TESTIMONIALS_TOP = [
  {
    name: "Gastón Fernández",
    stars: 5,
    text: "Acabo de comprar unas cubiertas para la moto me recomendó y compré La atención exelente y buenos precios en cubiertas 👍",
    link: "https://maps.app.goo.gl/VTLBBDRkEwxYBjHU8"
  },
  {
    name: "Juan Carlos Lopez Amaya",
    stars: 5,
    text: "Muy buena atención personalizada no contaba con la cubierta que pretendía en el local si en depósito y me fue enviada al día siguiente al interior por encomienda",
    link: "https://maps.app.goo.gl/kitTdqmyR4M4GeYeA"
  },
  {
    name: "Alvaro Jordan",
    stars: 5,
    text: "Muy buenos productos exelente atención y la verdad el local está arreglado con un estilo muy particular muy acorde al producto que vende",
    link: "https://maps.app.goo.gl/GSJ4b6Uaxnn7MYNfA"
  },
  {
    name: "Tu Maleta Sensual",
    stars: 5,
    text: "Excelente atención, gran variedad de cubiertas Dunlop para motos, buen asesoramiento. Además cuenta con la línea de productos K&N. Muy buenos precios.",
    link: "https://maps.app.goo.gl/Bzb5VffeThkCfSJY6"
  },
  {
    name: "Mauricio Páramos",
    stars: 5,
    text: "Excelente asesoramiento en neumáticos y lubricantes para motos. Neumaticos \"frescos\" recien fabricados y muy buenos precios. Muy conforme con mi compra.",
    link: "https://maps.app.goo.gl/YxSi8tE5j8TbGQfw8"
  }
];

const TESTIMONIALS_BOTTOM = [
  {
    name: "Alejandro Martínez",
    stars: 5,
    text: "Un lugar atendido por su dueño y con una atención personalizada y excelente, nivel técnico sobre sus productos en especial por su cubiertas Dunlop japonesas",
    link: "https://maps.app.goo.gl/qZ73bfbKtBLoWnPdA"
  },
  {
    name: "Sebastián Sierra Meyer",
    stars: 5,
    text: "Muy buen lugar para comprar neumaticos de motos de todo tipo, relacion calidad precio muy buena, atencion muy amable.",
    link: "https://maps.app.goo.gl/z9Sf7tpp4mVnuSCz7"
  },
  {
    name: "GCH",
    stars: 5,
    text: "Muy buena atención y asesoramiento, excelentes productos para el cuidado de la moto. Seguro que vuelvo, se ganaron un cliente.",
    link: "https://maps.app.goo.gl/DVN1z4hpo3wRm1qN9"
  },
  {
    name: "Martín Racinet",
    stars: 5,
    text: "Excelente la atención y la variedad de cubiertas dunlop. Gracias por todo",
    link: "https://maps.app.goo.gl/fbfVZksBHR3uLLJF8"
  },
  {
    name: "Juan Vergara",
    stars: 5,
    text: "Impecable atención precios y calidad recomiendo 100%",
    link: "https://maps.app.goo.gl/FYN6tF3DPKoP8eaD9"
  }
];

const TestimonialCard = ({ item, onInteraction, isPaused }: { item: typeof TESTIMONIALS_TOP[0], onInteraction: () => void, isPaused: boolean }) => (
  <div 
    onClick={onInteraction}
    className="block w-[300px] md:w-[350px] shrink-0 mx-3 md:mx-4 h-full group cursor-pointer relative"
  >
    <div className="relative bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden">
      {/* Subtle blue gradient behind card - Opacity controlled by hover (desktop) or pause state (mobile/toggle) */}
      <div className={`absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent transition-opacity duration-500 z-0 ${isPaused ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
      
      {/* Google Maps Icon - Top Right - ONLY clickable element that links out */}
      <a 
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-4 right-4 z-20 p-2 bg-gray-50 hover:bg-gray-100 rounded-full text-gray-400 hover:text-primary transition-colors"
        onClick={(e) => e.stopPropagation()} // Prevent card click event
      >
        <MapPin className="w-4 h-4" />
      </a>

      <div className="relative z-10 pt-2">
        <div className="flex gap-1 mb-3 text-yellow-400">
          {Array.from({ length: item.stars }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <p className="text-gray-600 text-sm font-light leading-relaxed mb-4 line-clamp-4">
          "{item.text}"
        </p>
      </div>
      <div className="relative z-10 flex items-center gap-3 mt-auto">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
          {item.name.charAt(0)}
        </div>
        <span className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</span>
      </div>
    </div>
  </div>
);

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  // Toggle pause on interaction
  const handleInteraction = () => {
    setIsPaused(prev => !prev);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 overflow-hidden relative">
      <Navbar />
      
      <section className="pt-28 md:pt-32 pb-20 relative">
        {/* Decorative Tires - Optimized for performance */}
        <motion.img 
          initial={{ x: -100, opacity: 0, rotate: -45 }}
          animate={{ x: 0, opacity: 0.1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          src="/assets/hero-tire.png" 
          alt="" 
          className="absolute left-0 top-1/4 w-48 md:w-64 h-auto -translate-x-1/2 pointer-events-none z-0 hidden md:block will-change-transform"
        />
        <motion.img 
          initial={{ x: 100, opacity: 0, rotate: 45 }}
          animate={{ x: 0, opacity: 0.1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          src="/assets/hero-tire.png" 
          alt="" 
          className="absolute right-0 top-1/4 w-48 md:w-64 h-auto translate-x-1/2 scale-x-[-1] pointer-events-none z-0 hidden md:block will-change-transform"
        />

        <div className="container mx-auto px-4 text-center max-w-4xl mb-12 md:mb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust Badge */}
            <div className="flex justify-center items-center gap-2 mb-4 text-sm font-medium text-gray-600">
              <div className="flex text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs md:text-sm whitespace-nowrap">4.9 promedio • Basado en clientes reales</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-display font-black italic text-gray-900 leading-tight mb-6">
              LO QUE DICEN <span className="text-primary">NUESTROS CLIENTES</span>
            </h1>
            <p className="text-gray-600 text-base md:text-xl font-light leading-relaxed">
              La confianza se construye con resultados reales. Cada cliente recibe asesoramiento personalizado, 
              atención dedicada y acceso a marcas de máxima calidad.
            </p>
          </motion.div>
        </div>

        {/* Carousel Top - Left to Right */}
        <div 
          className="mb-8 md:mb-12 relative w-full overflow-hidden touch-pan-y"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onClick={() => isPaused && setIsPaused(false)}
        >
          <div 
            className="flex w-max animate-scroll-left will-change-transform"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {[...TESTIMONIALS_TOP, ...TESTIMONIALS_TOP, ...TESTIMONIALS_TOP].map((item, idx) => (
              <TestimonialCard 
                key={`top-${idx}`} 
                item={item} 
                onInteraction={() => handleInteraction()}
                isPaused={isPaused}
              />
            ))}
          </div>
        </div>

        {/* Carousel Bottom - Right to Left */}
        <div 
          className="relative w-full overflow-hidden touch-pan-y"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onClick={() => isPaused && setIsPaused(false)}
        >
          <div 
            className="flex w-max animate-scroll-right will-change-transform"
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {[...TESTIMONIALS_BOTTOM, ...TESTIMONIALS_BOTTOM, ...TESTIMONIALS_BOTTOM].map((item, idx) => (
              <TestimonialCard 
                key={`bottom-${idx}`} 
                item={item} 
                onInteraction={() => handleInteraction()}
                isPaused={isPaused}
              />
            ))}
          </div>
        </div>
        
        {isPaused && (
          <div className="text-center mt-8 text-xs text-gray-400 animate-pulse md:hidden">
            (Toca para reanudar)
          </div>
        )}
      </section>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 60s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 60s linear infinite;
        }
        /* Mobile Optimization */
        @media (max-width: 768px) {
          .animate-scroll-left {
            animation: scroll-left 45s linear infinite;
          }
          .animate-scroll-right {
            animation: scroll-right 45s linear infinite;
          }
        }
      `}</style>
    </div>
  );
}
