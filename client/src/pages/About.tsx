import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Ap } from "@/components/Ap";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Headphones, Award, Truck, Zap } from "lucide-react";

const DIFFERENTIALS = [
  { icon: Zap, title: "Enfoque 300cc+", desc: "Especialización total en neumáticos de alto rendimiento." },
  { icon: Headphones, title: "Asesoramiento Personalizado", desc: "Recomendaciones reales según tu moto y estilo de manejo." },
  { icon: Award, title: "Marcas Top", desc: "Trabajamos con lo mejor: Mitas, Dunlop y más." },
  { icon: Truck, title: "Envíos Rápidos", desc: "Compra fácil y recibe en cualquier punto de Uruguay." },
];

const PRODUCTOS = [
  { f: "llanta", a: 262, md: true },
  { f: "cubierta", a: 330 },
  { f: "cubierta", a: 330, md: true },
  { f: "aceite", a: 232 },
  { f: "bateria", a: 176 },
  { f: "cubierta", a: 330 },
  { f: "llanta", a: 262, md: true },
];

const FAQS = [
  {
    q: "¿Cómo sé si el neumático es compatible con mi moto?",
    a: "En nuestra web podés usar los filtros para encontrar el neumático exacto que necesitás. Podés seleccionar la medida, la marca y el tipo de uso (ruta, ciudad o mixto). La medida del neumático se encuentra escrita en el costado del neumático actual de tu moto (por ejemplo: 120/70-17). Simplemente ingresá esa medida en el filtro y verás todas las opciones compatibles."
  },
  {
    q: "¿Cómo funciona el proceso de compra?",
    a: "Solo tenés que elegir el neumático compatible usando los filtros, entrar al producto y hacer clic en Comprar. Luego completás tus datos y el pago. Una vez confirmada la compra, nosotros nos encargamos que el neumático te llegue desde ese mismo día hasta 2 días hábiles como máximo."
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
    <div className="bb">
      <Navbar />

      <section className="loc">
        <div className="loc-t">
          <Ap>
            <h1>Asesoramiento<br />Real</h1>
            <p>
              Especialistas en neumáticos para motos de 300cc en adelante. Priorizamos tu seguridad con asesoramiento experto
              según tu uso, estilo de conducción y envíos rápidos a todo el país.
            </p>
          </Ap>
        </div>
        <Ap className="loc-i" x={60} d={0.1}>
          <img src="/img/local.webp" alt="Local de Big Bang, con motos en la puerta" width={914} height={712} />
        </Ap>
        <div className="loc-d">
          <div><b>+6</b><span>años de experiencia</span></div>
          <div><b>Marcas top</b><span>Dunlop, Mitas y más</span></div>
          <div><b>Asesoramiento</b><span>Personalizado según tu moto</span></div>
        </div>
      </section>

      <section className="hist">
        <div className="hist-f" role="img" aria-label="Interior del local de Big Bang, con las estanterías llenas de cubiertas" />
        <div className="wrap hist-t">
          <Ap>
            <h2 className="h-sec">Nuestra Historia</h2>
            <p>
              Big Bang comenzó en <strong>2020</strong>, enfrentando los desafíos de la pandemia global. Fue en ese momento
              cuando Marcelo decidió volcar su experiencia técnica y su pasión por las ventas en este proyecto.
            </p>
            <p>
              Desde el inicio, el objetivo fue claro: no solo vender neumáticos, sino ofrecer{" "}
              <strong>calidad y atención personalizada</strong>. Entendemos las necesidades del motociclista porque hablamos el
              mismo idioma.
            </p>
          </Ap>
        </div>
      </section>

      <section className="taller dif">
        <div className="wrap">
          <Ap>
            <h2 className="h-sec">Nuestros Diferenciales</h2>
            <p className="dif-s">¿Por qué elegirnos?</p>
          </Ap>
          <div className="dif-g">
            {DIFFERENTIALS.map(({ icon: I, title, desc }, i) => (
              <div key={title}>
                <Ap d={i * 0.07}>
                  <I />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </Ap>
              </div>
            ))}
          </div>
          <div className="bode" aria-hidden="true">
            {PRODUCTOS.map((p, i) => (
              <span key={i} className={p.md ? "md" : ""} style={{ "--a": `${p.a}px` } as React.CSSProperties}>
                <img src={`/img/${p.f}.webp`} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="faq">
        <div className="wrap faq-g">
          <div className="faq-l">
            <h2 className="h-sec">Preguntas Habituales</h2>
            <p>Dudas Frecuentes</p>
            <div className="faq-c">
              <p>¿Tenés otra consulta específica?</p>
              <a href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer" className="btn-bb">Consultanos</a>
            </div>
          </div>
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQS.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="it">
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent className="r">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <Footer />
    </div>
  );
}
