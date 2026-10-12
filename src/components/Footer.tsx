import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { businessInfo, footerColumns, locationPhoneContacts } from '@/data/site';

export function Footer() {
  const { tStr } = useLang();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // In-page section links: scroll explicitly instead of relying on router
  // hash handling, which is unreliable under HashRouter.
  const handleSectionNav = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer id="yhteystiedot" className="bg-[#1E3A44] pt-14 md:pt-16 pb-10 md:pb-12 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-10">
          <div>
            <h3 className="font-cormorant text-[18px] text-white mb-1">{businessInfo.name}</h3>
            <p className="font-inter text-[13px] text-[#94A3B8] mb-4">{businessInfo.tagline}</p>
            <ul className="space-y-2">
              <li className="font-inter text-[14px] text-[#94A3B8] flex items-center gap-2">
                <MapPin size={14} className="shrink-0" /> {businessInfo.address}
              </li>
              <li>
                <a href={businessInfo.emailLink} className="font-inter text-[14px] text-[#94A3B8] hover:text-white transition-colors flex items-center gap-2 no-underline">
                  <Mail size={14} className="shrink-0" /> {businessInfo.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 space-y-4">
              {locationPhoneContacts.map((group) => (
                <div key={group.location}>
                  <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.08em] text-white/80 mb-1.5">{group.location}</p>
                  <ul className="space-y-1.5">
                    {group.people.map((person) => (
                      <li key={`${group.location}-${person.name}`}>
                        <a href={person.phoneLink} className="font-inter text-[14px] text-[#94A3B8] hover:text-white transition-colors flex items-center gap-2 no-underline">
                          <Phone size={14} className="shrink-0" />
                          <span className="text-white/85">{person.name}</span>
                          <span>{person.phone}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          {footerColumns.map((col, i) => (
            <div key={i}>
              <h4 className="font-inter text-[13px] font-semibold uppercase tracking-[0.08em] text-white mb-4">{tStr(`footer.${col.title === 'Palvelut' ? 'services' : col.title === 'Yritys' ? 'company' : 'contact'}`)}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        onClick={link.href.startsWith('/#') ? handleSectionNav(link.href.slice(2)) : undefined}
                        className="font-inter text-[14px] text-[#94A3B8] hover:text-white transition-colors no-underline"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="font-inter text-[14px] text-[#94A3B8] hover:text-white transition-colors no-underline">{link.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Google Maps */}
        <div className="border-t border-[#E2E8F0]/[0.06] pt-10 mb-10">
          <div className="max-w-[640px]">
            <p className="font-inter text-[12px] font-semibold uppercase tracking-wider text-[#FFFFFF]/80 mb-3">Helsinki, Kamppi</p>
            <p className="font-inter text-[13px] text-[#94A3B8] mb-3">{businessInfo.address}</p>
            <div className="rounded-lg overflow-hidden border border-[#E2E8F0]/[0.08]" style={{ filter: 'grayscale(25%) contrast(95%) brightness(90%)' }}>
              <iframe
                src="https://www.google.com/maps?q=Malminkatu+36,+00100+Helsinki&output=embed"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="VSFysio Helsinki, Kamppi"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E8F0]/[0.06] pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-inter text-[12px] text-[#94A3B8]/70">{tStr('footer.copyright')}</p>
          <p className="font-inter text-[12px] text-[#94A3B8]/70">{tStr('footer.paymentMethods')}</p>
          <div className="flex gap-4">
            <a href={businessInfo.instagramUrl} className="text-[#94A3B8]/70 hover:text-white transition-colors"><Instagram size={18} strokeWidth={1.5} /></a>
            <a href={businessInfo.facebookUrl} className="text-[#94A3B8]/70 hover:text-white transition-colors"><Facebook size={18} strokeWidth={1.5} /></a>
            <a href={businessInfo.phoneLink} className="text-[#94A3B8]/70 hover:text-white transition-colors"><Phone size={18} strokeWidth={1.5} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
