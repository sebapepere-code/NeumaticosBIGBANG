import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Ap } from "@/components/Ap";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCartStore } from "@/store/cartStore";
import { useEffect } from "react";

// Ambiente de cada página: dónde se apoya el producto y qué sigue debajo
const AMBIENTE: Record<string, { foto: string; alto: number; base: number; chica: number; lista: string }> = {
  baterias: { foto: "/img/noche-bateria.webp", alto: 400, base: 96, chica: 168, lista: "taller" },
  lubricantes: { foto: "/img/aceite.webp", alto: 470, base: 46, chica: 210, lista: "osc" },
  llantas: { foto: "/img/llanta.webp", alto: 450, base: 52, chica: 204, lista: "osc" },
};

const CATEGORY_DATA = {
  baterias: {
    title: "Baterías",
    description: "Energía confiable para cada arranque. Baterías de alta durabilidad para todo tipo de motos.",
    image: "/img/bateria.webp",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 100, // Different ID range
      name: `Batería Pro-Line ${i + 1}00`,
      brand: "Bosch",
      desc: "Libre mantenimiento",
      price: 85 + i * 5,
      image: "/img/bateria.webp"
    }))
  },
  lubricantes: {
    title: "Lubricantes",
    description: "Protección máxima para tu motor. Sintéticos y minerales de las mejores marcas del mercado.",
    image: "/img/aceite.webp",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 200, // Different ID range
      name: `Aceite Ultra Synth ${i + 1}0W40`,
      brand: "Motul",
      desc: "Protección térmica",
      price: 25 + i * 2,
      image: "/img/aceite.webp"
    }))
  },
  llantas: {
    title: "Llantas",
    description: "Estilo y ligereza. Llantas de aleación diseñadas para mejorar el rendimiento y la estética.",
    image: "/img/llanta.webp",
    products: Array.from({ length: 8 }).map((_, i) => ({
      id: i + 300, // Different ID range
      name: `Llanta Sport Light R${i + 17}`,
      brand: "Enkei",
      desc: "Aleación ligera",
      price: 180 + i * 15,
      image: "/img/llanta.webp"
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

  const amb = AMBIENTE[params.slug];

  return (
    <div className={`bb ${params.slug}`}>
      <Navbar />

      <section className={`cab ${params.slug}`}>
        <div className="wrap">
          <div className="cab-t">
            <Ap>
              <h1>{category.title}</h1>
              <p>{category.description}</p>
            </Ap>
          </div>
          <div className="cab-i" style={{ "--a": `${amb.alto}px`, "--b": `${amb.base}px` } as React.CSSProperties}>
            {params.slug === "baterias" && <img className="r" src={amb.foto} alt="" />}
            <img src={amb.foto} alt={category.title} />
          </div>
        </div>
      </section>

      <section className={`lista ${amb.lista}`}>
        <div className="wrap grilla">
          {category.products.map((product, i) => (
            <Ap key={product.id} d={(i % 4) * 0.06}>
              <article className="tar">
                <div className="tar-e" style={{ "--t": `${amb.chica}px` } as React.CSSProperties}>
                  <span><img src={params.slug === "baterias" ? amb.foto : product.image} alt={product.name} loading="lazy" /></span>
                </div>
                <div className="tar-t">
                  <h3>{product.name}</h3>
                  <p>{product.brand}<br />{product.desc}</p>
                  <span className="pre">${product.price}</span>
                  <button type="button" className="btn-bb tinta" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart /> Comprar
                  </button>
                </div>
              </article>
            </Ap>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
