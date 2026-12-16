// Central place for brand + contact details.
export const SITE = {
  name: 'CollegeMedha',
  formerly: 'Ridge Educational Services',
  founded: 2013,
  tagline: 'Creating the future, one student at a time.',
  description:
    'CollegeMedha (formerly Ridge Educational Services) is a trusted college admissions consultancy in India since 2013 — academic planning, admission assistance for Engineering, Pharmacy and Arts colleges, scholarships, counselling and entrance exam support.',
  url: 'https://www.collegemedha.com',
  email: 'info@collegemedha.com', // TODO: confirm (old site used info@ridgeedu.com)
  phone: '+91 999 000 1122',
  phoneHref: '+919990001122',
  whatsapp: '919990001122',
  address: 'Tamil Nadu, India', // TODO: add full office address
  // Form endpoint (e.g. Formspree, Web3Forms). Leave empty to fall back to WhatsApp.
  formEndpoint: '',
  social: {
    facebook: '', // TODO
    instagram: '', // TODO
    linkedin: '', // TODO
  },
  admissionsYear: '2027',
};

export const STATS = [
  { value: '10+', label: 'Years of legacy' },
  { value: '5000+', label: 'Success stories' },
  { value: '14', label: 'Partner institutions' },
  { value: '2024', label: 'Consultant award winner' },
];

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/partners/', label: 'Partners' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
