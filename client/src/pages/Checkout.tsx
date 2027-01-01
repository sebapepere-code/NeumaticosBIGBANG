import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Truck, Store, Landmark, Banknote, Wallet, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCartStore } from "@/store/cartStore";

const DEPTOS = ["Artigas", "Canelones", "Cerro Largo", "Colonia", "Durazno", "Flores", "Florida", "Lavalleja", "Maldonado", "Montevideo", "Paysandú", "Río Negro", "Rivera", "Rocha", "Salto", "San José", "Soriano", "Tacuarembó", "Treinta y Tres"];
const PAGOS = [
  { id: "transferencia", t: "Transferencia bancaria", d: "Te pasamos los datos al confirmar", i: <Landmark /> },
  { id: "giro", t: "Giro por red de cobranza", d: "Abitab o Redpagos", i: <Wallet /> },
  { id: "entrega", t: "Efectivo al recibir", d: "Lo coordinamos antes del envío", i: <Banknote /> },
];

function Campo({ id, label, error, ...p }: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`campo${error ? " mal" : ""}`} htmlFor={id}>
      <span>{label}</span>
      <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...p} />
      {error && <small id={`${id}-e`}>{error}</small>}
    </label>
  );
}

/** Formulario de compra. No pide datos de tarjeta, no envía ni guarda nada:
 *  la tienda no toma pedidos por la web y eso se avisa al terminar. */
export default function Checkout() {
  const { items } = useCartStore();
  const [envio, setEnvio] = useState<"domicilio" | "retiro">("domicilio");
  const [pago, setPago] = useState("transferencia");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [listo, setListo] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const total = items.reduce((a, i) => a + i.price * i.quantity, 0);

  useEffect(() => { window.scrollTo(0, 0); }, [listo]);

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget), v = (k: string) => String(d.get(k) ?? "").trim(), m: Record<string, string> = {};
    if (v("nombre").length < 3) m.nombre = "Escribí tu nombre y apellido";
    if (v("telefono").replace(/\D/g, "").length < 8) m.telefono = "Revisá el número";
    if (!/^\S+@\S+\.\S+$/.test(v("correo"))) m.correo = "Revisá el correo";
    if (!v("moto")) m.moto = "Contanos para qué moto es";
    if (envio === "domicilio") {
      if (!v("depto")) m.depto = "Elegí un departamento";
      if (!v("ciudad")) m.ciudad = "Falta la ciudad o el barrio";
      if (v("direccion").length < 5) m.direccion = "Falta la dirección";
    }
    setErrores(m);
    const primero = Object.keys(m)[0];
    if (primero) { form.current?.querySelector<HTMLElement>(`[name=${primero}]`)?.focus(); return; }
    setListo(true);
  };

  return (
    <div className="bb">
      <Navbar />
      <main className="chk">
        <div className="wrap">
          {listo ? (
            <div className="chk-fin">
              <h1>La compra por la web está en pausa</h1>
              <p>Por ahora los pedidos se cierran por WhatsApp. No se guardó ningún dato de este formulario ni se hizo ningún cobro. Tu carrito sigue como estaba.</p>
              <div>
                <a className="btn-bb" href="https://wa.link/cr919p" target="_blank" rel="noopener noreferrer"><MessageCircle /> Comprar por WhatsApp</a>
                <Link href="/" className="btn-bb tinta">Volver a la tienda</Link>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="chk-fin">
              <h1>Tu carrito está vacío</h1>
              <p>Elegí una cubierta y volvé para completar la compra.</p>
              <div><Link href="/#catalogo" className="btn-bb">Ver neumáticos</Link></div>
            </div>
          ) : (
            <>
              <Link href="/" className="chk-v"><ArrowLeft /> Seguir comprando</Link>
              <h1>Finalizar compra</h1>
              <form ref={form} className="chk-g" onSubmit={enviar} noValidate autoComplete="on">
                <div>
                  <fieldset>
                    <legend>Tus datos</legend>
                    <div className="campos">
                      <Campo id="nombre" label="Nombre y apellido" autoComplete="name" error={errores.nombre} />
                      <Campo id="telefono" label="Teléfono" type="tel" inputMode="tel" autoComplete="tel" placeholder="09X XXX XXX" error={errores.telefono} />
                      <Campo id="correo" label="Correo electrónico" type="email" autoComplete="email" error={errores.correo} />
                      <Campo id="moto" label="Marca, modelo y año de la moto" error={errores.moto} />
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend>Entrega</legend>
                    <div className="ops dos">
                      <label className={envio === "domicilio" ? "on" : ""}><input type="radio" name="envio" checked={envio === "domicilio"} onChange={() => setEnvio("domicilio")} /><Truck /><span><b>Envío a domicilio</b>Gratis en compras mayores a $200</span></label>
                      <label className={envio === "retiro" ? "on" : ""}><input type="radio" name="envio" checked={envio === "retiro"} onChange={() => setEnvio("retiro")} /><Store /><span><b>Retiro en el local</b>Coordinamos día y hora</span></label>
                    </div>
                    {envio === "domicilio" && (
                      <div className="campos">
                        <label className={`campo${errores.depto ? " mal" : ""}`} htmlFor="depto"><span>Departamento</span>
                          <select id="depto" name="depto" defaultValue=""><option value="" disabled>Elegir</option>{DEPTOS.map((x) => <option key={x}>{x}</option>)}</select>
                          {errores.depto && <small>{errores.depto}</small>}
                        </label>
                        <Campo id="ciudad" label="Ciudad o barrio" autoComplete="address-level2" error={errores.ciudad} />
                        <Campo id="direccion" label="Calle, número y apartamento" autoComplete="street-address" error={errores.direccion} />
                      </div>
                    )}
                  </fieldset>

                  <fieldset>
                    <legend>Forma de pago</legend>
                    <div className="ops">
                      {PAGOS.map((p) => (
                        <label key={p.id} className={pago === p.id ? "on" : ""}><input type="radio" name="pago" checked={pago === p.id} onChange={() => setPago(p.id)} />{p.i}<span><b>{p.t}</b>{p.d}</span></label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                <aside className="chk-r">
                  <h2>Tu pedido</h2>
                  <ul>
                    {items.map((i) => (
                      <li key={i.id}><img src={i.image} alt="" /><span><b>{i.name}</b>{i.quantity} {i.quantity === 1 ? "unidad" : "unidades"}</span><em>${i.price * i.quantity}</em></li>
                    ))}
                  </ul>
                  <p><span>Envío</span><span>{envio === "retiro" ? "Retiro" : total > 200 ? "Gratis" : "A coordinar"}</span></p>
                  <p className="t"><span>Total</span><b>${total}</b></p>
                  <button type="submit" className="btn-bb ancho">Continuar</button>
                </aside>
              </form>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
