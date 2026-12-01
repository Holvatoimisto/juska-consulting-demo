import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactModal } from '@/components/ContactModal';
import { ScrollReveal } from '@/components/ScrollReveal';

const situations = [
  { title: 'Strateginen suunta', description: 'Kun organisaation pitkän aikavälin tavoitteet ja yhteinen tahtotila tarvitsevat kirkastamista.' },
  { title: 'Strategia osaksi arkea', description: 'Kun strategisten tavoitteiden vieminen käytännön johtamiseen ja toimintaan kaipaa selkeyttä.' },
  { title: 'Toiminnan uudistaminen', description: 'Kun muuttuva toimintaympäristö edellyttää uusia johtamisen painopisteitä ja yhteistä suunnitelmaa muutokselle.' },
];

const stages = [
  { title: 'Nykytilakartoitus', description: 'Organisaation nykytilanteen tarkastelu ja strategiatyön lähtökohtien tunnistaminen.' },
  { title: 'Strategiset tavoitteet', description: 'Yhteisen näkemyksen muodostaminen pitkän aikavälin tavoitteista ja tahtotilasta.' },
  { title: 'Johtamisen painopisteet', description: 'Strategian kannalta keskeisten johtamisen painopisteiden tunnistaminen.' },
  { title: 'Johtamisen osa-alueet', description: 'Johtamisen eri osa-alueiden tarkastelu suhteessa strategisiin tavoitteisiin.' },
  { title: 'Johtamisjärjestelmä', description: 'Johtamisen käytäntöjen tarkastelu osana strategian toteuttamista.' },
];

const faqs = [
  { question: 'Mitä strategiakonsultointi tarkoittaa?', answer: 'Strategiakonsultointi tukee yritysten johtoa strategisen suunnan, tavoitteiden ja niiden käytännön toteuttamisen kehittämisessä.' },
  { question: 'Milloin yritys tarvitsee strategiakonsulttia?', answer: 'Ulkopuolinen asiantuntija voi auttaa esimerkiksi organisaation uudistuessa, strategisten tavoitteiden muuttuessa tai silloin, kun strategian toteuttaminen kaipaa selkeyttä.' },
  { question: 'Mitä strategian jalkauttaminen tarkoittaa?', answer: 'Strategian jalkauttamisessa yhteiset tavoitteet yhdistetään organisaation johtamiseen, toimintatapoihin ja käytännön tekemiseen.' },
  { question: 'Kenelle Strategia ja liiketoiminta -palvelu sopii?', answer: 'Palvelu sopii erityisesti yritysten johdolle ja johtoryhmille, jotka haluavat kehittää strategista suuntaansa ja johtamisen käytäntöjä.' },
  { question: 'Miten yhteistyön voi aloittaa?', answer: 'Ota yhteyttä, jotta voimme keskustella organisaatiosi nykytilanteesta, tavoitteista ja mahdollisesta yhteistyöstä.' },
];

