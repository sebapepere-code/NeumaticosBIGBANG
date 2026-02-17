import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Star } from "lucide-react";

// Mock Data for Testimonials
const TESTIMONIALS_TOP = [
  {
    name: "Juan Pérez",
    stars: 5,
    text: "Excelente atención y asesoramiento. Me ayudaron a elegir las cubiertas perfectas para mi moto. El envío fue súper rápido.",
    link: "https://maps.app.goo.gl/VTLBBDRkEwxYBjHU8"
  },
  {
    name: "María Rodríguez",
    stars: 5,
    text: "Muy recomendables. Precios competitivos y productos de primera calidad. Sin duda volveré a comprar.",
    link: "https://maps.app.goo.gl/kitTdqmyR4M4GeYeA"
  },
  {
    name: "Carlos Gómez",
    stars: 5,
    text: "La mejor gomería de motos. Saben lo que hacen y te explican todo con paciencia. 10 puntos.",
    link: "https://maps.app.goo.gl/GSJ4b6Uaxnn7MYNfA"
  },
  {
    name: "Ana Martínez",
    stars: 5,
    text: "Compré online y llegó todo perfecto. Muy buena experiencia de compra. Gracias Big Bang!",
    link: "https://maps.app.goo.gl/Bzb5VffeThkCfSJY6"
  },
  {
    name: "Luis Fernández",
    stars: 5,
    text: "Gran variedad de marcas y modelos. Encontré justo lo que buscaba para mi Kawasaki. Excelente servicio.",
    link: "https://maps.app.goo.gl/YxSi8tE5j8TbGQfw8"
  }
];

const TESTIMONIALS_BOTTOM = [
  {
    name: "Pedro Sánchez",
    stars: 5,
    text: "Atención impecable. Me asesoraron sobre la presión adecuada y el mantenimiento. Se nota que saben mucho.",
    link: "https://maps.app.goo.gl/qZ73bfbKtBLoWnPdA"
  },
  {
    name: "Sofía López",
    stars: 5,
    text: "Rápidos y eficientes. Cambié las dos cubiertas y la moto quedó como nueva. Muy contenta con el resultado.",
    link: "https://maps.app.goo.gl/z9Sf7tpp4mVnuSCz7"
  },
  {
    name: "Miguel Ángel",
    stars: 5,
    text: "Lugar serio y confiable. Cumplieron con los plazos y el producto es original. Recomendado 100%.",
    link: "https://maps.app.goo.gl/DVN1z4hpo3wRm1qN9"
  },
  {
    name: "Laura Díaz",
    stars: 5,
    text: "Excelente relación calidad-precio. Tienen opciones para todos los presupuestos sin descuidar la seguridad.",
    link: "https://maps.app.goo.gl/fbfVZksBHR3uLLJF8"
  },
  {
    name: "Jorge Ruiz",
    stars: 5,
    text: "La atención al cliente es destacable. Respondieron todas mis dudas antes de comprar. Muy profesionales.",
    link: "https://maps.app.goo.gl/FYN6tF3DPKoP8eaD9"
  }
];

const TestimonialCard = ({ item }: { item: typeof TESTIMONIALS_TOP[0] }) => (
  <a 
    href={item.link} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="block w-[350px] shrink-0 mx-4 h-full"
  >
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        <div className="flex gap-1 mb-3 text-yellow-400">
          {Array.from({ length: item.stars }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <p className="text-gray-600 text-sm font-light leading-relaxed mb-4 line-clamp-4">
          "{item.text}"
        </p>
      </div>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
          {item.name.charAt(0)}
        </div>
        <span className="text-sm font-bold text-gray-900">{item.name}</span>
      </div>
    </div>
  </a>
);

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-primary/20 overflow-hidden relative">
      <Navbar />
      
      {/* Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-50/40 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />
      </div>

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 text-center max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-black italic text-gray-900 leading-tight mb-6">
              LO QUE DICEN <span className="text-primary">NUESTROS CLIENTES</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
              La confianza se construye con resultados reales. Cada cliente recibe asesoramiento personalizado, 
              atención dedicada y acceso a marcas de máxima calidad. Estas experiencias reflejan nuestro 
              compromiso con la seguridad, el rendimiento y un servicio que marca la diferencia.
            </p>
          </motion.div>
        </div>

        {/* Carousel Top - Left to Right */}
        <div className="mb-12 relative w-full overflow-hidden">
          <div className="flex w-max animate-scroll-left hover:[animation-play-state:paused]">
            {[...TESTIMONIALS_TOP, ...TESTIMONIALS_TOP].map((item, idx) => (
              <TestimonialCard key={`top-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Carousel Bottom - Right to Left */}
        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-scroll-right hover:[animation-play-state:paused]">
            {[...TESTIMONIALS_BOTTOM, ...TESTIMONIALS_BOTTOM].map((item, idx) => (
              <TestimonialCard key={`bottom-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }
        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }
      `}</style>
    </div>
  );
}
