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
    q: "¿Cómo sé si el neumático es compatible con mi moto?",
    a: "En nuestra web podés usar los filtros para encontrar el neumático exacto que necesitás. Podés seleccionar la medida, la marca y el tipo de uso (ruta, ciudad o mixto). La medida del neumático se encuentra escrita en el costado del neumático actual de tu moto (por ejemplo: 120/70-17). Simplemente ingresá esa medida en el filtro y verás todas las opciones compatibles."
  },
  {
    q: "¿Cómo funciona el proceso de compra?",
    a: "Solo tenés que elegir el neumático compatible usando los filtros, entrar al producto y hacer clic en Comprar. Luego completás tus datos y el pago. Una vez confirmada la compra, nosotros nos encargamos que el neumatico te llegue desde ese mismo dia hasta 2 dias habiles como maximo."
  },
  {
    q: "¿Cuándo debo cambiar los neumáticos de mi moto?",
    a: "Debes cambiarlos cuando la profundidad del dibujo sea inferior a 1.6mm, si notas grietas en los laterales, o si el neumático tiene más de 5 años de fabricación. La seguridad es lo primero."
  },
  {
    q: "¿Qué diferencia hay entre neumáticos deportivos y touring?",
    a: "Los deportivos priorizan el agarre y la temperatura rápida para curvas, sacrificando duración. Los touring están diseñados para largos recorridos, ofreciendo mayor kilometraje y mejor evacuación de agua."
  },
  {
    q: "¿Ofrecen instalación?",
    a: "No realizamos instalaciones. Somos especialistas en la venta y asesoramiento de neumáticos, enfocándonos en brindarte el mejor producto al mejor precio y enviártelo donde lo necesites. Recomendamos realizar la instalación en un taller especializado de confianza."
  }
];

export default function About() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 overflow-x-hidden relative">
      <Navbar />
      
      {/* 1) Intro + Animation Section (REPLICA EXACTA) */}
      <section className="relative min-h-screen flex items-center overflow-hidden pb-0 mb-0">
        <div className="relative z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* COLUMNA IZQUIERDA (Texto + Indicadores en Desktop) */}
            <div className="space-y-6 flex flex-col order-1 lg:order-1">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                Asesoramiento <span className="text-primary">Real</span>
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-lg leading-relaxed">
                Especialistas en neumáticos para motos de 300cc en adelante. 
                Priorizamos tu seguridad con asesoramiento experto según tu uso, 
                estilo de conducción y envíos rápidos a todo el país.
              </p>

              {/* TRUST INDICATORS - DESKTOP ONLY */}
              <div className="hidden lg:grid grid-cols-3 gap-4 pt-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                  className="flex flex-col"
                >
                  <span className="text-primary font-black text-3xl">+6</span>
                  <span className="text-xs text-gray-500 font-medium mt-1 leading-tight">años de experiencia</span>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
                  className="flex flex-col"
                >
                  <span className="text-primary font-black text-3xl">Marcas top</span>
                  <span className="text-xs text-gray-500 font-medium mt-1 leading-tight">Dunlop, Mitas y más</span>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="flex flex-col"
                >
                  <span className="text-primary font-black text-3xl">Asesoramiento</span>
                  <span className="text-xs text-gray-500 font-medium mt-1 leading-tight">Personalizado según tu moto</span>
                </motion.div>
              </div>
            </div>

            {/* COLUMNA DERECHA (Imagen con animación) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 1.2, 
                ease: "easeOut",
                delay: 0.3 
              }}
              className="relative w-full flex justify-center lg:justify-end order-2 lg:order-2"
            >
              <img 
                src="/assets/store-new-hero-v2.png" 
                alt="Asesoramiento Real"
                className="w-full h-auto drop-shadow-2xl translate-x-0"
                loading="eager"
              />
            </motion.div>

            {/* TRUST INDICATORS - MOBILE ONLY (Reordered to be below image) */}
            <div className="lg:hidden order-3 flex justify-between items-start pt-6 w-full px-4 border-t border-gray-100/30">
              <div className="flex gap-4 min-w-0 flex-1">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex flex-col text-center items-center flex-1 min-w-0"
                >
                  <span className="text-primary font-black text-lg leading-none">+6</span>
                  <span className="text-[10px] text-gray-500 font-medium mt-1.5 leading-tight max-w-[60px] break-words">años de experiencia</span>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col text-center items-center flex-1 min-w-0"
                >
                  <span className="text-primary font-black text-lg leading-none">Marcas top</span>
                  <span className="text-[10px] text-gray-500 font-medium mt-1.5 leading-tight max-w-[65px] break-words">Dunlop, Mitas y más</span>
                </motion.div>
              </div>

              <div className="w-4" /> {/* Espaciador de seguridad entre grupos */}

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col text-center items-center flex-1 min-w-0"
              >
                <span className="text-primary font-black text-lg leading-none">Asesoramiento</span>
                <span className="text-[10px] text-gray-500 font-medium mt-1.5 leading-tight max-w-[90px] break-words">Personalizado según tu moto</span>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* 2) Our History (Inverted Layout) */}
      <section className="py-24 bg-white/50 backdrop-blur-sm relative z-10">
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
            {/* Background Gradients for Visual Appeal */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-500/20 rounded-full blur-3xl -z-10" />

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
      <section className="py-24 relative z-10">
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
      <section id="faq" className="py-24 bg-gray-50/50 relative z-10">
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
             <a href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer" className="inline-block w-full sm:w-auto">
               <Button className="bg-gray-900 hover:bg-primary text-white rounded-full px-8 py-6 font-bold tracking-wide shadow-lg hover:shadow-xl transition-all text-sm md:text-base w-full sm:w-auto">
                 Consultanos
               </Button>
             </a>
          </div>
        </div>
      </section>
    </div>
  );
}
