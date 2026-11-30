import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';

const links = [
  { label: 'Etusivu', id: 'etusivu' },
  { label: 'Palvelut', id: 'palvelut' },
  { label: 'Osaaminen ja kokemus', id: 'osaaminen' },
  { label: 'Interim management', id: 'interim' },
];

export function Footer({ onContact = () => {} }: { onContact?: () => void }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const handleSectionNav = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (pathname !== '/') {
      navigate({ pathname: '/', hash: `#${id}` });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="yhteystiedot" className="bg-[#27303E] pt-14 md:pt-16 pb-10 md:pb-12 px-6 md:px-12 scroll-mt-[60px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 mb-12">
          <div>
            <img src="/assets/juska-consulting-logo-alt.png" alt="Juska Consulting" className="w-[150px] h-auto mb-5" />
            <p className="font-inter text-[14px] text-[#AAB3BF] leading-[1.75] max-w-[300px]">Johdon strateginen kumppani visiotyöhön, strategiseen johtamiseen ja muutoksen johtamiseen.</p>
          </div>
          <div>
            <h2 className="font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">Navigaatio</h2>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.id}><a href={`#${link.id}`} onClick={handleSectionNav(link.id)} className="font-inter text-[14px] text-[#AAB3BF] hover:text-white transition-colors no-underline">{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">Yhteystiedot</h2>
            <p className="font-inter text-[15px] font-medium text-white mb-4">Jaana Juska</p>
            <a href="tel:+358405632880" className="font-inter text-[14px] text-[#AAB3BF] hover:text-white transition-colors flex items-center gap-2.5 no-underline mb-3"><Phone size={15} strokeWidth={1.5} /> +358 40 563 2880</a>
            <a href="mailto:jaana@juskaconsulting.fi" className="font-inter text-[14px] text-[#AAB3BF] hover:text-white transition-colors flex items-center gap-2.5 no-underline mb-5"><Mail size={15} strokeWidth={1.5} /> jaana@juskaconsulting.fi</a>
            <button type="button" onClick={onContact} className="bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-white underline underline-offset-4 decoration-white/25 hover:decoration-white/70 cursor-pointer">Jätä soittopyyntö</button>
          </div>
        </div>
        <div className="border-t border-white/[0.08] pt-6">
          <p className="font-inter text-[12px] text-[#AAB3BF]/70">© {new Date().getFullYear()} Juska Consulting. Kaikki oikeudet pidätetään.</p>
        </div>
      </div>
    </footer>
  );
}
