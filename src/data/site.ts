// Shared site-wide business facts, used by the homepage template and the
// global Footer so they stay in one place.
export const businessInfo = {
  name: 'VSFysio',
  tagline: 'Fysioterapia ja hieronta',
  fullTagline: 'VSFYSIO — FYSIOTERAPIA JA HIERONTA',
  address: 'Malminkatu 36, 00100 Helsinki',
  phone: '045 857 2450',
  phoneLink: 'tel:+358458572450',
  email: 'info@vsfysio.fi',
  emailLink: 'mailto:info@vsfysio.fi',
  bookingUrl: 'https://varaa.timma.fi/reservation/VSFysio',
  googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=VSFysio+Malminkatu+36+Helsinki',
  googleMapsUrl: 'https://maps.google.com/?q=Malminkatu+36+Helsinki',
  facebookUrl: 'https://www.facebook.com/Valtteri.Saukkonen.TMI/',
  instagramUrl: 'https://www.instagram.com/vsfysio/',
  // Verified via Google Business Profile aggregators (kipuapu.fi, studiomaps.app):
  // 5.0 stars, 35 Google reviews.
  googleRating: '5,0',
  googleReviewCount: '35',
};

// Phone contacts by location, shown in the global Footer. VSFysio has one
// location in Kamppi, Helsinki.
export const locationPhoneContacts = [
  {
    location: 'Helsinki, Kamppi',
    people: [
      { name: 'Valtteri', phone: '045 857 2450', phoneLink: 'tel:+358458572450' },
    ],
  },
];

export const footerColumns = [
  {
    title: 'Palvelut',
    links: [
      { label: 'Fysioterapia', href: 'https://www.vsfysio.fi/palvelut/fysioterapia-helsinki/' },
      { label: 'Urheiluhieronta', href: 'https://www.vsfysio.fi/palvelut/urheiluhieronta-helsinki/' },
      { label: 'Klassinen hieronta', href: 'https://www.vsfysio.fi/palvelut/klassinen-hieronta-helsinki/' },
      { label: 'Purentalihasten hieronta', href: 'https://www.vsfysio.fi/palvelut/purentalihasten-hieronta-helsinki/' },
      { label: 'TMD-fysioterapia', href: 'https://www.vsfysio.fi/palvelut/purentaelimiston-toimintahairioiden-fysioterapia/' },
    ],
  },
  {
    title: 'Yritys',
    links: [
      { label: 'Tutustu tiimiin', href: '/#tiimi' },
      { label: 'Yrityskäynnit', href: 'https://www.vsfysio.fi/yrityskaynti/' },
      { label: 'Hierontalahjakortit', href: 'https://www.vsfysio.fi/hierontalahjakortti/' },
    ],
  },
  {
    title: 'Yhteystiedot',
    links: [
      { label: '045 857 2450', href: 'tel:+358458572450' },
      { label: 'info@vsfysio.fi', href: 'mailto:info@vsfysio.fi' },
      { label: 'Malminkatu 36, 00100 Helsinki', href: 'https://maps.google.com/?q=Malminkatu+36+Helsinki' },
    ],
  },
];

export const footerMeta = {
  paymentMethods: 'Maksutavat: käteinen, kortti, MobilePay, Edenred hierontasaldo, ePassi, Smartum',
  copyright: 'VSFysio. Kaikki oikeudet pidätetään.',
};

// Global header navigation data (shared Header component).
export const navigationInfo = {
  // Authentic circular VS monogram from vsfysio.fi (black on transparent;
  // rendered white in the dark header via CSS invert filter).
  logo: '/assets/vsfysio-logo-round.png',
  backgroundColor: '#1E3A44',
  extraLinks: [
    { label: 'Asiakkaiden kokemuksia', href: '/asiakkaiden-kokemuksia', key: 'reviews' },
    { label: 'Usein kysyttyä', href: '/usein-kysyttya', key: 'faq' },
  ],
  ctaButton: { label: 'Varaa aika', href: 'https://varaa.timma.fi/reservation/VSFysio' },
};
