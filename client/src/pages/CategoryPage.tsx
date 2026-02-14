import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cartStore";
import { useEffect } from "react";

const CATEGORY_DATA = {
  baterias: {
    title: "Baterías",
    description: "Energía confiable para cada arranque. Baterías de alta durabilidad para todo tipo de motos.",
    image: "/assets/cat-battery.png",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 100, // Different ID range
      name: `Batería Pro-Line ${i + 1}00`,
      brand: "Bosch",
      desc: "Libre mantenimiento",
      price: 85 + i * 5,
      image: "/assets/cat-battery.png"
    }))
  },
  lubricantes: {
    title: "Lubricantes",
    description: "Protección máxima para tu motor. Sintéticos y minerales de las mejores marcas del mercado.",
    image: "/assets/cat-oil.png",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 200, // Different ID range
      name: `Aceite Ultra Synth ${i + 1}0W40`,
      brand: "Motul",
      desc: "Protección térmica",
      price: 25 + i * 2,
      image: "/assets/cat-oil.png"
    }))
  },
  llantas: {
    title: "Llantas",
    description: "Estilo y ligereza. Llantas de aleación diseñadas para mejorar el rendimiento y la estética.",
    image: "/assets/cat-rim.png",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 300, // Different ID range
      name: `Llanta Sport Light R${i + 17}`,
      brand: "Enkei",
      desc: "Aleación ligera",
      price: 180 + i * 15,
      image: "/assets/cat-rim.png"
    }))
  }
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = CATEGORY_DATA[params.slug as keyof typeof CATEGORY_DATA];
  const { toast } = useToast();
  const { addItem } = useCartStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.slug]);

  if (!category) return <div>Categoría no encontrada</div>;

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
    });
    toast({
      title: "Agregado al carrito",
      description: `${product.name} se agregó correctamente.`,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Category Hero */}
      <section className="pt-32 pb-20 bg-gray-50 overflow-hidden relative">
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-red-50/40 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/3" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h1 className="text-3xl md:text-5xl font-display font-black italic text-gray-900 uppercase">
              {category.title}
            </h1>
            <p className="text-gray-500 text-sm md:text-lg max-w-md font-light leading-relaxed">
              {category.description}
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <img src={category.image} alt={category.title} className="w-full max-w-md drop-shadow-2xl object-contain h-64" />
          </motion.div>
        </div>
      </section>

      {/* Category Catalog */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {category.products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col justify-between">
                  <CardContent className="p-0">
                    <div className="bg-gray-100/50 p-8 h-64 flex items-center justify-center">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-6">
                      <Badge variant="secondary" className="mb-2">{product.brand}</Badge>
                      <h3 className="text-lg font-display font-bold text-gray-900 group-hover:text-primary transition-colors">{product.name}</h3>
                      <p className="text-gray-500 text-sm mt-1">{product.desc}</p>
                      <div className="text-xl font-bold text-gray-900 pt-2">
                        ${product.price}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button 
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-gray-900 hover:bg-primary transition-colors font-bold uppercase tracking-wider h-10 text-sm"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      COMPRAR
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
