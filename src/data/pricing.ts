// Centralized pricing data shared by the homepage pricing section and the
// dedicated Hinnasto page. Prices from VSFysio's real price list.
export interface PricingItem {
  duration: string;
  price: string;
  popular?: boolean;
  normalPrice?: string;
  discount?: string;
}

export interface PricingTab {
  key: 'tmd' | 'physio' | 'massage' | 'classic' | 'hotStone' | 'jaw' | 'iastm' | 'giftCards' | 'seriesCards';
  label: string;
  description: string;
  cta?: 'cart';
  shopUrl?: string;
  items: PricingItem[];
}

export const pricingTabs: PricingTab[] = [
  {
    key: 'tmd',
    label: 'Purentaelimistön fysioterapia (TMD)',
    description: 'Purentaelimistön toimintahäiriöiden fysioterapia. Ensikäynnillä tehdään laaja kartoitus ja hoito suunnitellaan yksilöllisesti.',
    items: [
      { duration: '30 min', price: '60' },
      { duration: '45 min', price: '80' },
      { duration: 'Ensikäynti 60 min', price: '80', popular: true },
      { duration: 'Jatkokäynti 60 min', price: '100' },
    ],
  },
  {
    key: 'physio',
    label: 'Fysioterapia',
    description: 'Fysioterapia sisältää laajan kartoituksen ja tutkimisen, manuaalista terapiaa sekä terapeuttista harjoittelua. Ensikäynti kaikkiin fysioterapiapalveluihin 80 € (norm. 100 €).',
    items: [
      { duration: 'Ensikäynti 60 min', price: '80', normalPrice: '100', popular: true },
      { duration: '60 min', price: '100' },
    ],
  },
  {
    key: 'massage',
    label: 'Urheilu- ja klassinen hieronta',
    description: 'Urheilu- ja klassinen hieronta lihaskireyksiin, palautumiseen ja niska-hartiaseudun vaivoihin. Voimakkuus räätälöidään aina tarpeidesi mukaan.',
    items: [
      { duration: 'Pikahuolto 30 min', price: '50' },
      { duration: 'Perushuolto 40 min', price: '60' },
      { duration: '60 min', price: '75', popular: true },
      { duration: '90 min', price: '115' },
    ],
  },
];

// Visual grouping of the pricing category buttons.
export const pricingTabGroups: PricingTab['key'][][] = [
  ['tmd'],
  ['physio'],
  ['massage'],
];
