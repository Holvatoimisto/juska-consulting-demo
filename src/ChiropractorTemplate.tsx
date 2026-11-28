import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Mail, Phone } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PricingExplorer } from '@/components/PricingExplorer';
import { ContactModal } from '@/components/ContactModal';
import { bookingGlassOnDarkClasses } from '@/lib/bookingCta';

const services = [
  { title: 'Toimiva visio', description: 'Yhteinen näkemys tulevaisuudesta ja organisaation strategisesta suunnasta.' },
  { title: 'Ketterä johtoryhmä', description: 'Yhtenäinen, innostava ja tuloksia aikaansaava johtoryhmä.' },
  { title: 'Toimiva ja tuloksekas yhteistyö', description: 'Organisaatiokulttuurin kehittäminen ja yhteisen tekemisen vahvistaminen.' },
  { title: 'Palvelumuotoilu', description: 'Tunnetta ja asiakaskokemusta korostavat, helpommin ostettavat palvelut.' },
];

const reviews = [
  'Innostava, oivaltava, energinen',
  'Innovatiivinen, innostava, määrätietoinen',
  'Älykäs, nopea, rehellinen',
  'Iloinen, osaava, luotettava',
  'Asiakaslähtöinen, tuloskeskeinen, systemaattinen',
  'Ammattitaitoinen, innovatiivinen, osallistava, tilanteisiin heittäytyvä, mukaansa tempautuva, 100% läsnäoleva, intensiivinen, valloittava, ihastuttava, helposti lähestyttävä, asioihin paneutuva, iloinen, positiivinen, kuuntelevainen, keskittyvä',
];

function ScrollReveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  );
}

