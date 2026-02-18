import { Navbar } from "@/components/Navbar";
import { Link } from "wouter";

export default function TermsAndPrivacy() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 overflow-x-hidden relative">
      <Navbar />
      
      <div className="container mx-auto px-4 py-32 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Términos y Privacidad</h1>
        
        <div className="space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">1. Términos y Condiciones de Uso</h2>
            <p>
              Bienvenido a Big Bang Neumáticos. Al utilizar nuestro sitio web, aceptás cumplir con los siguientes términos y condiciones. 
              Nos reservamos el derecho de modificar estos términos en cualquier momento.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>El uso de este sitio web es solo para fines informativos y de compra de productos.</li>
              <li>Nos esforzamos por mantener la información de precios y stock actualizada, pero pueden ocurrir errores involuntarios.</li>
              <li>Las imágenes son ilustrativas y pueden diferir ligeramente del producto real.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">2. Política de Privacidad</h2>
            <p>
              En Big Bang Neumáticos valoramos tu privacidad. Esta política explica cómo recopilamos y usamos tu información personal.
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2">
              <li>Recopilamos información básica como nombre y contacto solo para procesar tus pedidos o consultas.</li>
              <li>No compartimos tu información con terceros, excepto cuando es necesario para completar el envío (empresas de logística).</li>
              <li>Utilizamos cookies para mejorar tu experiencia de navegación en nuestro sitio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">3. Contacto</h2>
            <p>
              Si tenés alguna duda sobre estos términos o nuestra política de privacidad, no dudes en contactarnos a través de nuestro 
              <a href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline ml-1">
                WhatsApp oficial
              </a>.
            </p>
          </section>
        </div>

        <div className="mt-12">
           <Link href="/">
             <button className="text-primary font-bold hover:underline">← Volver al inicio</button>
           </Link>
        </div>
      </div>
    </div>
  );
}
