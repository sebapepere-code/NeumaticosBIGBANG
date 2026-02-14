import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, Headphones, Award, Truck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const DIFFERENTIALS = [
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Enfoque 300cc+",
    desc: "Especialización total en neumáticos de alto rendimiento."
  },
  {
    icon: <Headphones className="w-6 h-6 text-primary" />,
    title: "Asesoramiento Personalizado",
    desc: "Recomendaciones reales según tu moto y estilo de manejo."
  },
  {
    icon: <Award className="w-6 h-6 text-primary" />,
    title: "Marcas Top",
    desc: "Trabajamos con lo mejor: Mitas, Dunlop y más."
  },
  {
    icon: <Truck className="w-6 h-6 text-primary" />,
    title: "Envíos Rápidos",
    desc: "Compra fácil y recibe en cualquier punto de Uruguay."
  }
];

const FAQS = [
  {
    q: "¿Cuándo debo cambiar los neumáticos de mi moto?",
    a: "Debes cambiarlos cuando la profundidad del dibujo sea inferior a 1.6mm, si notas grietas en los laterales, o si el neumático tiene más de 5 años de fabricación. La seguridad es lo primero."
  },
  {
    q: "¿Qué diferencia hay entre neumáticos deportivos y touring?",
    a: "Los deportivos priorizan el agarre y la temperatura rápida para curvas, sacrificando duración. Los touring están diseñados para largos recorridos, ofreciendo mayor kilometraje y mejor evacuación de agua."
  },
  {
    q: "¿Cómo elijo el tamaño correcto de neumático?",
    a: "Siempre recomendamos seguir las especificaciones del fabricante de tu moto. Puedes encontrar esta información en el manual o en el flanco de tu neumático actual (ej. 120/70-17)."
  },
  {
    q: "¿Ofrecen instalación o asesoría post-venta?",
    a: "Absolutamente. Brindamos asesoría personalizada para asegurar que elijas el neumático ideal y te acompañamos con recomendaciones de presión y mantenimiento para maximizar su vida útil."
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-primary/20 overflow-hidden">
      <Navbar />
      
      {/* Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-50/40 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-blue-50/30 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-red-50/30 rounded-full blur-[90px]" />
      </div>

      {/* 1) Intro + Animation Section */}
      <section className="pt-32 pb-20 relative">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 relative z-10"
          >
            <h1 className="text-[2.5rem] md:text-[3.25rem] font-display font-black italic text-gray-900 leading-tight uppercase">
              ASESORAMIENTO <br/>
              <span className="text-primary">REAL</span>
            </h1>
            <div className="w-20 h-1 bg-primary rounded-full" />
            <p className="text-gray-600 text-base md:text-lg font-light leading-relaxed max-w-lg">
              Especialistas en neumáticos para motos de 300cc en adelante. 
              Priorizamos tu seguridad con asesoramiento experto según tu uso, 
              estilo de conducción y envíos rápidos a todo el país.
            </p>
          </motion.div>

          {/* Right: Layered Animation */}
          <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
            
            {/* Layer 0: Blue Radial Gradient (Appears first) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.6, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute w-[80%] h-[80%] bg-accent/20 rounded-full blur-3xl z-0"
            />

            <div className="relative w-full h-full flex items-center justify-center">
               {/* Layer 1: Store Full Composite (Fades in to reveal bikes/wheels) - NO BASE IMAGE */}
               <motion.img 
                 src="/assets/store-new-hero.png" 
                 alt="Big Bang Storefront Complete" 
                 initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                 animate={{ opacity: 1, clipPath: "inset(0 0 0 0)" }}
                 transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
                 className="absolute w-full h-full object-contain z-20"
               />
               
               {/* Subtle floating particles/elements could go here if separate assets existed */}
            </div>
          </div>
        </div>
      </section>

      {/* 2) Our History (Inverted Layout) */}
      <section className="py-24 bg-white/50 backdrop-blur-sm relative">
        {/* Decorative Blob for History Section */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none -z-10" />

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="space-y-8 order-1"
          >
            <div className="space-y-4">
              <h2 className="text-[1.75rem] md:text-[2rem] font-display font-black italic text-gray-900 leading-tight">Nuestra Historia</h2>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                Big Bang comenzó en <span className="text-gray-900 font-semibold">2020</span>, enfrentando los desafíos de la pandemia global. Fue en ese momento cuando Marcelo decidió volcar su experiencia técnica y su pasión por las ventas en este proyecto.
              </p>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed font-light">
                Desde el inicio, el objetivo fue claro: no solo vender neumáticos, sino ofrecer <span className="text-primary font-medium">calidad y atención personalizada</span>. Entendemos las necesidades del motociclista porque hablamos el mismo idioma.
              </p>
            </div>
          </motion.div>

          {/* Right: Interior Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 group h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
              <img 
                src="/assets/store-interior.jpg" 
                alt="Big Bang Interior" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            {/* Decorative offset border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gray-200 rounded-2xl -z-10 h-[400px]" />
          </motion.div>

        </div>
      </section>

      {/* 3) Differentials */}
      <section className="py-24 relative">
        {/* Decorative Blob for Differentials Section */}
        <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-red-50/40 rounded-full blur-[80px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-2"
          >
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm">¿Por qué elegirnos?</h2>
            <h3 className="text-[1.75rem] md:text-[2rem] font-display font-black italic text-gray-900 leading-tight">Nuestros Diferenciales</h3>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIFFERENTIALS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="h-full bg-white p-8 rounded-xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="text-base md:text-lg font-display font-bold text-gray-900 mb-3">{item.title}</h4>
                  <p className="text-gray-500 font-light text-xs md:text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) FAQ Section */}
      <section className="py-24 bg-gray-50/50 relative">
        {/* Decorative Blob for FAQ Section */}
        <div className="absolute top-0 left-1/2 w-[500px] h-[500px] bg-blue-50/40 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10" />
        
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-primary font-bold tracking-widest uppercase text-xs md:text-sm">Dudas Frecuentes</h2>
            <h3 className="text-[1.75rem] md:text-[2rem] font-display font-black italic text-gray-900 leading-tight">Preguntas Habituales</h3>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4 mb-12">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border border-gray-200/60 rounded-xl px-6 bg-white shadow-sm">
                <AccordionTrigger className="text-left font-display font-bold text-gray-800 hover:text-primary transition-colors hover:no-underline py-5 text-sm md:text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-light leading-relaxed pb-6 text-sm md:text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center">
             <p className="text-gray-500 mb-4 font-light text-sm md:text-base">¿Tenés otra consulta específica?</p>
             <Button className="bg-gray-900 hover:bg-primary text-white rounded-full px-8 py-6 font-bold tracking-wide shadow-lg hover:shadow-xl transition-all text-sm md:text-base">
               Consultanos y te recomendamos el modelo ideal
             </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
