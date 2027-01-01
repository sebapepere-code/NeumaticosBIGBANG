import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Ap } from "@/components/Ap";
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

const Estrellas = ({ n }: { n: number }) => (
  <div className="e" role="img" aria-label={`${n} de 5 estrellas`}>
    {Array.from({ length: n }).map((_, i) => <Star key={i} />)}
  </div>
);

const TestimonialCard = ({ item, onInteraction, copia }: { item: typeof TESTIMONIALS_TOP[0]; onInteraction: () => void; copia: boolean }) => (
  <div className="tj" onClick={onInteraction} aria-hidden={copia || undefined}>
    <a href={item.link} target="_blank" rel="noopener noreferrer" tabIndex={copia ? -1 : undefined} aria-label={`Ver la reseña de ${item.name} en Google Maps`} onClick={(e) => e.stopPropagation()}>
      <MapPin />
    </a>
    <Estrellas n={item.stars} />
    <p>"{item.text}"</p>
    <span className="n">{item.name}</span>
  </div>
);

export default function Testimonials() {
  const [isPaused, setIsPaused] = useState(false);

  // Toggle pause on interaction
  const handleInteraction = () => {
    setIsPaused(prev => !prev);
  };

  const fila = (lista: typeof TESTIMONIALS_TOP, c: string) => (
    <div
      className="fila"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className={`cinta ${c}`} style={{ animationPlayState: isPaused ? "paused" : "running" }}>
        {[...lista, ...lista, ...lista].map((item, idx) => (
          <TestimonialCard key={idx} item={item} copia={idx >= lista.length} onInteraction={handleInteraction} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="bb">
      <Navbar />
      <section className="tes">
        <div className="tes-f" />
        <div className="tes-h">
          <Ap>
            <div className="estr">
              <Estrellas n={5} />
              <span>4.9 promedio • Basado en clientes reales</span>
            </div>
            <h1>Lo que dicen nuestros clientes</h1>
            <p>
              La confianza se construye con resultados reales. Cada cliente recibe asesoramiento personalizado, atención
              dedicada y acceso a marcas de máxima calidad.
            </p>
          </Ap>
        </div>
        {fila(TESTIMONIALS_TOP, "a")}
        {fila(TESTIMONIALS_BOTTOM, "b")}
        {isPaused && <div className="reanuda">(Toca para reanudar)</div>}
      </section>
      <Footer />
    </div>
  );
}
