import { ArrowRight, Crosshair, Disc3, CircleGauge } from "lucide-react";

const TITULO = ["Neumáticos de", "calidad mundial", "con entrega rápida", "en Uruguay"];

export function Hero() {
  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero-f" />
      <div className="hero-t">
        <h1>
          {TITULO.map((t, i) => (
            <span key={t} style={{ "--i": i } as React.CSSProperties}>{t} </span>
          ))}
        </h1>
        <p>
          Especialistas en neumáticos para motos de 300cc en adelante. Te asesoramos según tu moto, tu uso y tu estilo de
          conducción. Trabajamos con marcas top como Mitas y Dunlop, con envíos rápidos a todo el país.
        </p>
        <button type="button" className="btn-bb" onClick={scrollToCatalog}>
          Ver catálogo <ArrowRight className="va" />
        </button>
      </div>

      <div className="hero-n">
        <img className="s" src="/img/neumatico-sombra.webp" alt="" />
        <img className="n" src="/img/neumatico.webp" alt="Neumático de moto" fetchPriority="high" />
      </div>

      <div className="franja">
        <ul>
          <li><CircleGauge /> Potencia</li>
          <li><Crosshair /> Precisión</li>
          <li><Disc3 /> Control</li>
        </ul>
      </div>
    </section>
  );
}
