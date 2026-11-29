import { AnimatePresence, motion } from "framer-motion";
import { useCursorRipple } from "@/hooks/useCursorRipple";

export function CursorRippleOverlay() {
  const { enabled, ripples } = useCursorRipple();
  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{ opacity: 0.75, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{ left: r.x - 16, top: r.y - 16 }}
            className="absolute size-8 rounded-full border-2 border-brand-lime bg-brand-lime/20"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
