import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Ap } from "@/components/Ap";

const CATEGORIES = [
  { id: 1, name: "Neumáticos", slug: "neumaticos", image: "/img/noche-cubierta.webp", description: "Competición y calle", alto: 462, chico: 372, sombra: 230 },
  { id: 3, name: "Lubricantes", slug: "lubricantes", image: "/img/noche-aceite.webp", description: "Sintéticos y Semi", alto: 424, chico: 340, sombra: 330 },
  { id: 4, name: "Llantas", slug: "llantas", image: "/img/noche-llanta.webp", description: "Aleación ligera", alto: 418, chico: 268, sombra: 360 },
];

export function Categories() {
  const [sel, setSel] = useState(1);
  const caja = useRef<HTMLDivElement>(null);

  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  // En celular las tres se pasan de costado: la del medio es la elegida
  const pasar = (i: number) => {
    const c = caja.current, e = c?.children[i] as HTMLElement | undefined;
    if (c && e) c.scrollTo({ left: e.offsetLeft - (c.clientWidth - e.offsetWidth) / 2, behavior: "smooth" });
  };
  useEffect(() => {
    const c = caja.current;
    if (!c) return;
    const mide = () => {
      if (c.scrollWidth <= c.clientWidth + 4) return;
      const m = c.scrollLeft + c.clientWidth / 2;
      let mejor = 0, d = Infinity;
      Array.from(c.children).forEach((e, i) => {
        const h = e as HTMLElement, x = Math.abs(h.offsetLeft + h.offsetWidth / 2 - m);
        if (x < d) { d = x; mejor = i; }
      });
      setSel(mejor);
    };
    mide();
    c.addEventListener("scroll", mide, { passive: true });
    return () => c.removeEventListener("scroll", mide);
  }, []);

  return (
    <section className="ext" id="categorias">
      <div className="wrap">
        <div className="ext-h">
          <Ap>
            <h2 className="h-sec">Categorías Populares</h2>
            <p>Todo para tu moto</p>
          </Ap>
          <a href="#catalogo" className="ext-v" onClick={(e) => { e.preventDefault(); scrollToCatalog(); }}>
            VER TODO <ArrowUpRight />
          </a>
        </div>

        <div style={{ position: "relative" }}>
          <div className="ext-g" ref={caja}>
            {CATEGORIES.map((cat, i) => {
              const p = {
                className: `ex${sel === i ? " on" : ""}`,
                onMouseEnter: () => setSel(i),
                onFocus: () => setSel(i),
              };
              const dentro = (
                <>
                  <div className="ex-p" style={{ "--alto": `${cat.alto}px`, "--am": `${cat.chico}px`, "--sw": `${cat.sombra}px` } as React.CSSProperties}>
                    <img className="r" src={cat.image} alt="" />
                    <img src={cat.image} alt={cat.name} />
                  </div>
                  <div className="ex-t">
                    <div>
                      <h3>{cat.name}</h3>
                      <p>{cat.description}</p>
                    </div>
                    <i><ArrowRight /></i>
                  </div>
                </>
              );
              return cat.slug === "neumaticos" ? (
                <button type="button" key={cat.id} onClick={scrollToCatalog} {...p}>{dentro}</button>
              ) : (
                <Link key={cat.id} href={`/${cat.slug}`} {...p}>{dentro}</Link>
              );
            })}
          </div>
          <div className="flechas">
            <button type="button" aria-label="Anterior" disabled={sel === 0} onClick={() => pasar(sel - 1)}><ChevronLeft /></button>
            <button type="button" aria-label="Siguiente" disabled={sel === 2} onClick={() => pasar(sel + 1)}><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