export function ChiropractorTemplate() {
  const [contactOpen, setContactOpen] = useState(false);
  const [activeProcess, setActiveProcess] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const openContact = () => setContactOpen(true);
  const selectService = (index: number) => {
    setActiveProcess(index);
    document.getElementById('toimintamallit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const visibleReviews = [0, 1, 2].map((offset) => reviews[(reviewIndex + offset) % reviews.length]);

  return (
    <div className="min-h-[100dvh] font-inter antialiased overflow-x-clip">
      <Header onContact={openContact} />

      <section id="etusivu" className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-[60px] md:top-[68px] bottom-0" aria-hidden="true">
          <img src="/assets/consulting-office.jpg" alt="" loading="eager" className="absolute inset-0 w-full h-full object-cover object-[64%_center]" />
        </div>
        <div className="absolute inset-0 bg-[#27303E]/65" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(39,48,62,0.65)_0%,rgba(39,48,62,0.42)_35%,rgba(39,48,62,0)_65%)]" aria-hidden="true" />
        <div className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.03 }} />
        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-5 md:px-10 min-[1200px]:pl-28 min-[1200px]:pr-12 flex flex-col items-start justify-center text-left min-h-[100dvh] pt-[100px] pb-10 md:pt-[108px] md:pb-12">
          <div className="w-full max-w-[760px]">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="font-inter text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5CDD7] mb-5">Johdon strateginen kumppani</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="font-cormorant text-[38px] md:text-[50px] lg:text-[60px] font-semibold text-white leading-[1.12] md:leading-[1.08] mb-7 max-w-[720px]">
              <span className="block">Selkeä suunta.</span>
              <span className="block">Vaikuttava toteutus.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="font-inter text-[14px] md:text-[16px] text-white/80 leading-[1.7] mb-11 max-w-[590px] text-balance">
              Autamme yritysten johtoa ja organisaatioita visiotyössä, strategisessa johtamisessa, muutoksen johtamisessa ja uuden kulttuurin vauhdittamisessa.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-11">
              <button type="button" onClick={openContact} className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide cursor-pointer bg-white text-[#27303E] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300">Ota yhteyttä</button>
              <a href="#palvelut" className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 transition-colors duration-300">Tutustu palveluihin</a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.75 }} className="flex flex-col items-start gap-y-2.5 md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-2 font-inter text-[13px] text-white/85 tracking-[0.02em]">
              <span className="inline-flex items-center gap-2.5"><span className="w-1 h-1 rounded-full bg-white/50 shrink-0" />Pitkä kokemus johto- ja kehittämistehtävistä</span>
              <span className="text-white/30 hidden md:inline" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-2.5"><span className="w-1 h-1 rounded-full bg-white/50 shrink-0 md:hidden" />Juska Consulting vuodesta 2013</span>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F4F1] py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-[1150px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[5fr_7fr] gap-12 md:gap-16 items-center">
              <div>
                <span className="block w-10 h-px bg-[#AAB3BF] mb-6" aria-hidden="true" />
                <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#27303E] leading-[1.12] tracking-[-0.01em] mb-6 max-w-[420px]">Autamme sinua saavuttamaan päämääräsi.</h2>
                <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.8] max-w-[460px] mb-5">Valitessasi meidät saat juuri sinun tilanteeseesi ja tarpeisiisi räätälöidyn ratkaisun, luotettavasti.</p>
                <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.8] max-w-[460px]">Toimimme ylimmän johdon sparrarina visio- ja strategiatyössä, keskijohdon sparrarina ja kehittäjänä strategisessa johtamisessa ja muutoksen johtamisessa sekä asiantuntijoiden konsultatiivisena valmentajana.</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[18px] bg-[#E4E5E5]" aria-hidden="true" />
                <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-[16px] border border-white/70 shadow-[0_20px_50px_rgba(39,48,62,0.10)]">
                  <img src="/assets/consulting-meeting.jpg" alt="Strateginen keskustelu työpöydän ääressä" loading="lazy" className="w-full h-full object-cover object-[center_45%]" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="palvelut" className="bg-[linear-gradient(to_bottom,#F6F4F1_0%,#FFFFFF_140px)] pt-16 md:pt-20 pb-16 md:pb-24 px-6 md:px-12 scroll-mt-[60px]">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="max-w-[620px] mb-12 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Asiantuntijapalvelut</p>
              <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#27303E] leading-[1.2] mb-6">Tukea organisaatiosi kehittämiseen.</h2>
              <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.8] max-w-[540px]">Jokainen organisaatio ja muutostilanne on erilainen. Konsultoinnin lähtökohtana ovat sinun tavoitteesi ja organisaatiosi tarpeet.</p>
            </div>
          </ScrollReveal>
          <div className="border-t border-[#DDE1E6]">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} delay={index * 0.06}>
                <button type="button" onClick={() => selectService(index)} className="group w-full grid grid-cols-[32px_1fr_24px] md:grid-cols-[52px_minmax(230px,0.9fr)_1fr_28px] items-center gap-x-3 md:gap-x-8 text-left py-7 md:py-8 border-b border-[#DDE1E6] bg-transparent border-x-0 border-t-0 cursor-pointer">
                  <span className="font-inter text-[11px] font-medium tracking-[0.08em] text-[#7D8998]">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="font-cormorant text-[24px] md:text-[30px] text-[#27303E] leading-[1.2] group-hover:text-[#344963] transition-colors duration-300">{service.title}</h3>
                  <p className="col-start-2 col-end-4 md:col-start-3 md:col-end-4 font-inter text-[13px] md:text-[14px] text-[#5A6A7A] leading-[1.7] mt-2 md:mt-0 max-w-[410px]">{service.description}</p>
                  <ArrowRight size={19} strokeWidth={1.4} className="col-start-3 row-start-1 md:col-start-4 text-[#7D8998] group-hover:text-[#344963] group-hover:translate-x-1 transition-all duration-300" aria-hidden="true" />
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="toimintamallit" className="bg-white pb-20 md:pb-24 pt-4 md:pt-6 px-6 md:px-12 scroll-mt-[68px]">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-12 max-w-[600px] mx-auto">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Toimintamallimme</p>
              <h2 className="font-cormorant text-[30px] md:text-[36px] text-[#27303E] leading-[1.25] mb-5">Visiosta käytännön toteutukseen.</h2>
              <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.75]">Tutustu konsultoinnin eri osa-alueiden toimintamalleihin.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}><PricingExplorer active={activeProcess} onChange={setActiveProcess} /></ScrollReveal>
        </div>
      </section>

      <section id="osaaminen" className="relative bg-[#27303E] pt-20 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 overflow-hidden scroll-mt-[60px]">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px' }} />
        <div className="relative max-w-[1050px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-14">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF] mb-5">Osaaminen ja kokemus</p>
              <h2 className="font-cormorant text-[28px] md:text-[36px] text-white leading-[1.2]">Kokemusta johtamisen ja muutoksen tueksi.</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-[38%_1fr] gap-9 md:gap-14 items-start">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-lg mx-auto md:mx-0 max-w-[340px] md:max-w-none bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                <img src="/assets/jaana-juska.png" alt="Jaana Juska" loading="lazy" className="w-full aspect-[4/5] object-cover object-center" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="md:pt-2">
                <h3 className="font-cormorant text-[28px] md:text-[32px] text-white mb-2">Jaana Juska</h3>
                <p className="font-inter text-[11px] font-medium text-[#AAB3BF] tracking-[0.12em] uppercase mb-7">Johdon sparraaja ja kehittäjä</p>
                <div className="font-inter text-[14px] md:text-[15px] text-white/75 leading-[1.75] max-w-[540px] space-y-4">
                  <p>Toimin yritysten johdon, johtoryhmien ja avainhenkilöiden sparraajana ja kehittäjänä sekä interim change management directorina.</p>
                  <p>Juska Consultingin perustin vuonna 2013.</p>
                  <p>Tätä ennen toimin yli 20 vuotta yritystoiminnan johto- ja kehittämistehtävissä muun muassa Mercuri International Oy:ssä, Modern Times Group Oy:ssä ja SBS Finland Oy:ssä.</p>
                </div>
                <div className="grid grid-cols-2 gap-6 border-t border-white/10 mt-8 pt-7">
                  <div><p className="font-cormorant text-[30px] md:text-[34px] text-white leading-none mb-2">20+ vuotta</p><p className="font-inter text-[11px] md:text-[12px] text-[#AAB3BF] leading-[1.6]">Yritystoiminnan johto- ja kehittämistehtävissä ennen Juska Consultingin perustamista.</p></div>
                  <div><p className="font-cormorant text-[30px] md:text-[34px] text-white leading-none mb-2">2013</p><p className="font-inter text-[11px] md:text-[12px] text-[#AAB3BF] leading-[1.6]">Juska Consulting perustettu.</p></div>
                </div>
                <div className="mt-7">
                  <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF]/70 mb-2">Aikaisempi työkokemus</p>
                  <p className="font-inter text-[12px] text-white/60 leading-[1.7]">Mercuri International Oy · Modern Times Group Oy · SBS Finland Oy</p>
                </div>
                <a href="mailto:jaana@juskaconsulting.fi" className="inline-flex items-center gap-2 mt-6 font-inter text-[13px] font-semibold text-white/80 hover:text-white transition-colors underline underline-offset-4 decoration-white/20">Ota yhteyttä Jaanaan <ArrowRight size={14} strokeWidth={1.5} /></a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="arvostelut" className="relative bg-[#27303E] pt-10 md:pt-12 pb-20 md:pb-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal><h2 className="font-cormorant text-[28px] md:text-[34px] text-white leading-[1.35] text-center mb-10 md:mb-12">Asiakkaiden kertomaa</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="flex items-center gap-3 md:gap-5">
              <button type="button" onClick={() => setReviewIndex((reviewIndex - 1 + reviews.length) % reviews.length)} aria-label="Edelliset asiakaspalautteet" className="shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"><ChevronLeft size={18} strokeWidth={1.5} /></button>
              <div className="flex-1 flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-3" style={{ scrollbarWidth: 'none' }}>
                {visibleReviews.map((review, index) => (
                  <figure key={`${reviewIndex}-${index}`} className="flex-shrink-0 w-[min(76vw,310px)] md:w-auto md:flex-1 md:basis-0 snap-start">
                    <blockquote className="bg-[#344963] rounded-xl p-7 md:p-8 border border-white/[0.05] shadow-[0_8px_24px_rgba(0,0,0,0.16)] h-full flex flex-col min-h-[210px]">
                      <p className="font-inter text-[15px] md:text-[16px] text-white/90 leading-[1.8] italic flex-1">“{review}”</p>
                      <figcaption className="font-inter text-[10px] font-medium uppercase tracking-[0.12em] text-white/45 mt-6 pt-5 border-t border-white/[0.08]">Anonyymi asiakaspalaute</figcaption>
                    </blockquote>
                  </figure>
                ))}
              </div>
              <button type="button" onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)} aria-label="Seuraavat asiakaspalautteet" className="shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-colors bg-transparent cursor-pointer"><ChevronRight size={18} strokeWidth={1.5} /></button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="interim" className="bg-[#F6F4F1] py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
              <div>
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Interim management</p>
                <h2 className="font-cormorant text-[30px] md:text-[38px] text-[#27303E] leading-[1.2] mb-5">Interim-vuokrajohtaja</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.7] mb-6 max-w-[440px]">Lisätietoja interim-vuokrajohtajan palvelusta pyydettäessä.</p>
                <button type="button" onClick={openContact} className="group inline-flex items-center gap-1.5 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-[#344963] underline underline-offset-4 decoration-[#344963]/25 hover:decoration-[#344963]/70 transition-colors duration-300 cursor-pointer">Kysy lisää palvelusta <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-[0_16px_40px_rgba(39,48,62,0.08)]">
                <img src="/assets/consulting-discussion.jpg" alt="Konsultoinnin työskentelytilanne" loading="lazy" className="w-full h-full object-cover object-center" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" style={{ backgroundImage: 'url(/assets/consulting-office.jpg)' }} />
        <div className="absolute inset-0 bg-[#27303E]/85" style={{ backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }} />
        <div className="relative z-10 w-full max-w-[560px] mx-auto px-6 py-20">
          <ScrollReveal>
            <div className="text-center">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF] mb-5">Aloitetaan keskustelu</p>
              <h2 className="font-cormorant text-[32px] md:text-[40px] text-white leading-[1.2] mb-5">Mikä on organisaatiosi seuraava askel?</h2>
              <p className="font-inter text-[15px] text-white/75 leading-[1.7] mb-9 max-w-[440px] mx-auto">Keskustellaan tilanteestasi, tavoitteistasi ja siitä, miten voimme auttaa sinua saavuttamaan päämääräsi.</p>
              <div className="flex flex-col items-center gap-4">
                <button type="button" onClick={openContact} className={`inline-flex w-full max-w-[280px] min-h-[56px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[16px] font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 cursor-pointer ${bookingGlassOnDarkClasses}`}>Jätä soittopyyntö</button>
                <a href="tel:+358405632880" className="inline-flex items-center justify-center gap-2 font-inter text-[15px] font-medium text-white/90 tracking-wide no-underline hover:text-white transition-colors duration-300 py-1"><Phone size={15} strokeWidth={1.5} /> +358 40 563 2880</a>
                <a href="mailto:jaana@juskaconsulting.fi" className="inline-flex items-center justify-center gap-2 font-inter text-[14px] text-white/75 no-underline hover:text-white transition-colors duration-300 py-1"><Mail size={15} strokeWidth={1.5} /> jaana@juskaconsulting.fi</a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
