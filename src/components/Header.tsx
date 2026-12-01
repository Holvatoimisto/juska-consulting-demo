import { useEffect, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HeaderServicesDropdown } from '@/components/HeaderServicesDropdown';

const links = [
  { label: 'Etusivu', id: 'etusivu' },
  { label: 'Palvelut', id: 'palvelut' },
  { label: 'Minusta', id: 'osaaminen' },
  { label: 'Yhteystiedot', id: 'yhteystiedot' },
];

const desktopLinkClass = 'font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white/90 hover:text-white transition-colors duration-300 whitespace-nowrap';

export function Header({ onContact = () => {} }: { onContact?: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSectionNav = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileOpen(false);
    if (pathname !== '/') {
      navigate({ pathname: '/', hash: `#${id}` });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-shadow duration-300 bg-[#242C38]/95 ${scrolled ? 'shadow-[0_1px_12px_rgba(0,0,0,0.18)]' : ''}`}>
      <div className="relative max-w-[1500px] mx-auto px-5 md:px-10 min-[1200px]:pl-28 min-[1200px]:pr-12 h-[68px] md:h-[78px] flex items-center justify-between">
        <a href="#etusivu" onClick={handleSectionNav('etusivu')} className="shrink-0 relative z-10" aria-label="Juska Consulting, etusivu">
          <img src="/assets/juska-consulting-logo-alt.png" alt="Juska Consulting" className="h-[45px] md:h-[54px] w-auto" />
        </a>
        <div className="hidden xl:flex items-center justify-end gap-3 min-[1536px]:gap-5 ml-auto">
          <a href="#etusivu" onClick={handleSectionNav('etusivu')} className={desktopLinkClass}>Etusivu</a>
          <HeaderServicesDropdown onAllServices={handleSectionNav('palvelut')} />
          <a href="#osaaminen" onClick={handleSectionNav('osaaminen')} className={desktopLinkClass}>Minusta</a>
          <button type="button" disabled title="Referenssisivu ei ole käytössä esittelyvaiheessa" className="bg-transparent border-none p-0 font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white/90 whitespace-nowrap cursor-not-allowed">Referenssit</button>
          <a href="#yhteystiedot" onClick={handleSectionNav('yhteystiedot')} className={desktopLinkClass}>Yhteystiedot</a>
        </div>
        <button type="button" onClick={onContact} className="hidden xl:inline-flex min-h-[44px] items-center justify-center px-6 py-2.5 rounded-md font-inter text-[14px] font-semibold tracking-[0.06em] leading-none whitespace-nowrap transition-all duration-300 cursor-pointer border bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 ml-4 min-[1536px]:ml-5">
          Ota yhteyttä
        </button>
        <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="xl:hidden text-white bg-transparent border-none cursor-pointer" aria-label={mobileOpen ? 'Sulje valikko' : 'Avaa valikko'} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {mobileOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="xl:hidden absolute top-full left-0 right-0 bg-[#242C38] border-t border-white/[0.08] px-5 py-5 shadow-[0_16px_32px_rgba(0,0,0,0.18)]">
          {links.slice(0, 3).map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={handleSectionNav(link.id)} className="block font-inter text-[14px] font-semibold uppercase tracking-wider text-white/90 py-3 border-b border-white/[0.06]">{link.label}</a>
          ))}
          <button type="button" disabled className="block w-full text-left bg-transparent border-none font-inter text-[14px] font-semibold uppercase tracking-wider text-white/90 py-3 border-b border-white/[0.06] cursor-not-allowed">Referenssit</button>
          <a href="#yhteystiedot" onClick={handleSectionNav('yhteystiedot')} className="block font-inter text-[14px] font-semibold uppercase tracking-wider text-white/90 py-3 border-b border-white/[0.06]">Yhteystiedot</a>
          <button type="button" onClick={() => { setMobileOpen(false); onContact(); }} className="mt-4 inline-flex min-h-[44px] items-center justify-center w-full px-5 py-2 rounded-md font-inter text-[14px] font-semibold tracking-wide bg-white text-[#27303E] hover:bg-[#E2E8F0] transition-colors duration-300 cursor-pointer border-none">
            Ota yhteyttä
          </button>
        </motion.div>
      )}
    </nav>
  );
}
