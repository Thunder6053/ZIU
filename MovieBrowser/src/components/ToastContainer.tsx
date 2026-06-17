import { AnimatePresence, motion } from 'framer-motion';

export interface Toast {
  id: number;
  message: string;
}

interface Props {
  toasts: Toast[];
}

const toastVariants = {
  initial: { opacity: 0, x: 48, scale: 0.9 },
  animate: { opacity: 1, x: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } },
  exit: { opacity: 0, x: 48, scale: 0.85, transition: { duration: 0.18 } },
};

export function ToastContainer({ toasts }: Props) {
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 999 }}>
      <AnimatePresence initial={false}>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            layout
            variants={toastVariants}
            initial='initial'
            animate='animate'
            exit='exit'
            style={{ marginBottom: 8, padding: '12px 20px', background: '#333', color: '#fff', borderRadius: '8px' }}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}