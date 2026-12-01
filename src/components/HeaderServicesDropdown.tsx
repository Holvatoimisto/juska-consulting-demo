import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const services = [
  'Toimiva visio',
  'Strategia ja liiketoiminta',
  'Ketterä johtoryhmä',
  'Toimiva ja tuloksekas yhteistyö',
  'Palvelumuotoilu',
];

export function HeaderServicesDropdown({ onAllServices }: { onAllServices: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  const focusItem = (index: number) => {
    const items = rootRef.current?.querySelectorAll<HTMLElement>('[data-service-item]');
    if (!items?.length) return;
    items[(index + items.length) % items.length].focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (!open) setOpen(true);
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[data-service-item]') ?? []);
    const current = items.indexOf(document.activeElement as HTMLElement);
    window.setTimeout(() => {
      if (event.key === 'Home') focusItem(0);
      else if (event.key === 'End') focusItem(items.length - 1);
      else if (event.key === 'ArrowDown') focusItem(current < 0 ? 0 : current + 1);
      else focusItem(current < 0 ? items.length - 1 : current - 1);
    }, 0);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 bg-transparent border-none p-0 font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white/90 hover:text-white transition-colors duration-300 whitespace-nowrap cursor-pointer"
      >
        Palvelut
        <ChevronDown size={13} strokeWidth={1.5} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <motion.div
          id="services-menu"
          role="menu"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute top-full left-0 pt-3 w-[320px] z-50"
        >
          <div className="rounded-lg border border-[#DDE1E6] bg-white p-2 shadow-[0_12px_36px_rgba(39,48,62,0.14)]">
            {services.map((service) => service === 'Strategia ja liiketoiminta' ? (
              <a
                key={service}
                href="#/palvelut/strategiakonsultointi"
                role="menuitem"
                tabIndex={-1}
                data-service-item
                onClick={() => setOpen(false)}
                className="block rounded-md px-4 py-2.5 font-inter text-[13px] text-[#27303E] bg-[#F0F2F5]/70 hover:bg-[#F0F2F5] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#344966]/25"
              >
                {service}
              </a>
            ) : (
              <span key={service} role="menuitem" aria-disabled="true" tabIndex={-1} data-service-item className="block px-4 py-2.5 font-inter text-[13px] text-[#5A6A7A] outline-none focus-visible:bg-[#F0F2F5]/60">
                {service}
              </span>
            ))}
            <div className="my-2 border-t border-[#DDE1E6]" />
            <span role="menuitem" aria-disabled="true" tabIndex={-1} data-service-item className="block px-4 py-2.5 font-inter text-[13px] text-[#5A6A7A] outline-none focus-visible:bg-[#F0F2F5]/60">Interim-muutosjohtaminen</span>
            <div className="my-2 border-t border-[#DDE1E6]" />
            <a
              href="#palvelut"
              role="menuitem"
              tabIndex={-1}
              data-service-item
              onClick={(event) => {
                setOpen(false);
                onAllServices(event);
              }}
              className="block rounded-md px-4 py-2.5 font-inter text-[12px] font-semibold text-[#344966] hover:bg-[#F0F2F5] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#344966]/25"
            >
              Kaikki palvelut
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
