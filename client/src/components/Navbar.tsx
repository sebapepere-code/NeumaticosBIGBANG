import { Menu, ShoppingCart } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cartStore";
import { CartDrawer } from "@/components/CartDrawer";
import { useIr } from "@/components/useIr";

export const Logo = () => (
  <span className="logo">BIG <b>BANG</b></span>
);

export function NavItems({ cerrar }: { cerrar?: () => void }) {
  const ir = useIr(cerrar);
  const a = (r: string) => (ir.location === r ? "act" : "");
  return (
    <>
      <button type="button" onClick={ir.inicio} className={a("/")}>Inicio</button>
      <button type="button" onClick={() => ir.seccion("catalogo")}>Catálogo</button>
      <button type="button" onClick={() => ir.seccion("categorias")}>Productos extra</button>
      <Link href="/sobre-nosotros" onClick={ir.arriba} className={a("/sobre-nosotros")}>Sobre el negocio</Link>
      <Link href="/testimonios" onClick={ir.arriba} className={a("/testimonios")}>Testimonios</Link>
      <Link href="/sobre-nosotros?section=faq" onClick={ir.preguntas}>Preguntas Frecuentes</Link>
    </>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, openCart } = useCartStore();
  const n = items.reduce((t, i) => t + i.quantity, 0);

  return (
    <>
      <CartDrawer />
      <nav className="nav" aria-label="Principal">
        <div className="wrap">
          <Link href="/" aria-label="Big Bang, inicio" onClick={() => window.scrollTo(0, 0)}><Logo /></Link>
          <div className="nav-l"><NavItems /></div>
          <div className="nav-d">
            <button type="button" className="nav-i" onClick={openCart} aria-label={`Abrir carrito (${n})`}>
              <ShoppingCart />
              {n > 0 && <i>{n}</i>}
            </button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button type="button" className="nav-i solo-m" aria-label="Abrir menú"><Menu /></button>
              </SheetTrigger>
              <SheetContent side="right" aria-describedby={undefined} className="cajon" style={{ maxWidth: 340 }}>
                <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                <div className="menu-m">
                  <Logo />
                  <NavItems cerrar={() => setIsOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
