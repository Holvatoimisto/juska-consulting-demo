import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Mail, Minus, Phone, Plus } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';

const services = [
  {
    name: 'Toimiva visio',
    slug: 'toimiva-visio',
    image: '/assets/service-visio.png',
    imageWidth: 585,
    headline: 'Kun organisaatiosi tarvitsee yhteisen suunnan.',
    description: 'Autamme ylintä johtoa ja johtoryhmiä muodostamaan yhteisen näkemyksen tulevaisuudesta ja määrittämään organisaation strategista suuntaa.',
    stages: ['Nykytilakartoitus', 'Määritys', 'Näkökulmien valinta', 'Strategisten tavoitteiden valinta'],
  },
  {
    name: 'Strategia ja liiketoiminta',
    slug: 'strategia-ja-liiketoiminta',
    image: '/assets/service-strategia-liiketoiminta.png',
    imageWidth: 576,
    headline: 'Kun strategiset tavoitteet pitää viedä käytäntöön.',
    description: 'Autamme yritysten johtoa määrittämään strategiset tavoitteet, tunnistamaan johtamisen painopisteet ja rakentamaan yhteisen suunnitelman muutoksen toteuttamiseksi.',
    stages: ['Nykytilakartoitus', 'Strategiset tavoitteet', 'Johtamisen painopisteet', 'Johtamisen osa-alueet', 'Johtamisjärjestelmä'],
  },
  {
    name: 'Ketterä johtoryhmä',
    slug: 'kettera-johtoryhma',
    image: '/assets/service-kettera-johtoryhma.png',
    imageWidth: 576,
    headline: 'Kun johtoryhmäsi tarvitsee suuntaa ja kykyä johtaa muutosta.',
    description: 'Autamme johtoryhmiä ja keskijohtoa kehittämään yhtenäistä toimintaa, muutoskykyä ja tuloksellista johtamista.',
    stages: ['Määritys', 'Keskeiset ketterän toiminnan kohtaamispisteet', 'Minä ketterä johtaja', 'Ketterä johtoryhmä', 'Auditointi'],
  },
  {
    name: 'Toimiva ja tuloksekas yhteistyö',
    slug: 'toimiva-ja-tuloksekas-yhteistyo',
    image: '/assets/service-yhteistyo.png',
    imageWidth: 576,
    headline: 'Kun haluat vahvistaa organisaatiosi kulttuuria ja yhteistyötä.',
    description: 'Autamme johtoa, tiimejä ja asiantuntijoita kehittämään organisaatiokulttuuria, joka tukee yhteisiä tavoitteita ja tuloksellista yhteistyötä.',
    stages: ['Kulttuurimme nyt', 'Tulevaisuuden visio ja mitä se meiltä edellyttää', 'Toimiva ja tuloksekas yhteistyö, mitä se on ja mitä se minulle merkitsee', 'Yhdessä tekemisen ilo'],
  },
  {
    name: 'Palvelumuotoilu',
    slug: 'palvelumuotoilu',
    image: '/assets/service-palvelumuotoilu.png',
    imageWidth: 576,
    headline: 'Kun haluat tehdä palveluistasi helpommin ostettavia.',
    description: 'Autamme yrityksiä kehittämään palveluitaan asiakasymmärryksen, tunteen ja asiakaskokemuksen pohjalta.',
    stages: ['Asiakasymmärrys', 'Kontaktipisteiden määritys', 'Palvelutuokioiden määritys', 'Palvelupolkujen määritys'],
  },
];

const reviews = [
  'Innostava, oivaltava, energinen',
  'Innovatiivinen, innostava, määrätietoinen',
  'Älykäs, nopea, rehellinen',
  'Iloinen, osaava, luotettava',
  'Asiakaslähtöinen, tuloskeskeinen, systemaattinen',
  'Ammattitaitoinen, innovatiivinen, osallistava, tilanteisiin heittäytyvä, mukaansa tempautuva, 100% läsnäoleva, intensiivinen, valloittava, ihastuttava, helposti lähestyttävä, asioihin paneutuva, iloinen, positiivinen, kuuntelevainen, keskittyvä',
];

