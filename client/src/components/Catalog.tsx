import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, ChevronDown, ShoppingCart, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

import { BRANDS, USAGES, SIZES, PRODUCTS, type Producto } from "@/lib/catalogo";

export function Catalog() {
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedUsage, setSelectedUsage] = useState<string>("all");
  const [selectedSize, setSelectedSize] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = (product: Producto) => {
    addItem({
      id: product.id,
      name: `${product.brand} ${product.model}`,
      brand: product.brand,
      price: product.price,
      image: product.image,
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
  const initialLimit = isMobile ? 10 : 16;
  
  const visibleProducts = (isFiltering || showAll) ? filteredProducts : filteredProducts.slice(0, initialLimit);
  const hasMore = !isFiltering && !showAll && filteredProducts.length > initialLimit;

  const limpiar = () => {
    setSelectedBrand("all");
    setSelectedSize("all");
    setSelectedUsage("all");
  };

  return (
    <section className="cat" id="catalogo">
      <div className="wrap">
        <div className="cat-h">
          <h2 className="h-sec">Elegí el neumático ideal según tu moto y estilo de conducción</h2>
          <p>Utilizá nuestro filtro avanzado para encontrar la cubierta perfecta para tu máquina.</p>
        </div>

      </div>

      <div className="filtros-b">
        <div className="wrap filtros">
          <span className="por"><Filter /> <b>Filtrar por:</b></span>

          <Select onValueChange={setSelectedBrand} value={selectedBrand}>
            <SelectTrigger className="sel" aria-label="Marca"><SelectValue placeholder="Marca" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all"><span className="lar">Todas las Marcas</span><span className="cor">Marcas</span></SelectItem>
              {BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select onValueChange={setSelectedSize} value={selectedSize}>
            <SelectTrigger className="sel" aria-label="Medida"><SelectValue placeholder="Medida" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all"><span className="lar">Todas las Medidas</span><span className="cor">Medidas</span></SelectItem>
              {SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>

          <Select onValueChange={setSelectedUsage} value={selectedUsage}>
            <SelectTrigger className="sel" aria-label="Uso"><SelectValue placeholder="Uso" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all"><span className="lar">Todo tipo de uso</span><span className="cor">Uso</span></SelectItem>
              {USAGES.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
            </SelectContent>
          </Select>

          <button type="button" className="limpiar" onClick={limpiar} disabled={!isFiltering} aria-label="Limpiar filtros"><X /> <b>Limpiar</b></button>
        </div>
      </div>

      <div className="wrap">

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
                <div className="cub-f"><img src={product.image} alt={`Cubierta ${product.brand} ${product.model}`} loading="lazy" width={400} height={400} /></div>
                <div className="cub-t">
                  <span className="disp med">{product.size}</span>
                  <h3>{product.brand} {product.model}</h3>
                  <p className="dat">{product.usage}, {product.displacement}</p>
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
            <button type="button" className="btn-bb tinta" onClick={() => setShowAll(true)}>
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
