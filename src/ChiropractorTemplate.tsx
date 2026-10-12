import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Plus,
  Minus,
  Star,
} from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PricingExplorer } from '@/components/PricingExplorer';
import { businessInfo } from '@/data/site';
import { bookingGlassOnDarkClasses } from '@/lib/bookingCta';

const templateData = {
  business: businessInfo,
  hero: {
    backgroundImage: '/assets/vsfysio-selka-hartiat.jpg',
    ctaSecondary: { label: 'Tutustu palveluihin', href: '#palvelut' },
    trustKeys: ['hero.trust1', 'hero.trust2'],
  },
  services: {
    primaryServices: [
      {
        image: '/assets/vsfysio-selka-hartiat.jpg',
        position: 'center center',
        linkHref: 'https://www.vsfysio.fi/palvelut/fysioterapia-helsinki/',
      },
      {
        image: '/assets/vsfysio-hoito-closeup.jpg',
        position: 'center center',
        linkHref: 'https://www.vsfysio.fi/palvelut/urheiluhieronta-helsinki/',
      },
    ],
    secondaryServices: [
      { image: '/assets/vsfysio-purentalihas.jpg', position: 'center center', titleKey: 'services.jaw', linkHref: 'https://www.vsfysio.fi/palvelut/purentalihasten-hieronta-helsinki/' },
      { image: '/assets/vsfysio-clinic.jpg', position: 'center center', titleKey: 'services.iastm', linkHref: 'https://www.vsfysio.fi/yrityskaynti/' },
      { image: '/assets/vsfysio-hero.jpg', position: 'center center', titleKey: 'services.giftCards', linkHref: 'https://www.vsfysio.fi/hierontalahjakortti/' },
    ],
  },
  finalCta: {
    backgroundImage: '/assets/vsfysio-selka-hartiat.jpg',
  },
};

function ScrollReveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ChiropractorTemplate() {
  const { tStr, tArr } = useLang();

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [reviewIndex, setReviewIndex] = useState(0);

  const prevReview = () => setReviewIndex((i) => (i === 0 ? translatedReviews.length - 1 : i - 1));
  const nextReview = () => setReviewIndex((i) => (i === translatedReviews.length - 1 ? 0 : i + 1));

  const teamMember = {
    name: 'Valtteri Saukkonen',
    title: tStr('team.mathias.title'),
    image: '/assets/vsfysio-valtteri.jpg',
    imagePosition: 'center 20%',
    bio: tStr('team.mathias.bio'),
  };
  const translatedReviews = tArr<{name: string; text: string; service: string}>('reviews.items');
  const visibleReviews = [
    translatedReviews[reviewIndex % translatedReviews.length],
    translatedReviews[(reviewIndex + 1) % translatedReviews.length],
    translatedReviews[(reviewIndex + 2) % translatedReviews.length],
  ];
  return (
    <div className="min-h-[100dvh] font-inter antialiased">
      {/* Navigation */}
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Hero image: authentic VSFysio treatment photo (back/shoulder work,
            practitioner and client both visible). The visible photo area begins
            exactly at the fixed header's bottom edge (60px mobile / 68px
            desktop) and fills the rest of the hero — no overlap behind the
            header, no gap below it. Rendered at scale 1.0 (the smallest
            covering size), which frames the full scene with the practitioner's
            head clear of the header and the patient still in view. Focal point
            anchored right of center so the left side stays quiet behind the
            copy. */}
        <div className="absolute inset-x-0 top-[60px] md:top-[68px] bottom-0" aria-hidden="true">
          <img
            src={templateData.hero.backgroundImage}
            alt=""
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-[62%_20%] min-[1200px]:object-[72%_20%]"
          />
        </div>
        <div className="absolute inset-0 bg-[#1E3A44]/65" />
        {/* Local overlay behind the left content column: strongest at the left
            edge, faded out by ~60% width so the right side of the image keeps
            its current look. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(18,38,46,0.55)_0%,rgba(18,38,46,0.38)_32%,rgba(18,38,46,0)_60%)]" aria-hidden="true" />
        <div className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.03 }} />
        {/* Content column: left-aligned with the same grid line as the header
            container; centers vertically inside the viewport minus the fixed
            header, growing taller instead of sliding under it on short screens. */}
        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-5 md:px-10 min-[1200px]:pl-28 min-[1200px]:pr-12 flex flex-col items-start justify-center text-left min-h-[100dvh] pt-[80px] pb-10 md:pt-[88px] md:pb-12">
          {/* Content column's left edge shares the header logo's x anchor (same
              container + left padding), so the logo reads as the hero's brand
              marker. */}
          <div className="w-full max-w-[760px]">

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-cormorant text-[35px] md:text-[50px] lg:text-[60px] font-semibold text-white leading-[1.12] md:leading-[1.08] mb-7 md:[@media(max-height:800px)]:mb-4 max-w-[720px]"
          >
            {/* Mobile-only line breaks for balanced wrapping; spans are inline
                on md+ so desktop rendering is unchanged. */}
            {(() => {
              const words = tStr('hero.headline').split(' ');
              const lines = [words.slice(0, 1), words.slice(1, 3), words.slice(3)].filter((l) => l.length > 0);
              return lines.map((line, i) => (
                <span key={i} className="max-md:block">
                  {line.join(' ')}
                  {i < lines.length - 1 ? ' ' : ''}
                </span>
              ));
            })()}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-inter text-[14px] md:text-[16px] text-white/80 leading-[1.7] mb-11 md:[@media(max-height:800px)]:mb-6 max-w-[520px] lg:max-w-[860px] text-balance"
          >
            {tStr('hero.subheadline')}
          </motion.p>

          {/* CTA pair */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-11 md:[@media(max-height:800px)]:mb-6"
          >
            <a
              href={businessInfo.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide cursor-pointer bg-white text-[#1E3A44] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300`}
            >
              {tStr('hero.bookNow')}
            </a>
            <a
              href={templateData.hero.ctaSecondary.href}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById('palvelut')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 transition-colors duration-300"
            >
              {tStr('hero.exploreServices')}
            </a>
          </motion.div>

          {/* Trust items — mobile: three left-aligned bullet rows, one per line;
              md+: original inline row with separator dots. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="flex flex-col items-start gap-y-2.5 md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-2 font-inter text-[13px] text-white/85 tracking-[0.02em]"
          >
            <a
              href={businessInfo.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 md:gap-4 group"
            >
              <span className="w-1 h-1 rounded-full bg-white/50 shrink-0 md:hidden" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <span className="font-semibold text-white/95">{businessInfo.googleRating}</span>
                <Star size={12} fill="currentColor" strokeWidth={1.6} className="text-[#F2D890]" />
                <span className="text-white/65 group-hover:text-white/85 transition-colors duration-300">
                  {tStr('hero.googleReviews', { count: businessInfo.googleReviewCount })}
                </span>
              </span>
              <span className="text-white/30 hidden md:inline" aria-hidden="true">•</span>
            </a>
            {templateData.hero.trustKeys.map((key, i) => (
              <span key={key} className="inline-flex items-center gap-2.5 md:gap-4">
                <span className="w-1 h-1 rounded-full bg-white/50 shrink-0 md:hidden" aria-hidden="true" />
                {i > 0 && <span className="text-white/30 hidden md:inline" aria-hidden="true">•</span>}
                <span className="text-white/65">{tStr(key)}</span>
              </span>
            ))}
          </motion.div>
          </div>
        </div>
      </section>

      {/* Brand intro */}
      <section className="bg-[#F6F4F1] py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-[1150px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-12 md:gap-16 items-center">
              <div className="md:order-1">
                <span className="block w-10 h-px bg-[#C9BFAF] mb-6" aria-hidden="true" />
                <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#1E3A44] leading-[1.12] tracking-[-0.01em] mb-6 max-w-[420px]">{tStr('brandIntro.headline')}</h2>
                <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.8] max-w-[460px] mb-5">{tStr('brandIntro.p1')}</p>
                <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.8] max-w-[460px]">{tStr('brandIntro.p2')}</p>
              </div>
              <div className="md:order-2">
                <div className="relative">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[18px] bg-[#EAE5DD]" aria-hidden="true" />
                  <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-[16px] border border-white/70 shadow-[0_20px_50px_rgba(30,58,68,0.10)]">
                    <img src="/assets/vsfysio-clinic.jpg" alt="VSFysio vastaanottotila Kampissa" loading="lazy" className="w-full h-full object-cover object-center" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section id="palvelut" className="bg-[linear-gradient(to_bottom,#F6F4F1_0%,#FFFFFF_140px)] pt-16 md:pt-20 pb-16 md:pb-20 px-6 md:px-12">
        <div className="max-w-[920px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14 md:mb-18">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">{tStr('services.eyebrow')}</p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-[#1E3A44] leading-[1.35] mb-6">{tStr('services.headline')}</h2>
              <p className="font-inter text-[14px] text-[#1F2937] leading-[1.75] max-w-[440px] mx-auto">{tStr('services.body')}</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {templateData.services.primaryServices.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <a href={service.linkHref} target="_blank" rel="noopener noreferrer" className="group block rounded-[12px] overflow-hidden bg-[#1E3A44] border border-[#E2E8F0] shadow-[0_8px_28px_rgba(0,0,0,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)]">
                  <div className="relative overflow-hidden">
                    <div className="w-full aspect-[16/10.5]">
                      <img src={service.image} alt={i === 0 ? tStr('services.primary.classic.title') : tStr('services.primary.hotStone.title')} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" style={{ objectPosition: service.position }} />
                    </div>
                  </div>
                  <div className="bg-[#1E3A44] px-8 pt-7 pb-9 md:px-10 md:pt-8 md:pb-10">
                    <h3 className="font-cormorant text-[26px] md:text-[28px] text-white mb-4">{i === 0 ? tStr('services.primary.classic.title') : tStr('services.primary.hotStone.title')}</h3>
                    <p className="font-inter text-[14px] text-white/80 leading-[1.75] mb-8 max-w-[340px]">{i === 0 ? tStr('services.primary.classic.description') : tStr('services.primary.hotStone.description')}</p>
                    <span className="inline-flex items-center gap-1.5 font-inter text-[13px] text-white/70 group-hover:text-white transition-colors duration-300">
                      {i === 0 ? tStr('services.primary.classic.link') : tStr('services.primary.hotStone.link')}
                      <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="mt-18 md:mt-22 pt-12 border-t border-[#E2E8F0]">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] text-center mb-10">{tStr('services.secondaryLabel')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
                {templateData.services.secondaryServices.map((service, i) => (
                  <a key={i} href={service.linkHref} target="_blank" rel="noopener noreferrer" className="group block h-full rounded-lg overflow-hidden border border-[#E2E8F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                    <div className="relative h-full aspect-[2/1] sm:aspect-[4/3] overflow-hidden bg-white">
                      <img
                        src={service.image}
                        alt={tStr(service.titleKey)}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        style={{ objectPosition: service.position }}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(30,58,68,0.92)_0%,rgba(30,58,68,0.5)_36%,rgba(30,58,68,0)_66%)]" aria-hidden="true" />
                      <div className="absolute inset-x-0 bottom-0 p-3.5 md:p-5">
                        <p className="font-cormorant text-[15px] md:text-[21px] text-white leading-tight min-w-0 hyphens-auto break-words">{tStr(service.titleKey)}</p>
                        <span className="inline-flex items-center gap-1.5 mt-1.5 md:mt-2 font-inter text-[11px] md:text-[12px] font-medium text-white/70 group-hover:text-white transition-colors duration-300">
                          {tStr('services.secondaryCta')}
                          <ArrowRight size={12} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
              <p className="font-inter text-[13px] text-[#5A6A7A] text-center mt-10">{tStr('services.reassurance', { phone: businessInfo.phone })}</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing */}
      <section id="hinnasto" className="bg-white py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 md:mb-10">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">{tStr('pricing.eyebrow')}</p>
              <h2 className="font-cormorant text-[26px] md:text-[30px] text-[#1E3A44] leading-[1.35] mb-4">{tStr('pricing.headline')}</h2>
              <p className="font-inter text-[14px] text-[#1F2937] leading-[1.75] max-w-[400px] mx-auto">{tStr('pricing.body')}</p>
            </div>
          </ScrollReveal>

          <PricingExplorer />
        </div>
      </section>

      {/* Reviews */}
      <section id="arvostelut" className="bg-[#1E3A44] pt-20 md:pt-28 pb-14 md:pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.02 }} />
        <div className="relative max-w-[1200px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] mb-5">{tStr('reviews.eyebrow')}</p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-[#FFFFFF] leading-[1.35] mb-6">{tStr('reviews.headline')}</h2>
              <p className="font-inter text-[14px] text-white/60 leading-[1.7] max-w-[420px] mx-auto">{tStr('reviews.description')}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="relative">
              {/* Cards + side arrows */}
              <div className="flex items-center gap-3 md:gap-4">
                {/* Left arrow */}
                <button onClick={prevReview} className="shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer">
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </button>

                {/* Cards */}
                <div className="flex-1 flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 md:max-w-[95%] md:mx-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                  {visibleReviews.map((review, i) => (
                    <div key={`${reviewIndex}-${i}`} className="flex-shrink-0 w-[260px] md:w-auto md:flex-1 md:basis-0 snap-start">
                      <div className="bg-[#264653] rounded-xl p-7 md:p-9 border border-white/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.16)] h-full flex flex-col">
                        <p className="font-inter text-[14px] text-[#FFFFFF]/90 leading-[1.75] italic flex-1">&ldquo;{review.text}&rdquo;</p>
                        <div className="flex items-center gap-3 mt-5 pt-5 border-t border-[#FFFFFF]/[0.06]">
                          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                            <span className="font-cormorant text-[15px] text-[#FFFFFF]/60">{review.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="font-inter text-[14px] font-bold text-[#FFFFFF]">{review.name}</p>
                            <p className="font-inter text-[11px] text-white/50">{review.service}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right arrow */}
                <button onClick={nextReview} className="shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer">
                  <ChevronRight size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Light text link */}
              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 mt-8 text-center">
                <a
                  href={businessInfo.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-inter text-[13px] font-semibold text-white/80 underline underline-offset-4 decoration-white/25 hover:text-white hover:decoration-white/70 transition-colors duration-300"
                >
                  {tStr('reviews.pageLink')}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Team */}
      <section id="tiimi" className="relative bg-[#1E3A44] pt-20 md:pt-28 pb-16 md:pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px' }} />
        <div className="relative max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] mb-5">{tStr('team.eyebrow')}</p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-[#FFFFFF] leading-[1.2]">{tStr('team.headline')}</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-[38%_1fr] gap-8 md:gap-14 items-start">
            <div>
              <div className="relative overflow-hidden rounded-lg mx-auto md:mx-0 max-w-[320px] md:max-w-none">
                <img src={teamMember.image} alt={teamMember.name} loading="lazy" className="w-full aspect-[4/5] object-cover" style={{ objectPosition: teamMember.imagePosition }} />
                <div className="absolute inset-0 pointer-events-none bg-[#1E3A44]/[0.08]" />
              </div>
            </div>

            <div className="md:self-center">
              <p className="font-cormorant text-[22px] md:text-[24px] text-[#FFFFFF] mb-3">{teamMember.name}</p>
              <p className="font-inter text-[12px] font-medium text-[#94A3B8] tracking-[0.12em] uppercase mb-10">{teamMember.title}</p>
              <div className="font-inter text-[15px] md:text-[18px] text-white/80 leading-[1.65] mb-10 max-w-[480px] space-y-5">
                {teamMember.bio.split('\n\n').map((para, pi) => (
                  <p key={pi}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate visits */}
      <section className="bg-[#F7F5F2] py-12 md:py-16 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[50fr_50fr] gap-10 md:gap-14 items-center">
              <div>
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">{tStr('corporate.eyebrow')}</p>
                <h2 className="font-cormorant text-[26px] md:text-[32px] text-[#1E3A44] leading-[1.2] mb-5 max-w-[320px] text-balance">{tStr('corporate.headline')}</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.7] mb-6 max-w-[440px]">{tStr('corporate.body')}</p>
                <a
                  href="https://www.vsfysio.fi/yrityskaynti/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-inter text-[13px] font-semibold text-[#1E3A44] underline underline-offset-4 decoration-[#1E3A44]/25 hover:decoration-[#1E3A44]/70 transition-colors duration-300"
                >
                  {tStr('corporate.cta')}
                  <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <img src="/assets/vsfysio-hieronta-selka.jpg" alt={tStr('corporate.headline')} loading="lazy" className="w-full h-full object-cover object-center" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F7F5F2] pt-16 md:pt-20 pb-6 md:pb-8 px-6 md:px-12">
        <div className="max-w-[640px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-14">
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">{tStr('faq.eyebrow')}</p>
              <h2 className="font-cormorant text-[26px] md:text-[32px] text-[#1E3A44] leading-[1.25]">{tStr('faq.headline')}</h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mb-12 md:mb-14">
              {tArr<{question: string; answer: string; includePhone?: boolean}>('faq.items').map((faq, i) => (
                <div key={i} className="border-t border-[#E2E8F0]">
                  <button onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)} className="group w-full flex items-start justify-between gap-4 py-5 md:py-6 text-left bg-transparent border-none cursor-pointer">
                    <span className="font-inter text-[15px] md:text-[16px] font-semibold text-[#1E3A44] leading-[1.5]">{faq.question}</span>
                    <span className="shrink-0 mt-[2px] text-[#5A6A7A]/50 group-hover:text-[#5A6A7A]/70 transition-colors duration-300">
                      {openFaqIndex === i ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                    </span>
                  </button>
                  <div className="overflow-hidden transition-all duration-[400ms] ease-out" style={{ maxHeight: openFaqIndex === i ? '220px' : '0px', opacity: openFaqIndex === i ? 1 : 0 }}>
                    <div className="font-inter text-[14px] text-[#1F2937] leading-[1.75] pb-5 md:pb-6 max-w-[540px]">
                      {faq.answer.replace('{phone}', templateData.business.phone)}
                      {faq.includePhone && (
                        <a href={templateData.business.phoneLink} className="block mt-3 font-inter text-[14px] text-[#1E3A44]/70 tracking-wider no-underline hover:text-[#1E3A44] hover:underline underline-offset-4 decoration-[#4A4540]/20 transition-colors duration-300">
                          📞 {templateData.business.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="border-t border-[#E2E8F0]" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" style={{ backgroundImage: `url(${templateData.finalCta.backgroundImage})` }} />
        <div className="absolute inset-0 bg-[#1E3A44]/80" style={{ backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }} />
        <div className="relative z-10 w-full max-w-[480px] mx-auto px-6 pt-[2vh]">
          <ScrollReveal>
            <div className="text-center">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8] mb-4">{tStr('finalCta.eyebrow')}</p>
              <h2 className="font-cormorant text-[28px] md:text-[34px] text-[#FFFFFF] leading-[1.25] mb-4">{tStr('finalCta.headline')}</h2>
              <p className="font-inter text-[15px] text-white/80 leading-[1.6] mb-10 max-w-[340px] mx-auto">{tStr('finalCta.supportText')}</p>

              <div className="flex flex-col items-center gap-3 mb-8">
                <a
                  href={businessInfo.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex w-full max-w-[280px] min-h-[56px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[16px] font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 cursor-pointer ${bookingGlassOnDarkClasses}`}
                >
                  {tStr('pricing.bookNow')}
                </a>
                <a href={templateData.business.phoneLink} className="inline-flex items-center justify-center gap-2 font-inter text-[15px] font-medium text-white/90 tracking-wide no-underline hover:text-white transition-colors duration-300 py-2">
                  <Phone size={15} strokeWidth={1.5} />
                  {templateData.business.phone}
                </a>
                <p className="font-inter text-[12px] text-white/80 tracking-wide">{tStr('finalCta.phoneSupport')}</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <span className="font-inter text-[12px] text-white/80 tracking-wide">{tStr('finalCta.trustLine')}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
