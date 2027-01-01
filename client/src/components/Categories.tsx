import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { useLocation } from "wouter";
import { Ap } from "@/components/Ap";

const CATEGORIES = [
  { id: 1, name: "Neumáticos", slug: "neumaticos", image: "/img/c/ruta.webp", description: "Competición y calle", alto: 372, chico: 318 },
  { id: 3, name: "Lubricantes", slug: "lubricantes", image: "/img/c/aceite-1.webp", description: "Sintéticos y Semi", alto: 340, chico: 300 },
  { id: 4, name: "Llantas", slug: "llantas", image: "/img/c/llanta-1.webp", description: "Aleación ligera", alto: 340, chico: 290 },
];

export function Categories() {
  const [sel, setSel] = useState(0);
  const [, ir] = useLocation();
  const dedo = useRef<{ x: number; y: number } | null>(null);
  const paso = useRef(false);

  const scrollToCatalog = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  // Celular: la elegida adelante y las otras dos asomando detrás. Al pasar, rotan las tres.
  const girar = (d: number) => setSel((v) => (v + d + 3) % 3);
  const celular = () => window.matchMedia("(max-width:960px)").matches;
  const baja = (e: React.PointerEvent) => { dedo.current = { x: e.clientX, y: e.clientY }; paso.current = false; };
  const sube = (e: React.PointerEvent) => {
    const d = dedo.current; dedo.current = null;
    if (!d || !celular()) return;
    const x = e.clientX - d.x;
    if (Math.abs(x) > 34 && Math.abs(x) > Math.abs(e.clientY - d.y)) { paso.current = true; girar(x < 0 ? 1 : -1); }
  };
  const tocar = (i: number, slug: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (paso.current) { paso.current = false; return; }
    if (celular() && i !== sel) { setSel(i); return; }
    if (slug === "neumaticos") scrollToCatalog(); else ir(`/${slug}`);
  };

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
          <div className="ext-g" onPointerDown={baja} onPointerUp={sube} onPointerCancel={() => { dedo.current = null; }}>
            {CATEGORIES.map((cat, i) => (
              <a
                key={cat.id}
                href={cat.slug === "neumaticos" ? "#catalogo" : `/${cat.slug}`}
                className={`ex p${(i - sel + 3) % 3}${sel === i ? " on" : ""}`}
                draggable={false}
                onClick={tocar(i, cat.slug)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse" && !celular()) setSel(i); }}
              >
                <div className="ex-p" style={{ "--alto": `${cat.alto}px`, "--am": `${cat.chico}px` } as React.CSSProperties}>
                  <img src={cat.image} alt={cat.name} draggable={false} />
                </div>
                <div className="ex-t">
                  <div>
                    <h3>{cat.name}</h3>
                    <p>{cat.description}</p>
                  </div>
                  <i><ArrowRight /></i>
                </div>
              </a>
            ))}
          </div>
          <div className="flechas">
            <button type="button" aria-label="Anterior" onClick={() => girar(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Siguiente" onClick={() => girar(1)}><ChevronRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
