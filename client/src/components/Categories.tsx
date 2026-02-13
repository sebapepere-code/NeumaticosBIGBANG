import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";

const CATEGORIES = [
  {
    id: 1,
    name: "Neumáticos",
    slug: "neumaticos",
    image: "/assets/product-tire.png",
    description: "Competición y calle",
    colSpan: "md:col-span-2",
    bg: "bg-gray-900"
  },
  {
    id: 2,
    name: "Baterías",
    slug: "baterias",
    image: "/assets/cat-battery.png",
    description: "Alta durabilidad",
    colSpan: "md:col-span-1",
    bg: "bg-gray-100"
  },
  {
    id: 3,
    name: "Lubricantes",
    slug: "lubricantes",
    image: "/assets/cat-oil.png",
    description: "Sintéticos y Semi",
    colSpan: "md:col-span-1",
    bg: "bg-gray-100"
  },
  {
    id: 4,
    name: "Llantas",
    slug: "llantas",
    image: "/assets/cat-rim.png",
    description: "Aleación ligera",
    colSpan: "md:col-span-2",
    bg: "bg-white border border-gray-200"
  }
];

export function Categories() {
  const scrollToCatalog = () => {
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white" id="categorias">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex justify-between items-end">
           <div className="space-y-2">
             <h2 className="text-sm font-bold text-primary tracking-widest uppercase">Todo para tu moto</h2>
             <h3 className="text-3xl font-display font-bold text-gray-900">Categorías Populares</h3>
           </div>
           <a href="#" className="hidden md:flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-primary transition-colors">
             VER TODO <ArrowUpRight className="w-4 h-4" />
           </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px]">
          {CATEGORIES.map((cat, index) => {
            const isTires = cat.slug === 'neumaticos';

            const CardContent = (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative group overflow-hidden rounded-2xl p-8 flex flex-col justify-between cursor-pointer ${cat.bg} ${cat.colSpan} h-full`}
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />

                <div className="relative z-10">
                  <h3 className={`text-2xl font-display font-bold ${cat.bg === 'bg-gray-900' ? 'text-white' : 'text-gray-900'} mb-1`}>
                    {cat.name}
                  </h3>
                  <p className={`text-sm font-medium ${cat.bg === 'bg-gray-900' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {cat.description}
                  </p>
                </div>

                <div className="absolute right-0 bottom-0 w-48 h-48 md:w-56 md:h-56 translate-x-1/4 translate-y-1/4 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-x-0 group-hover:-translate-y-0">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-contain drop-shadow-xl"
                  />
                </div>

                <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${cat.bg === 'bg-gray-900' ? 'bg-white/10 text-white group-hover:bg-white group-hover:text-black' : 'bg-black/5 text-black group-hover:bg-primary group-hover:text-white'}`}>
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </motion.div>
            );

            if (isTires) {
              return (
                <div key={cat.id} onClick={scrollToCatalog} className="block w-full h-full">
                  {CardContent}
                </div>
              );
            }

            return (
              <Link key={cat.id} href={`/${cat.slug}`} className="block w-full h-full">
                {CardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
