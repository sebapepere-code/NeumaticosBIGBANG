import { Navbar } from "@/components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-40 pb-20">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-5xl font-display font-black italic text-gray-900 mb-8 uppercase tracking-tight">
            Sobre <span className="text-primary">Nosotros</span>
          </h1>
          <div className="aspect-video bg-gray-100 rounded-3xl mb-12 flex items-center justify-center border border-dashed border-gray-300">
            <p className="text-gray-400 italic">Espacio para imagen del local o equipo</p>
          </div>
          <p className="text-gray-500 text-xl font-light leading-relaxed">
            Estamos preparando esta sección para contarte más sobre nuestra pasión por las motos y nuestro compromiso con la calidad.
          </p>
        </div>
      </section>
    </div>
  );
}
