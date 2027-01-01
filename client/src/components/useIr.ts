import { useLocation } from "wouter";

/** Navegación del menú: mismas reglas que antes (secciones de la portada, arriba de todo y preguntas). */
export function useIr(cerrar?: () => void) {
  const [location, setLocation] = useLocation();
  const baja = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return {
    location,
    seccion: (id: string) => {
      cerrar?.();
      if (location !== "/") {
        setLocation("/");
        setTimeout(() => baja(id), 100);
      } else baja(id);
    },
    inicio: () => {
      cerrar?.();
      if (location !== "/") {
        setLocation("/");
        setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
      } else window.scrollTo({ top: 0, behavior: "smooth" });
    },
    arriba: () => { cerrar?.(); window.scrollTo({ top: 0, behavior: "smooth" }); },
    preguntas: () => {
      cerrar?.();
      if (location === "/sobre-nosotros") baja("faq");
      else setTimeout(() => baja("faq"), 100);
    },
  };
}
