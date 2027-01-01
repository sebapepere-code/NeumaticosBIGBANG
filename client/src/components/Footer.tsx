import { Link } from "wouter";
import { Logo, NavItems } from "@/components/Navbar";
import { Children, type ReactElement } from "react";

export function Footer() {
  const items = Children.toArray((NavItems({}) as ReactElement<{ children: ReactElement[] }>).props.children);
  return (
    <footer className="pie">
      <div className="wrap">
        <div className="pie-g">
          <Logo />
          <ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
        <div className="pie-f">
          <p>&copy; 2024 Big Bang Neumáticos. Todos los derechos reservados.</p>
          <div>
            <Link href="/terminos-y-privacidad" onClick={() => window.scrollTo(0, 0)}>Términos y Privacidad</Link>
            <a href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