export function StrategiakonsultointiPage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const openContact = () => setContactOpen(true);

  return (
    <div className="min-h-[100dvh] font-inter antialiased overflow-x-clip">
      <Helmet>
        <title>Strategiakonsultointi yrityksille | Juska Consulting</title>
        <meta name="description" content="Strategiakonsultointia yritysjohdolle ja johtoryhmille. Kirkasta strateginen suunta, kehitä johtamista ja vie tavoitteet käytäntöön Juska Consultingin tuella." />
      </Helmet>
      <Header onContact={openContact} />

      <main>
        <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-[#27303E]">
          <div className="absolute inset-0" aria-hidden="true">
            <img src="/assets/strategy-meeting-hero.jpg" alt="" className="w-full h-full object-cover object-[58%_center]" />
            <div className="absolute inset-0 bg-[#27303E]/70" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(39,48,62,0.65)_0%,rgba(39,48,62,0.38)_42%,rgba(39,48,62,0)_72%)]" />
          </div>
          <div className="relative z-10 w-full max-w-[1500px] mx-auto px-5 md:px-10 min-[1200px]:pl-28 min-[1200px]:pr-12 pt-[120px] pb-20">
            <div className="max-w-[760px]">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="font-inter text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5CDD7] mb-4">Juska Consulting | Strategia ja liiketoiminta</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="font-cormorant text-[36px] md:text-[46px] lg:text-[52px] font-medium text-white leading-[1.12] md:leading-[1.08] mb-6 max-w-[740px]"><span className="block">Strategiakonsultointi</span><span className="block">tavoitteista toimintaan.</span></motion.h1>
              <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="font-inter text-[14px] md:text-[16px] text-white/80 leading-[1.75] mb-9 max-w-[620px]">Autamme yritysten johtoa kirkastamaan strategista suuntaa ja viemään yhteiset tavoitteet osaksi käytännön johtamista.</motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button type="button" onClick={openContact} className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide cursor-pointer bg-white text-[#27303E] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300">Ota yhteyttä</button>
                <button type="button" onClick={() => document.getElementById('toimintamalli')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex w-full sm:w-auto min-h-[52px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[14px] font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 transition-colors duration-300 cursor-pointer bg-transparent">Tutustu toimintamalliin</button>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 px-6 md:px-12">
          <div className="max-w-[1100px] mx-auto">
            <ScrollReveal>
              <div className="max-w-[760px] mx-auto text-center mb-10 md:mb-12">
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Milloin strategiakonsultointi auttaa?</p>
                <h2 className="font-cormorant text-[30px] md:text-[38px] text-[#27303E] leading-[1.2] mb-6">Kun yhteinen suunta tarvitsee konkreettisen suunnitelman.</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8] max-w-[650px] mx-auto">Strategiakonsultointi tukee yritysten johtoa ja johtoryhmiä tilanteissa, joissa organisaation on löydettävä yhteinen suunta, uudistettava toimintaansa tai vietävä tavoitteensa määrätietoisemmin käytäntöön.</p>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {situations.map((situation, index) => (
                <ScrollReveal key={situation.title} delay={index * 0.08} className="h-full">
                  <div className="h-full rounded-lg bg-[#27303E] p-7 md:p-8">
                    <span className="block w-8 h-px bg-[#AAB3BF]/60 mb-5" aria-hidden="true" />
                    <h3 className="font-cormorant text-[24px] text-[#F8F9FB] leading-[1.25] mb-4 md:whitespace-nowrap">{situation.title}</h3>
                    <p className="font-inter text-[14px] text-[#C5CDD7] leading-[1.75]">{situation.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F6F4F1] py-16 md:py-20 px-6 md:px-12">
          <div className="max-w-[1150px] mx-auto">
            <ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-[6fr_6.5fr] gap-12 md:gap-16 items-center">
                <div>
                  <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Yhteistyön tavoitteet</p>
                  <h2 className="font-cormorant text-[30px] md:text-[38px] text-[#27303E] leading-[1.2] mb-6">Strategisista tavoitteista käytännön johtamiseen.</h2>
                  <div className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8] max-w-[490px] space-y-4">
                    <p>Strategiatyön tavoitteena on rakentaa yhteinen näkemys siitä, mihin organisaatio on menossa ja miten tavoitteet näkyvät sen päivittäisessä toiminnassa.</p>
                    <p>Yhteistyössä tarkastellaan organisaation nykytilannetta, strategisia tavoitteita ja johtamisen painopisteitä.</p>
                  </div>
                  <div className="mt-5 max-w-[490px] rounded-[2px] border-l-2 border-[#344966] bg-[#E7EBEF] px-6 py-6">
                    <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-2">Mitä yhteistyöllä tavoitellaan</p>
                    <ul>
                      {['Yhteinen näkemys organisaation suunnasta.', 'Selkeämmät johtamisen painopisteet.', 'Yhteinen suunnitelma strategian toteuttamiselle.'].map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3 border-b border-[#AAB3BF]/30 last:border-b-0 py-3.5 font-cormorant text-[19px] text-[#27303E] leading-[1.4]">
                          <Check size={15} strokeWidth={1.8} className="shrink-0 mt-1 text-[#344966]" aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[18px] bg-[#E4E5E5]" aria-hidden="true" />
                  <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-[16px] border border-white/70 shadow-[0_20px_50px_rgba(39,48,62,0.10)]">
                    <img src="/assets/strategy-collaboration.jpg" alt="Asiantuntijoiden yhteistyötä strategian suunnittelussa" loading="lazy" className="w-full h-full object-cover object-center saturate-[0.75]" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="toimintamalli" className="bg-white py-16 md:py-20 px-6 md:px-12 scroll-mt-[68px]">
          <div className="max-w-[1000px] mx-auto">
            <ScrollReveal>
              <div className="max-w-[720px] mx-auto text-center mb-10 md:mb-12">
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Toimintamallimme</p>
                <h2 className="font-cormorant text-[30px] md:text-[38px] text-[#27303E] leading-[1.2] mb-5">Viisi näkökulmaa strategian toteuttamiseen.</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8]">Strategia ja liiketoiminta -palvelun toimintamalli yhdistää nykytilanteen tarkastelun, strategiset tavoitteet ja johtamisen käytännöt.</p>
              </div>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-12 md:gap-10 lg:gap-12 items-center">
              <ScrollReveal>
                <img src="/assets/service-strategia-liiketoiminta.png" alt="Strategia ja liiketoiminta -toimintamalli: nykytilakartoitus, strategiset tavoitteet, johtamisen painopisteet, johtamisen osa-alueet ja johtamisjärjestelmä" loading="lazy" width="576" height="357" className="w-full max-w-[440px] h-auto mx-auto" />
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <ol>
                  {stages.map((stage, index) => (
                    <li key={stage.title} className="relative flex gap-5 pb-5 last:pb-0">
                      {index < stages.length - 1 && <span className="absolute left-[17px] top-[36px] bottom-0 w-px bg-[#AAB3BF]/45" aria-hidden="true" />}
                      <span className="relative shrink-0 w-[36px] h-[36px] rounded-full border border-[#AAB3BF]/60 bg-white flex items-center justify-center font-inter text-[11px] font-medium text-[#344966]">{String(index + 1).padStart(2, '0')}</span>
                      <div className="pt-0.5">
                        <h3 className="font-inter text-[15px] font-medium text-[#27303E] leading-[1.5] mb-1.5">{stage.title}</h3>
                        <p className="font-inter text-[14px] text-[#5A6A7A] leading-[1.65]">{stage.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="bg-[#27303E] py-16 md:py-20 px-6 md:px-12">
          <div className="max-w-[950px] mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 md:gap-14 items-center">
            <ScrollReveal>
              <img src="/assets/jaana-juska.png" alt="Strategiakonsultti Jaana Juska" loading="lazy" width="598" height="711" className="w-full max-w-[300px] aspect-[4/5] object-cover rounded-lg mx-auto md:mx-0 shadow-[0_20px_50px_rgba(0,0,0,0.18)]" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <p className="font-inter text-[11px] font-medium text-[#AAB3BF] tracking-[0.12em] uppercase mb-4">Asiantuntijasi</p>
                <h2 className="font-cormorant text-[30px] md:text-[38px] text-white leading-[1.2] mb-6">Jaana Juska</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#C5CDD7] leading-[1.8] max-w-[540px]">Toimin yritysten johdon, johtoryhmien ja avainhenkilöiden sparraajana ja kehittäjänä. Hyödynnän työssäni pitkää kokemustani yritystoiminnan johto- ja kehittämistehtävistä.</p>
                <div className="grid grid-cols-2 gap-5 mt-7 max-w-[420px]">
                  <div><p className="font-cormorant text-[28px] text-white leading-none mb-2">20+</p><p className="font-inter text-[11px] text-[#AAB3BF] leading-[1.6]">Vuotta johto- ja kehittämistehtävissä ennen yrityksen perustamista</p></div>
                  <div><p className="font-cormorant text-[28px] text-white leading-none mb-2">2013</p><p className="font-inter text-[11px] text-[#AAB3BF] leading-[1.6]">Juska Consulting perustettu</p></div>
                </div>
                <button type="button" onClick={openContact} className="group inline-flex items-center gap-2 mt-7 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-white/80 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 cursor-pointer">Ota yhteyttä Jaanaan <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 px-6 md:px-12">
          <div className="max-w-[1050px] mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-16">
            <ScrollReveal>
              <div>
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-5">Usein kysyttyä</p>
                <h2 className="font-cormorant text-[30px] md:text-[36px] text-[#27303E] leading-[1.2] mb-5">Ennen strategiatyön aloittamista.</h2>
                <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.75] max-w-[320px]">Tutustu strategiatyöhön ja yhteistyön aloittamiseen liittyviin kysymyksiin.</p>
                <button type="button" onClick={openContact} className="group mt-6 inline-flex items-center gap-2 bg-transparent border-none p-0 font-inter text-[13px] font-semibold text-[#344966] underline underline-offset-4 decoration-[#344966]/25 hover:decoration-[#344966]/70 transition-colors duration-300 cursor-pointer">Ota yhteyttä <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-0.5" /></button>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="border-b border-[#DDE1E6]">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  const buttonId = `service-faq-question-${index}`;
                  const panelId = `service-faq-answer-${index}`;
                  return (
                    <div key={faq.question} className="border-t border-[#DDE1E6]">
                      <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenFaq(isOpen ? null : index)} className="w-full flex items-start justify-between gap-5 py-5 md:py-6 text-left bg-transparent border-none cursor-pointer">
                        <span className="font-inter text-[15px] md:text-[16px] font-medium text-[#27303E] leading-[1.5]">{faq.question}</span>
                        <span className="shrink-0 mt-0.5 text-[#59697A]" aria-hidden="true">{isOpen ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}</span>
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

        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" style={{ backgroundImage: 'url(/assets/consulting-office.jpg)' }} />
          <div className="absolute inset-0 bg-[#303E50]/85" style={{ backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }} />
          <div className="relative z-10 w-full max-w-[560px] mx-auto px-6 py-20">
            <ScrollReveal>
              <div className="text-center">
                <p className="font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#AAB3BF] mb-5">Aloitetaan keskustelu</p>
                <h2 className="font-cormorant text-[32px] md:text-[40px] text-[#F8F9FB] leading-[1.2] mb-5">Mikä on organisaatiosi seuraava askel?</h2>
                <p className="font-inter text-[15px] text-[#C5CDD7] leading-[1.7] mb-9 max-w-[440px] mx-auto">Keskustellaan strategisista tavoitteistanne ja siitä, miten voimme tukea niiden toteuttamista.</p>
                <button type="button" onClick={openContact} className="inline-flex w-full max-w-[280px] min-h-[56px] items-center justify-center px-8 py-3 rounded-lg font-inter text-[16px] font-semibold tracking-wide cursor-pointer bg-white text-[#27303E] border border-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-[#F3F0EB] hover:shadow-[0_8px_28px_rgba(0,0,0,0.32)] transition-all duration-300">Ota yhteyttä</button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