const audiences = [
  { title: 'Ylin johto', description: 'Kun tarvitset sparrausta strategisen suunnan, vision ja pitkän aikavälin tavoitteiden määrittämiseen.' },
  { title: 'Johtoryhmät ja keskijohto', description: 'Kun haluat vahvistaa johtamisen yhtenäisyyttä, muutoskykyä ja tuloksellisuutta.' },
  { title: 'Asiantuntijat ja tiimit', description: 'Kun tavoitteena on toimivampi yhteistyö, vahvempi organisaatiokulttuuri ja yhteiset toimintatavat.' },
];

const faqs = [
  { question: 'Kenelle Juska Consultingin palvelut sopivat?', answer: 'Palvelut on suunnattu yritysten ylimmälle johdolle, johtoryhmille, keskijohdolle sekä asiantuntijoille ja tiimeille.' },
  { question: 'Millaisissa tilanteissa konsultointi voi auttaa?', answer: 'Konsultointi voi auttaa esimerkiksi strategisen suunnan kirkastamisessa, muutoksen johtamisessa, johtoryhmän kehittämisessä ja organisaatiokulttuurin vahvistamisessa.' },
  { question: 'Räätälöidäänkö konsultointi organisaatiomme tarpeisiin?', answer: 'Kyllä. Konsultoinnin lähtökohtana ovat organisaatiosi nykytilanne, tarpeet ja tavoitteet.' },
  { question: 'Mitä eroa on strategiatyöllä ja strategisella johtamisella?', answer: 'Strategiatyössä määritetään organisaation suunta ja tavoitteet. Strateginen johtaminen keskittyy niiden viemiseen käytännön toimintaan.' },
  { question: 'Mitä interim-vuokrajohtaminen tarkoittaa?', answer: 'Interim-vuokrajohtamisessa organisaatio saa käyttöönsä ulkopuolista johtamisosaamista määräajaksi, esimerkiksi muutostilanteen tueksi.' },
  { question: 'Miten yhteistyön voi aloittaa?', answer: 'Voit ottaa yhteyttä puhelimitse, sähköpostitse tai jättämällä soittopyynnön, jotta voimme keskustella organisaatiosi tilanteesta ja tarpeista.' },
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
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const openContact = () => setContactOpen(true);

  return (
    <div className="min-h-[100dvh] font-inter antialiased overflow-x-clip">
      <Header onContact={openContact} />

      <section id="etusivu" className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-[68px] md:top-[78px] bottom-0" aria-hidden="true">
          <img src="/assets/consulting-office.jpg" alt="" loading="eager" className="absolute inset-0 w-full h-full object-cover object-[64%_center]" />
        </div>
        <div className="absolute inset-0 bg-[#27303E]/65" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(39,48,62,0.65)_0%,rgba(39,48,62,0.42)_35%,rgba(39,48,62,0)_65%)]" aria-hidden="true" />
        <div className="absolute inset-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px', opacity: 0.03 }} />
        <div className="relative z-10 w-full max-w-[1500px] mx-auto px-5 md:px-10 min-[1200px]:pl-28 min-[1200px]:pr-12 flex flex-col items-start justify-center text-left min-h-[100dvh] pt-[100px] pb-10 md:pt-[108px] md:pb-12">
          <div className="w-full max-w-[760px]">
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="font-inter text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5CDD7] mb-4">Juska Consulting | Vuodesta 2013</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="font-cormorant text-[34px] md:text-[44px] lg:text-[52px] font-medium text-white leading-[1.12] md:leading-[1.08] mb-6 max-w-none">
              <span className="block">Strategisesta suunnasta</span>
              <span className="block">tulokselliseen johtamiseen.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="font-inter text-[14px] md:text-[16px] text-white/80 leading-[1.7] mb-9 max-w-[590px] text-balance">
              Autamme yritysten johtoa kirkastamaan strategista suuntaa, johtamaan muutosta ja rakentamaan tuloksellista organisaatiokulttuuria.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button type="button" onClick={openContact} className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide cursor-pointer bg-white text-[#27303E] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300">Ota yhteyttä</button>
              <a href="#palvelut" className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 transition-colors duration-300">Tutustu palveluihin</a>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.65 }} className="flex items-center gap-2 mt-4 font-inter text-[13px] text-[#C5CDD7] leading-[1.6]"><Phone size={14} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />Soita tai jätä soittopyyntö. Keskustellaan tarpeistasi.</motion.p>
          </div>
        </div>
        <div className="hidden min-[1200px]:flex absolute inset-y-0 right-[12%] 2xl:right-[16%] items-center pt-[90px] pointer-events-none">
          <motion.figure initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }} className="w-[215px] text-center">
            <img src="/assets/jaana-juska.png" alt="Jaana Juska" loading="eager" width="598" height="711" className="w-full h-auto rounded-lg" />
            <figcaption className="font-inter text-[12px] text-white/70 leading-[1.6] mt-4">
              <p className="font-cormorant text-[23px] text-white leading-[1.2]">Jaana Juska</p>
              <span className="block text-[13px] font-semibold mt-3">Yli 20 vuoden kokemus</span>
              <span className="block">johto- ja kehittämistehtävistä</span>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      <section className="bg-[#F6F4F1] py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-[1150px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[6fr_6.5fr] gap-12 md:gap-16 items-center">
              <div>
                <span className="block w-10 h-px bg-[#AAB3BF] mb-6" aria-hidden="true" />
                <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#27303E] leading-[1.12] tracking-[-0.01em] mb-6 max-w-[520px]"><span className="block">Autamme sinua</span><span className="block">saavuttamaan päämääräsi.</span></h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8] max-w-[460px] mb-5">Valitessasi meidät saat juuri sinun tilanteeseesi ja tarpeisiisi räätälöidyn ratkaisun, luotettavasti.</p>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8] max-w-[460px]">Menestyksen edellytykset luodaan yhteisellä näkemyksellä pitkän aikavälin tavoitteista ja tahtotilasta. Autamme rakentamaan tämän näkemyksen ja viemään sen osaksi organisaation käytännön toimintaa.</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[18px] bg-[#E4E5E5]" aria-hidden="true" />
                <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-[16px] border border-white/70 shadow-[0_20px_50px_rgba(39,48,62,0.10)]">
                  <img src="/assets/kuvitus1.png" alt="Kaksi asiantuntijaa keskustelemassa" loading="lazy" className="w-full h-full object-cover object-center saturate-[0.65]" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[linear-gradient(to_bottom,#F6F4F1_0%,#FFFFFF_140px)] py-12 md:py-14 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <ScrollReveal>
            <div className="max-w-[900px] mx-auto text-center mb-10 md:mb-12">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Kenelle palvelumme sopivat</p>
              <h2 className="font-cormorant text-[30px] md:text-[36px] text-[#27303E] leading-[1.2]">Asiantuntijuutta johtamisen eri tasoille.</h2>
              <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.75] max-w-[760px] mx-auto mt-5">Tuemme organisaatiosi eri tasoja niiden omista lähtökohdista, yhteisiä tavoitteita kohti.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((audience, index) => (
              <ScrollReveal key={audience.title} delay={index * 0.08} className="h-full">
                <div className="h-full rounded-lg bg-[#27303E] p-7 md:p-8">
                  <span className="block w-8 h-px bg-[#AAB3BF]/60 mb-5" aria-hidden="true" />
                  <h3 className="font-cormorant text-[22px] text-white leading-[1.25] mb-4 md:whitespace-nowrap">{audience.title}</h3>
                  <p className="font-inter text-[14px] text-[#AAB3BF] leading-[1.75]">{audience.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="palvelut" className="bg-white pt-16 md:pt-20 pb-16 md:pb-24 px-6 md:px-12 scroll-mt-[60px]">
        <div className="max-w-[1100px] mx-auto">
          <ScrollReveal>
            <div className="max-w-[680px] mx-auto text-center mb-12 md:mb-16">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Asiantuntijapalvelut</p>
              <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#27303E] leading-[1.2] mb-6">Tukea organisaatiosi ratkaiseviin kehitysvaiheisiin.</h2>
              <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8] max-w-[570px] mx-auto">Jokainen organisaatio ja muutostilanne on erilainen. Löydämme tilanteeseesi ja tavoitteisiisi sopivan lähestymistavan.</p>
            </div>
          </ScrollReveal>
          <div className="border-t border-[#DDE1E6]">
            {services.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <ScrollReveal key={service.name} delay={index * 0.06}>
                  <article className="grid grid-cols-1 md:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] gap-y-8 md:gap-y-0 md:gap-x-12 lg:gap-x-16 border-b border-[#DDE1E6] py-12 md:py-[60px]">
                    <div className={`relative isolate self-center before:absolute before:-inset-5 md:before:-inset-8 before:rounded-xl before:bg-[#F0F2F5] before:content-[''] before:-z-10 ${reversed ? 'md:col-start-2' : 'md:col-start-1'} ${[0, 2, 4].includes(index) ? 'md:max-w-[510px]' : index === 3 ? 'md:max-w-[430px]' : ''}`}>
                      <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D8998] mb-4">{service.name}</p>
                      <h3 className="font-cormorant text-[26px] md:text-[30px] text-[#27303E] leading-[1.18] max-w-none text-balance">
                        {index === 3 ? <><span className="block">Kun haluat vahvistaa organisaatiosi</span><span className="block">kulttuuria ja yhteistyötä.</span></> : service.headline}
                      </h3>
                      <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.75] max-w-[470px] mt-5">{service.description}</p>
                      {service.slug === 'strategia-ja-liiketoiminta' ? (
                        <a href="#/palvelut/strategiakonsultointi" className="group mt-7 inline-flex items-center gap-2 font-inter text-[13px] font-semibold text-[#344963] underline underline-offset-4 decoration-[#344963]/25 hover:decoration-[#344963]/70 transition-colors duration-300 cursor-pointer">
                          Tutustu palveluun
                          <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          data-future-href={`/palvelut/${service.slug}`}
                          title="Palvelusivu ei ole käytössä esittelyvaiheessa"
                          className="group mt-7 inline-flex items-center gap-2 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-[#344963] underline underline-offset-4 decoration-[#344963]/25 hover:decoration-[#344963]/70 transition-colors duration-300 cursor-not-allowed"
                        >
                          Tutustu palveluun
                          <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <figure className={`self-center w-full ${reversed ? 'md:col-start-1 md:row-start-1 md:w-[82%]' : 'md:col-start-2'}`}>
                      <img src={service.image} alt={`${service.name}, toimintamallin kaavio`} loading="lazy" width={service.imageWidth} height="357" className="w-full h-auto" />
                      <figcaption className="sr-only">Toimintamallin vaiheet: {service.stages.join(', ')}.</figcaption>
                    </figure>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="osaaminen" className="relative bg-[#27303E] pt-20 md:pt-24 pb-16 md:pb-24 px-6 md:px-12 overflow-hidden scroll-mt-[60px]">
        <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px' }} />
        <div className="relative max-w-[1050px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-14">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF] mb-5">Osaaminen ja kokemus</p>
              <h2 className="font-cormorant text-[28px] md:text-[36px] text-white leading-[1.2]">Asiantuntijuutta kokemuksen kautta.</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-[38%_1fr] gap-9 md:gap-14 items-start">
            <ScrollReveal>
              <div className="relative overflow-hidden rounded-lg mx-auto md:mx-0 max-w-[300px] md:max-w-[85%] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
                <img src="/assets/jaana-juska.png" alt="Jaana Juska" loading="lazy" className="w-full aspect-[4/5] object-cover object-center" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="self-center">
              <div className="md:pt-2">
                <p className="font-inter text-[11px] font-medium text-[#AAB3BF] tracking-[0.12em] uppercase mb-3">Johdon sparraaja ja kehittäjä</p>
                <h3 className="font-cormorant text-[28px] md:text-[32px] text-white mb-6">Jaana Juska</h3>
                <div className="font-inter text-[14px] md:text-[15px] text-white/75 leading-[1.75] max-w-[510px] space-y-4">
                  <p>Toimin yritysten johdon, johtoryhmien ja avainhenkilöiden sparraajana ja kehittäjänä sekä interim change management directorina.</p>
                  <p>Ennen Juska Consultingin perustamista vuonna 2013 työskentelin yli 20 vuotta yritystoiminnan johto- ja kehittämistehtävissä.</p>
                </div>
                <div className="mt-8">
                  <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF]/70 mb-4">Aikaisempi työkokemus</p>
                  <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                    <img src="/assets/mercuri-international-logo.svg" alt="Mercuri International" loading="lazy" width="164" height="46" className="h-[30px] w-auto opacity-70" />
                    <img src="/assets/modern-times-group-logo.svg" alt="Modern Times Group" loading="lazy" width="152" height="66" className="h-[26px] w-auto grayscale invert brightness-200 opacity-70" />
                    <span className="font-inter text-[13px] font-semibold tracking-[0.06em] text-white/70">SBS Finland</span>
                  </div>
                </div>
                <button type="button" disabled data-future-href="/osaaminen/jaana-juska" title="Osaamissivu ei ole käytössä esittelyvaiheessa" className="group inline-flex items-center gap-2 mt-7 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-white/80 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 cursor-not-allowed">Tutustu Jaanaan <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="arvostelut" className="relative bg-[#27303E] pt-16 md:pt-20 pb-20 md:pb-[88px] px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <img src="/assets/juska-testimonials.jpg" alt="" loading="lazy" className="w-full h-full object-cover object-[center_75%] opacity-30" />
          <div className="absolute inset-0 bg-[#27303E]/80" />
        </div>
        <div className="relative max-w-[1100px] mx-auto">
          <ScrollReveal>
            <div className="text-center mb-6">
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF] mb-5">Asiakaspalautteet</p>
              <h2 className="font-cormorant text-[28px] md:text-[34px] text-white leading-[1.35]">Asiakkaiden kertomaa</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="relative">
              <div aria-hidden="true" className="font-cormorant text-[56px] text-[#AAB3BF]/40 leading-[0.8] text-center -mb-1">“</div>
              <motion.div layout transition={{ layout: { duration: 0.35, ease: 'easeOut' } }} className="relative min-h-[220px] sm:min-h-[180px] md:min-h-[150px] py-4 flex items-center justify-center text-center">
                <button type="button" onClick={() => setReviewIndex((reviewIndex - 1 + reviews.length) % reviews.length)} aria-label="Edellinen asiakaspalaute" className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors bg-transparent cursor-pointer"><ChevronLeft size={18} strokeWidth={1.5} /></button>
                <motion.blockquote key={reviewIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: 'easeOut' }} className={`font-cormorant font-normal italic text-white/90 text-balance px-12 md:px-20 mx-auto ${reviewIndex === reviews.length - 1 ? 'text-[19px] md:text-[24px] leading-[1.55] max-w-[900px]' : 'text-[30px] md:text-[38px] leading-[1.3] max-w-[820px]'}`}>
                  {reviews[reviewIndex]}
                </motion.blockquote>
                <button type="button" onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)} aria-label="Seuraava asiakaspalaute" className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-colors bg-transparent cursor-pointer"><ChevronRight size={18} strokeWidth={1.5} /></button>
              </motion.div>
              <div className="flex items-center justify-center gap-2.5 mt-2" aria-label="Asiakaspalautteiden sivutus">
                {reviews.map((review, index) => (
                  <button key={review} type="button" onClick={() => setReviewIndex(index)} aria-label={`Siirry asiakaspalautteeseen ${index + 1}`} aria-current={index === reviewIndex} className={`h-2 rounded-full transition-all duration-300 border-none cursor-pointer ${index === reviewIndex ? 'w-6 bg-white/75' : 'w-2 bg-white/25 hover:bg-white/45'}`} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="interim" className="bg-[#F6F4F1] py-12 md:py-14 px-6 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
              <div>
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Interim management</p>
                <h2 className="font-cormorant text-[30px] md:text-[38px] text-[#27303E] leading-[1.2] mb-5 text-balance">Kun organisaatiosi tarvitsee väliaikaista johtamisosaamista.</h2>
                <p className="font-inter text-[14px] md:text-[16px] text-[#5A6A7A] leading-[1.7] mb-6 max-w-[440px]">Toimin yritysten tukena muutostilanteissa myös interim-muutosjohtajana. Keskustellaan organisaatiosi tilanteesta ja siitä, millaista johtamisosaamista tarvitsette.</p>
                <button type="button" onClick={openContact} className="group inline-flex items-center gap-1.5 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-[#344963] underline underline-offset-4 decoration-[#344963]/25 hover:decoration-[#344963]/70 transition-colors duration-300 cursor-pointer">Kysy lisää palvelusta <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
              </div>
              <div className="relative aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-lg shadow-[0_16px_40px_rgba(39,48,62,0.08)]">
                <img src="/assets/executive-meeting-room.jpg" alt="Rauhallinen ja luottamuksellinen johtamisen neuvottelutila" loading="lazy" className="w-full h-full object-cover object-center" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 px-6 md:px-12">
        <div className="max-w-[1050px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-16">
          <ScrollReveal>
            <div>
              <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Usein kysyttyä</p>
              <h2 className="font-cormorant text-[30px] md:text-[36px] text-[#27303E] leading-[1.2] mb-5">Ennen yhteistyön aloittamista.</h2>
              <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.75] max-w-[320px]">Vastauksia konsultointiin, palveluihimme ja yhteistyön aloittamiseen liittyviin kysymyksiin.</p>
              <button type="button" onClick={openContact} className="group mt-6 inline-flex items-center gap-2 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-[#344963] underline underline-offset-4 decoration-[#344963]/25 hover:decoration-[#344963]/70 transition-colors duration-300 cursor-pointer">Ota yhteyttä <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="border-b border-[#DDE1E6]">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                const buttonId = `faq-question-${index}`;
                const panelId = `faq-answer-${index}`;
                return (
                  <div key={faq.question} className="border-t border-[#DDE1E6]">
                    <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenFaq(isOpen ? null : index)} className="w-full flex items-start justify-between gap-5 py-5 md:py-6 text-left bg-transparent border-none cursor-pointer">
                      <span className="font-inter text-[15px] md:text-[16px] font-medium text-[#27303E] leading-[1.5]">{faq.question}</span>
                      <span className="shrink-0 mt-0.5 text-[#7D8998]" aria-hidden="true">{isOpen ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}</span>
                    </button>
                    <motion.div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!isOpen} initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} className="overflow-hidden">
                      <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.75] pr-8 pb-5 md:pb-6">{faq.answer}</p>
                    </motion.div>
                  </div>
                );
              })}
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
                <button type="button" onClick={openContact} className="inline-flex w-full max-w-[280px] min-h-[56px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[16px] font-semibold tracking-wide cursor-pointer bg-white text-[#27303E] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90">Jätä soittopyyntö</button>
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
