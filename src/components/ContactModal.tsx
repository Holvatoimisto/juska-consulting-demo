import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#27303E]/70 backdrop-blur-sm px-5 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="relative w-full max-w-[520px] max-h-[90dvh] overflow-y-auto rounded-[16px] bg-[#F6F4F1] p-7 md:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.3)]"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Sulje lomake" className="absolute right-5 top-5 w-9 h-9 flex items-center justify-center rounded-full text-[#344963] hover:bg-[#344963]/10 transition-colors cursor-pointer border-none bg-transparent">
              <X size={20} strokeWidth={1.5} />
            </button>
            <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-4">Aloitetaan keskustelu</p>
            <h2 id="contact-title" className="font-cormorant text-[32px] md:text-[38px] text-[#27303E] leading-[1.15] mb-4">Ota yhteyttä</h2>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-2 mb-7 font-inter text-[13px] text-[#344963]">
              <a href="tel:+358405632880" className="hover:text-[#27303E] underline underline-offset-4 decoration-[#344963]/25">+358 40 563 2880</a>
              <a href="mailto:jaana@juskaconsulting.fi" className="hover:text-[#27303E] underline underline-offset-4 decoration-[#344963]/25 break-all">jaana@juskaconsulting.fi</a>
            </div>
            <h3 className="font-cormorant text-[24px] text-[#27303E] leading-[1.2] mb-3">Jätä soittopyyntö</h3>
            <p className="font-inter text-[13px] text-[#5A6A7A] leading-[1.7] mb-6">Tämä on esittelylomake. Tietoja ei lähetetä eikä tallenneta.</p>
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-5">
                {[
                  { id: 'name', label: 'Nimi', type: 'text' },
                  { id: 'company', label: 'Yritys', type: 'text' },
                  { id: 'email', label: 'Sähköposti', type: 'email' },
                  { id: 'phone', label: 'Puhelin', type: 'tel' },
                ].map((field) => (
                  <label key={field.id} htmlFor={field.id} className="font-inter text-[12px] font-medium text-[#344963]">
                    {field.label}
                    <input id={field.id} name={field.id} type={field.type} autoComplete="off" className="mt-2 w-full h-[46px] rounded-lg border border-[#AAB3BF]/50 bg-white px-3.5 font-inter text-[14px] text-[#27303E] outline-none focus:border-[#344963] focus:ring-2 focus:ring-[#344963]/10 transition-all" />
                  </label>
                ))}
              </div>
              <button type="button" disabled title="Lomake ei ole yhdistetty esittelyvaiheessa" className="mt-7 inline-flex w-full min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide bg-[#AAB3BF] text-white border border-transparent cursor-not-allowed">
                Lähetä soittopyyntö
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
