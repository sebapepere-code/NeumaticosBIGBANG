import { Navbar } from "@/components/Navbar";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="bb">
      <Navbar />
      <main className="no">
        <div>
          <b className="disp">404</b>
          <h1>Página no encontrada</h1>
          <Link href="/" className="btn-bb">Volver al inicio</Link>
        </div>
      </main>
    </div>
  );
}
