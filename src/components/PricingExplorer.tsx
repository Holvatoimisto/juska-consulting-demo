import { useState } from 'react';
import { motion } from 'framer-motion';

interface ProcessExplorerProps {
  active?: number;
  onChange?: (index: number) => void;
}

const processes = [
  {
    label: 'Toimiva visio',
    title: 'Toimiva visio',
    description: 'Toimiva visio auttaa organisaatiota löytämään yhteisen suunnan muuttuvassa toimintaympäristössä.',
    stages: ['Nykytilakartoitus', 'Määritys', 'Näkökulmien valinta', 'Strategisten tavoitteiden valinta'],
  },
  {
    label: 'Ketterä johtoryhmä',
    title: 'Ketterä johtoryhmä',
    description: 'Ketterä johtoryhmä on yhtenäinen, innostava ja tuloksia aikaansaava menestyksen mahdollistaja.',
    stages: ['Määritys', 'Keskeiset ketterän toiminnan kohtaamispisteet', 'Minä ketterä johtaja', 'Ketterä johtoryhmä', 'Auditointi'],
  },
  {
    label: 'Tuloksekas yhteistyö',
    title: 'Toimiva ja tuloksekas yhteistyö',
    description: 'Organisaatiokulttuurin kehittäminen haluttuun suuntaan tai vallitsevan kulttuurin vahvistaminen.',
    stages: ['Kulttuurimme nyt', 'Tulevaisuuden visio ja mitä se meiltä edellyttää', 'Toimiva ja tuloksekas yhteistyö, mitä se on ja mitä se minulle merkitsee', 'Yhdessä tekemisen ilo'],
  },
  {
    label: 'Palvelumuotoilu',
    title: 'Palvelumuotoilu',
    description: 'Tunnetta ja asiakaskokemusta korostava palvelumuotoilu auttaa muotoilemaan palvelut entistä myyvempään ja helpommin ostettavaan muotoon.',
    stages: ['Asiakasymmärrys', 'Kontaktipisteiden määritys', 'Palvelutuokioiden määritys', 'Palvelupolkujen määritys'],
  },
];

export function PricingExplorer({ active: controlledActive, onChange }: ProcessExplorerProps) {
  const [internalActive, setInternalActive] = useState(0);
  const active = controlledActive ?? internalActive;
  const setActive = onChange ?? setInternalActive;
  const process = processes[active];

  return (
    <div>
      <div role="tablist" aria-label="Konsultoinnin toimintamallit" className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 mb-10 md:mb-12">
        {processes.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={`min-h-[48px] px-3 md:px-4 py-2.5 rounded-lg font-inter text-[12px] md:text-[13px] font-medium leading-[1.4] text-center transition-all duration-300 cursor-pointer border ${index === active ? 'bg-[#344963] text-white border-[#344963] shadow-sm' : 'bg-transparent text-[#344963] border-[#344963]/20 hover:bg-[#344963]/5'}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <motion.div key={active} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }} className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-14 items-start">
        <div>
          <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A6A7A] mb-3">Toimintamalli {String(active + 1).padStart(2, '0')}</p>
          <h3 className="font-cormorant text-[27px] md:text-[32px] text-[#27303E] leading-[1.2] mb-5">{process.title}</h3>
          <p className="font-inter text-[14px] md:text-[15px] text-[#5A6A7A] leading-[1.8]">{process.description}</p>
        </div>
        <ol>
          {process.stages.map((stage, index) => (
            <li key={stage} className="relative flex gap-5 md:gap-6 pb-6 last:pb-0">
              {index < process.stages.length - 1 && <span className="absolute left-[17px] top-[36px] bottom-0 w-px bg-[#AAB3BF]/45" aria-hidden="true" />}
              <span className="relative shrink-0 w-[36px] h-[36px] rounded-full border border-[#AAB3BF]/60 bg-white flex items-center justify-center font-inter text-[11px] font-medium text-[#344963]">{String(index + 1).padStart(2, '0')}</span>
              <span className="pt-[6px] font-inter text-[14px] md:text-[15px] text-[#27303E] leading-[1.55]">{stage}</span>
            </li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}
