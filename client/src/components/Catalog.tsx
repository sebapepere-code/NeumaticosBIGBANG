import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Filter, Check } from "lucide-react";

// Mock Data Generation
const BRANDS = ["Mitas", "Dunlop", "Pirelli", "Michelin", "Metzeler"];
const USAGES = ["Ruta", "Ciudad", "Mixto", "Pista"];
const SIZES = ["120/70-17", "160/60-17", "180/55-17", "190/50-17", "110/70-17", "140/70-17"];
const DISPLACEMENTS = ["300cc", "400cc", "600cc", "1000cc"];

// Generate 32 products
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

  const filteredProducts = PRODUCTS.filter(p => {
    if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
    if (selectedUsage !== "all" && p.usage !== selectedUsage) return false;
    if (selectedSize !== "all" && p.size !== selectedSize) return false;
    return true;
  });

  return (
    <section className="py-24 bg-gray-50" id="catalogo">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase">Catálogo Completo</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
            Elegí el neumático ideal según <br/>tu moto y estilo de conducción
          </h3>
          <p className="text-gray-500">
            Utilizá nuestro filtro avanzado para encontrar la cubierta perfecta para tu máquina.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-12 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-20 z-30">
          <div className="flex items-center gap-2 text-gray-900 font-bold">
            <Filter className="w-5 h-5 text-primary" />
            <span>Filtrar por:</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full md:w-auto">
            <Select onValueChange={setSelectedBrand} defaultValue="all">
              <SelectTrigger className="w-full md:w-[180px] border-gray-200">
                <SelectValue placeholder="Marca" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las Marcas</SelectItem>
                {BRANDS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select onValueChange={setSelectedSize} defaultValue="all">
              <SelectTrigger className="w-full md:w-[180px] border-gray-200">
                <SelectValue placeholder="Medida" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las Medidas</SelectItem>
                {SIZES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>

             <Select onValueChange={setSelectedUsage} defaultValue="all">
              <SelectTrigger className="w-full md:w-[180px] border-gray-200">
                <SelectValue placeholder="Uso" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todo tipo de uso</SelectItem>
                {USAGES.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="border-gray-200 text-gray-600 hover:text-primary hover:border-primary transition-colors" onClick={() => {
              setSelectedBrand("all");
              setSelectedSize("all");
              setSelectedUsage("all");
            }}>
              Limpiar
            </Button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden bg-white">
                <CardContent className="p-0 relative">
                   {/* Image Container */}
                   <div className="bg-gray-100/50 p-8 h-64 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-100 transition-colors">
                      <img 
                        src={product.image} 
                        alt={product.model} 
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Floating Tag */}
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="bg-white/80 backdrop-blur text-xs font-semibold text-gray-800 border-none shadow-sm">
                          {product.brand}
                        </Badge>
                      </div>
                      
                       {/* Performance Tag */}
                       <div className="absolute bottom-4 right-4">
                         {product.tags.map(tag => (
                           <Badge key={tag} className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
                             {tag}
                           </Badge>
                         ))}
                       </div>
                   </div>
                   
                   {/* Info Container */}
                   <div className="p-6 space-y-3">
                     <div>
                       <h3 className="font-display font-bold text-lg text-gray-900 leading-tight group-hover:text-primary transition-colors">
                         {product.model}
                       </h3>
                       <p className="text-sm text-gray-500 font-medium mt-1">
                         {product.size}
                       </p>
                     </div>
                     
                     <div className="flex items-center gap-4 text-xs text-gray-400 font-medium">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                          {product.usage}
                        </span>
                        <span className="flex items-center gap-1">
                           <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                           {product.displacement}
                        </span>
                     </div>
                   </div>
                </CardContent>
                
                <CardFooter className="p-6 pt-0">
                  <Button className="w-full bg-gray-900 hover:bg-primary text-white font-bold tracking-wide transition-all duration-300">
                    CONSULTAR
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-24 text-gray-400">
            <p className="text-xl">No se encontraron productos con esos filtros.</p>
            <Button variant="link" className="text-primary mt-4" onClick={() => {
              setSelectedBrand("all");
              setSelectedSize("all");
              setSelectedUsage("all");
            }}>
              Limpiar filtros
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
