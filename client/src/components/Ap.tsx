import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Aparición suave, una sola vez. Lo que quedó arriba de la pantalla siempre se ve. */
export function Ap({ children, d = 0, className, x = 0 }: { children: ReactNode; d?: number; className?: string; x?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: x ? 0 : 26, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "9999px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay: d, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
