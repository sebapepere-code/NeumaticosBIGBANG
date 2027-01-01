// Catálogo de muestra. Fijo (antes se sorteaba en cada visita) y con la cubierta
// que corresponde a cada línea: el dibujo de la goma acompaña al uso.
const LINEAS = [
  { foto: "ruta", linea: "Sport Force+", uso: "Ruta" },
  { foto: "turismo", linea: "Touring Line", uso: "Ruta" },
  { foto: "pista", linea: "Track Slick", uso: "Pista" },
  { foto: "urbana", linea: "City Grip", uso: "Ciudad" },
  { foto: "mixta", linea: "Dual Trail", uso: "Mixto" },
  { foto: "enduro", linea: "Enduro Pro", uso: "Mixto" },
  { foto: "clasica", linea: "Classic Road", uso: "Ciudad" },
  { foto: "custom", linea: "Custom Wide", uso: "Ruta" },
  { foto: "rayo", linea: "Race Force", uso: "Pista" },
  { foto: "scooter", linea: "Scoot City", uso: "Ciudad" },
  { foto: "lluvia", linea: "Rain Force", uso: "Pista" },
  { foto: "trail", linea: "Trail Road", uso: "Mixto" },
];
export const BRANDS = ["Mitas", "Dunlop", "Pirelli", "Michelin", "Metzeler"];
export const USAGES = ["Ruta", "Ciudad", "Mixto", "Pista"];
export const SIZES = ["110/70-17", "120/70-17", "140/70-17", "160/60-17", "180/55-17", "190/50-17"];
const CC = ["300cc", "400cc", "600cc", "1000cc"];

export const PRODUCTS = Array.from({ length: 32 }, (_, i) => {
  const l = LINEAS[(i * 5) % LINEAS.length], m = (i * 7 + 1) % SIZES.length;
  return {
    id: i + 1,
    brand: BRANDS[(i * 3 + Math.floor(i / 5)) % BRANDS.length],
    model: l.linea,
    size: SIZES[m],
    usage: l.uso,
    displacement: CC[Math.min(3, Math.floor(m / 1.5))],
    price: 155 + m * 24 + ((i * 37) % 9) * 7,
    image: `/img/c/${l.foto}.webp`,
  };
});
export type Producto = (typeof PRODUCTS)[number];
