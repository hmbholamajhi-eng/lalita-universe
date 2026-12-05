import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
  onKeyDown?: (e: KeyboardEvent) => void;
}

/** Accessible modal: portal, focus trap, Escape to close, restores focus. */
export function Modal({ open, onClose, label, children, className, onKeyDown }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const keyRef = useRef(onKeyDown);
  keyRef.current = onKeyDown;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.classList.add('is-locked');
    const node = ref.current;
    window.setTimeout(() => node?.querySelector<HTMLElement>('[data-autofocus], button')?.focus(), 30);
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      keyRef.current?.(e);
      if (e.key === 'Tab' && node) {
        const f = Array.from(node.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener('keydown', handler);
    return () => {
      document.body.classList.remove('is-locked');
      document.removeEventListener('keydown', handler);
      previous?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`modal ${className ?? ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          ref={ref}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <button type="button" className="modal__close icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
