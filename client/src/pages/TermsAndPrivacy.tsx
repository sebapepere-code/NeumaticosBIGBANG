import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";

export default function TermsAndPrivacy() {
  return (
    <div className="bb">
      <Navbar />
      <header className="ter-h">
        <div className="wrap" style={{ height: "100%" }}><h1>Términos y Privacidad</h1></div>
      </header>
      <main className="wrap ter">
          <section>
            <h2>1. Términos y Condiciones de Uso</h2>
            <div>
            <p>
              Bienvenido a Big Bang Neumáticos. Al utilizar nuestro sitio web, aceptás cumplir con los siguientes términos y condiciones. 
              Nos reservamos el derecho de modificar estos términos en cualquier momento.
            </p>
            <ul>
              <li>El uso de este sitio web es solo para fines informativos y de compra de productos.</li>
              <li>Nos esforzamos por mantener la información de precios y stock actualizada, pero pueden ocurrir errores involuntarios.</li>
              <li>Las imágenes son ilustrativas y pueden diferir ligeramente del producto real.</li>
            </ul>
            </div>
          </section>

          <section>
            <h2>2. Política de Privacidad</h2>
            <div>
            <p>
              En Big Bang Neumáticos valoramos tu privacidad. Esta política explica cómo recopilamos y usamos tu información personal.
            </p>
            <ul>
              <li>Recopilamos información básica como nombre y contacto solo para procesar tus pedidos o consultas.</li>
              <li>No compartimos tu información con terceros, excepto cuando es necesario para completar el envío (empresas de logística).</li>
              <li>Utilizamos cookies para mejorar tu experiencia de navegación en nuestro sitio.</li>
            </ul>
            </div>
          </section>

          <section>
            <h2>3. Contacto</h2>
            <div>
            <p>
              Si tenés alguna duda sobre estos términos o nuestra política de privacidad, no dudes en contactarnos a través de nuestro{" "}
              <a href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer">
                WhatsApp oficial
              </a>.
            </p>
            </div>
          </section>
        <Link href="/" className="vol" onClick={() => window.scrollTo(0, 0)}>← Volver al inicio</Link>
      </main>
      <Footer />
    </div>
  );
}
