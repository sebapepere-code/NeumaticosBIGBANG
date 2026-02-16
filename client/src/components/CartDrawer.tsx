import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Plus, Minus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem } = useCartStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isClient) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:w-[400px] flex flex-col p-0 border-l border-gray-100 shadow-2xl bg-white/95 backdrop-blur-xl">
        <SheetHeader className="p-6 border-b border-gray-100">
          <SheetTitle className="text-xl font-display font-bold flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            Mi Carrito <span className="text-gray-400 text-sm font-normal">({items.length} items)</span>
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50">
              <ShoppingCart className="w-16 h-16 text-gray-300" />
              <p className="text-gray-500 font-medium">Tu carrito está vacío</p>
              <Button variant="outline" onClick={closeCart}>
                Ver productos
              </Button>
            </div>
          ) : (
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden"
                >
                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center p-2 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-gray-900 truncate pr-4">{item.name}</h4>
                    <p className="text-xs text-gray-500 mb-2">{item.brand}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary">${item.price * item.quantity}</span>
                      <div className="flex items-center gap-2 bg-gray-50 rounded-full p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 text-gray-600 shadow-sm transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 text-gray-600 shadow-sm transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors ml-auto shrink-0"
                    aria-label="Eliminar producto"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total</span>
              <span className="text-2xl">${total}</span>
            </div>
            <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-6 text-lg shadow-lg hover:shadow-primary/20 transition-all">
              FINALIZAR COMPRA
            </Button>
            <p className="text-center text-xs text-gray-400">
              Envíos gratis a todo el país en compras mayores a $200
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
