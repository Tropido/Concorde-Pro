export const SITE = {
  brandName: 'Concorde Events',
  wordmark: 'CONCORDE EVENTS',
  url: 'https://concorde-events.tn', // TODO: confirm with client
  defaultLocale: 'fr' as const,
  locales: ['fr', 'en', 'ar'] as const,

  // Contact & showroom — all placeholder values
  phone: '+216 71 000 000', // TODO: confirm with client
  phoneDisplay: '+216 71 000 000', // TODO: confirm with client
  whatsappNumber: '21671000000', // TODO: confirm with client (international format without +)
  email: 'contact@concorde-events.tn', // TODO: confirm with client
  proEmail: 'pro@concorde-events.tn', // TODO: confirm with client

  address: {
    fr: 'Zone Industrielle Charguia II, 2035 Tunis, Tunisie', // TODO: confirm with client
    en: 'Charguia II Industrial Zone, 2035 Tunis, Tunisia', // TODO: confirm with client
    ar: 'المنطقة الصناعية الشرقية 2، 2035 تونس، الجمهورية التونسية', // TODO: confirm with client
  },
  city: 'Tunis', // TODO: confirm with client
  country: 'TN',
  googleMapsUrl: 'https://maps.google.com/?q=Charguia+II+Tunis+Tunisia', // TODO: confirm with client

  openingHours: {
    fr: 'Lun – Ven : 09h00 – 18h00 · Sam : sur rendez-vous', // TODO: confirm with client
    en: 'Mon – Fri: 09:00 – 18:00 · Sat: by appointment', // TODO: confirm with client
    ar: 'الإثنين – الجمعة: 09:00 – 18:00 · السبت: بموعد مسبق', // TODO: confirm with client
  },

  social: {
    instagram: 'https://www.instagram.com/concordeevents.tn/', // TODO: confirm with client
    instagramHandle: '@concordeevents.tn', // TODO: confirm with client
    facebook: 'https://www.facebook.com/concordeevents.tn/', // TODO: confirm with client
    pinterest: 'https://www.pinterest.com/concordeeventstn/', // TODO: confirm with client
  },

  legal: {
    companyName: 'Concorde Events SARL', // TODO: confirm with client
    matriculeFiscal: '0000000/A/M/000', // TODO: confirm with client
    rne: 'B01000002026', // TODO: confirm with client
    hosting: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA', // TODO: confirm with client
  },

  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '', // TODO: confirm with client (Formspree / Supabase edge function)
};

export type Locale = (typeof SITE.locales)[number];

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
