import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { assetUrl, isAvailable } from '../../utils/links';
import { useI18n } from '../../i18n';

/** Accessible image preview dialog. Closes with Esc, the close button, or a backdrop click. */
export default function Lightbox({ item, onClose }) {
  const { t } = useI18n();
  const closeRef = useRef(null);
  const open = Boolean(item);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/85 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.figure
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-2xl"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={assetUrl(item.image)} alt={item.title} className="max-h-[75vh] w-full object-contain bg-black" />
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
              <div>
                <p className="font-semibold text-white">{item.title}</p>
                {item.subtitle && <p className="text-sm text-slate-400">{item.subtitle}</p>}
              </div>
              {isAvailable(item.url) && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200"
                >
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  {t('certificates.view')}
                </a>
              )}
            </figcaption>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t('common.close')}
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
