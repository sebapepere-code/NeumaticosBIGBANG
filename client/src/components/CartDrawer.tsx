import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Plus, Minus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem } = useCartStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isClient) return null;

  // Los recortes livianos reemplazan a los PNG guardados en carritos anteriores
  const foto = (src: string) =>
    ({ "/assets/product-tire.png": "/img/c/ruta.webp", "/assets/cat-battery.png": "/img/bateria.webp", "/assets/cat-oil.png": "/img/c/aceite-1.webp", "/assets/cat-rim.png": "/img/c/llanta-1.webp" })[src] ?? src;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="cajon flex flex-col" aria-describedby={undefined}>
        <SheetHeader className="cajon-h">
          <SheetTitle>
            <ShoppingCart className="w-6 h-6" /> Mi Carrito <small>({items.length} items)</small>
          </SheetTitle>
        </SheetHeader>

        <div className="cajon-l">
          {items.length === 0 ? (
            <div className="vacio">
              <img src="/img/c/ruta.webp" alt="" />
              <p>Tu carrito está vacío</p>
              <button type="button" className="btn-bb tinta" onClick={closeCart}>Ver productos</button>
            </div>
          ) : (
            <AnimatePresence>
              {items.map((item) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -10 }} className="ren">
                  <div className="ren-i"><img src={foto(item.image)} alt={item.name} /></div>
                  <div>
                    <h4>{item.name}</h4>
                    <p>{item.brand}</p>
                    <div className="f">
                      <div className="cant">
                        <button type="button" aria-label="Quitar uno" onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1}><Minus /></button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label="Sumar uno" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus /></button>
                      </div>
                      <span>${item.price * item.quantity}</span>
                    </div>
                  </div>
                  <button type="button" className="x" onClick={() => removeItem(item.id)} aria-label="Eliminar producto"><X className="w-5 h-5" /></button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {items.length > 0 && (
          <div className="cajon-f">
            <div className="t"><span>Total</span><b>${total}</b></div>
            <div style={{ padding: "0 6px" }}><Link href="/finalizar-compra" onClick={closeCart} className="btn-bb ancho">Finalizar compra</Link></div>
            <p>Envíos gratis a todo el país en compras mayores a $200</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
