import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, Headphones, Award, Zap, History } from "lucide-react";
import { useState, useEffect } from "react";

const DIFFERENTIALS = [
  {
    icon: <Zap className="w-8 h-8 text-primary" />,
    title: "Especialización 300cc+",
    desc: "Neumáticos de alto rendimiento diseñados para la potencia de tu máquina."
  },
  {
    icon: <Headphones className="w-8 h-8 text-primary" />,
    title: "Atención Personalizada",
    desc: "Asesoría experta según tu estilo de conducción y objetivos de uso."
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "Marcas Premium: Mitas",
    desc: "Tecnología europea, dentro del top 5 mundial de neumáticos."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Marcas Confiables: Dunlop",
    desc: "Ingeniería japonesa de precisión, líder global en seguridad."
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
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setImageIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* 1) Hero Section */}
      <section className="pt-32 pb-20 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-display font-black italic text-gray-900 leading-tight">
              PASIÓN POR <br />
              LA <span className="text-primary">PERFECCIÓN</span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              Calidad, seguridad y asesoría experta en neumáticos para tu moto. 
              Desde 2020 acompañamos a motociclistas exigentes con productos premium y atención personalizada.
            </p>
          </motion.div>

          <div className="relative h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={imageIndex}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.1, y: -20 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <img 
                  src={imageIndex === 0 ? "/assets/local-1.png" : "/assets/local-2.png"} 
                  alt="Big Bang Store" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>
            
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </section>

      {/* 2) Historia */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-center md:text-left"
          >
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <History className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-display font-bold text-gray-900">Nuestra Historia</h2>
            </div>
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Big Bang nació en <span className="text-gray-900 font-semibold">2020</span>, un año de desafíos globales. En plena pandemia, decidimos apostar por lo que nos apasiona: las dos ruedas.
              </p>
              <p>
                Marcelo, nuestro fundador, inició este camino impulsado por su vasta experiencia técnica y una pasión innegociable por las motos. Entendió que el motociclista uruguayo no solo buscaba una cubierta, sino <span className="text-primary font-medium">seguridad y asesoramiento honesto</span>.
              </p>
              <p>
                Desde el primer día, nos enfocamos en traer lo mejor del mundo a Uruguay, priorizando la calidad del producto y el trato humano personalizado que nos distingue hoy como referentes en el sector.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3) Diferenciales */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">¿Por qué Big Bang?</h2>
            <h3 className="text-3xl font-display font-bold text-gray-900">Lo que nos hace diferentes</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIFFERENTIALS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden bg-white rounded-2xl p-2">
                  <CardContent className="p-8 space-y-4">
                    <div className="p-4 bg-gray-50 rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
                      {item.icon}
                    </div>
                    <h4 className="text-xl font-display font-bold text-gray-900">{item.title}</h4>
                    <p className="text-gray-500 font-light leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4) FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16 space-y-2">
            <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Centro de Ayuda</h2>
            <h3 className="text-3xl font-display font-bold text-gray-900">Preguntas Frecuentes</h3>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border border-gray-100 rounded-2xl px-6 bg-gray-50/50">
                <AccordionTrigger className="text-left font-display font-bold text-gray-900 hover:text-primary transition-colors hover:no-underline py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 font-light leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
