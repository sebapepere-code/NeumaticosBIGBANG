import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, ChevronDown, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cartStore";

// Mock Data Generation
const BRANDS = ["Mitas", "Dunlop", "Pirelli", "Michelin", "Metzeler"];
const USAGES = ["Ruta", "Ciudad", "Mixto", "Pista"];
const SIZES = ["120/70-17", "160/60-17", "180/55-17", "190/50-17", "110/70-17", "140/70-17"];
const DISPLACEMENTS = ["300cc", "400cc", "600cc", "1000cc"];

const PRODUCTS = Array.from({ length: 32 }).map((_, i) => ({
  id: i + 1,
  brand: BRANDS[Math.floor(Math.random() * BRANDS.length)],
  model: `Sport Force+ ${i + 1}EVO`,
  size: SIZES[Math.floor(Math.random() * SIZES.length)],
  usage: USAGES[Math.floor(Math.random() * USAGES.length)],
  displacement: DISPLACEMENTS[Math.floor(Math.random() * DISPLACEMENTS.length)],
  price: Math.floor(Math.random() * 200) + 150,
  image: "/assets/product-tire.png",
  tags: Math.random() > 0.5 ? ["Alto Rendimiento"] : ["Durabilidad"]
}));

export function Catalog() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedUsage, setSelectedUsage] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const { toast } = useToast();
  const { addItem } = useCartStore();

  const handleAddToCart = (product: typeof PRODUCTS[0]) => {
    addItem({
      id: product.id,
      name: `${product.brand} ${product.model}`,
      brand: product.brand,
      price: product.price,
      image: product.image,
    });
    toast({
      title: "Agregado al carrito",
      description: `${product.brand} ${product.model} se agregó correctamente.`,
    });
  };

  const isFiltering = selectedBrand !== "all" || selectedUsage !== "all" || selectedSize !== "all";

  const filteredProducts = PRODUCTS.filter(p => {
    if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
    if (selectedUsage !== "all" && p.usage !== selectedUsage) return false;
    if (selectedSize !== "all" && p.size !== selectedSize) return false;
    return true;
  });

  // Responsive limit: 16 on desktop, 8 on mobile
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const initialLimit = isMobile ? 8 : 16;
  
  const visibleProducts = (isFiltering || showAll) ? filteredProducts : filteredProducts.slice(0, initialLimit);
  const hasMore = !isFiltering && !showAll && filteredProducts.length > initialLimit;

  const limpiar = () => {
    setSelectedBrand("all");
    setSelectedSize("all");
    setSelectedUsage("all");
  };

  return (
    <section className="taller cat" id="catalogo">
      <div className="wrap">
        <div className="cat-h">
          <h2 className="h-sec">Elegí el neumático ideal según tu moto y estilo de conducción</h2>
          <p>Utilizá nuestro filtro avanzado para encontrar la cubierta perfecta para tu máquina.</p>
        </div>

        <div className="filtros">
          <span className="disp">Catálogo Completo</span>
          <span className="por"><Filter /> Filtrar por:</span>

          <Select onValueChange={setSelectedBrand} value={selectedBrand}>
            <SelectTrigger className="sel" aria-label="Marca"><SelectValue placeholder="Marca" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las Marcas</SelectItem>
              {BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select onValueChange={setSelectedSize} value={selectedSize}>
            <SelectTrigger className="sel" aria-label="Medida"><SelectValue placeholder="Medida" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las Medidas</SelectItem>
              {SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select onValueChange={setSelectedUsage} value={selectedUsage}>
            <SelectTrigger className="sel" aria-label="Uso"><SelectValue placeholder="Uso" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todo tipo de uso</SelectItem>
              {USAGES.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
            </SelectContent>
          </Select>

          <button type="button" className="limpiar" onClick={limpiar}>Limpiar</button>
        </div>

        <div className="grilla">
          <AnimatePresence mode="popLayout">
            {visibleProducts.map((product) => (
              <motion.article
                key={product.id}
                className="cub"
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="cub-p" />
                <div className="cub-n">
                  <img className="s" src="/img/cubierta-sombra.webp" alt="" loading="lazy" />
                  <img className="n" src="/img/cubierta.webp" alt={`Cubierta ${product.brand} ${product.model}`} loading="lazy" />
                </div>
                <div className="cub-t">
                  <span className="disp med">{product.size}</span>
                  <h3>{product.model}</h3>
                  <p className="dat">
                    {product.brand}<br />
                    {product.usage}, {product.displacement}<br />
                    {product.tags.join(", ")}
                  </p>
                  <span className="pre">${product.price}</span>
                  <button type="button" className="btn-bb tinta" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart /> Comprar
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {hasMore && (
          <div className="mas">
            <button type="button" className="btn-bb blanco" onClick={() => setShowAll(true)}>
              Mostrar más <ChevronDown />
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="nada">
            <p>No se encontraron productos con esos filtros.</p>
            <button type="button" className="btn-bb tinta" onClick={limpiar}>Limpiar filtros</button>
          </div>
        )}
      </div>
    </section>
  );
}
