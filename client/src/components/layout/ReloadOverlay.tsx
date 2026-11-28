import { AnimatePresence, motion } from 'framer-motion';
import { useAppSelector } from '@/store/hooks';

export function ReloadOverlay() {
  const { reloading, reloadLabel } = useAppSelector((s) => s.ui);

  return (
    <AnimatePresence>
      {reloading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-black/95 text-brand-white backdrop-blur-md"
        >
          <div className="relative flex size-20 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-white/10 border-t-brand-lime border-r-brand-lime"
            />
            <div className="flex size-12 items-center justify-center rounded-2xl bg-brand-lime text-2xl font-black text-brand-black shadow-lg">
              £
            </div>
          </div>
          <p className="mt-5 text-sm font-bold tracking-tight">{reloadLabel}</p>
          <div className="mt-2 h-1 w-44 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ repeat: Infinity, duration: 0.85, ease: 'easeInOut' }}
              className="h-full w-1/2 rounded-full bg-brand-lime"
            />
          </div>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
            Encrypted UK Faster Payments Rail
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
