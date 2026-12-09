export interface OfficeConfig {
  id: 'tunisia' | 'qatar';
  countryCode: 'TN' | 'QA';
  name: { en: string; fr: string; ar: string };
  city: { en: string; fr: string; ar: string };
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  proEmail: string;
  address: { en: string; fr: string; ar: string };
  hours: { en: string; fr: string; ar: string };
  mapsUrl: string;
  services: { en: string[]; fr: string[]; ar: string[] };
  imageKey: string;
  imageAlt: { en: string; fr: string; ar: string };
}

export const SITE = {
  brandName: 'Concorde Events',
  wordmark: 'CONCORDE EVENTS',
  url: 'https://concorde-events.tn', // TODO: confirm final production domain with client
  defaultLocale: 'en' as const,
  locales: ['en', 'fr', 'ar'] as const,

  offices: {
    tunisia: {
      id: 'tunisia',
      countryCode: 'TN',
      name: { en: 'Tunisia', fr: 'Tunisie', ar: 'تونس' },
      city: { en: 'Tunis', fr: 'Tunis', ar: 'تونس العاصمة' }, // TODO: confirm with client
      phone: '+216 71 000 000', // TODO: confirm with client
      phoneDisplay: '+216 71 000 000', // TODO: confirm with client
      whatsappNumber: '21671000000', // TODO: confirm with client
      email: 'tunisia@concorde-events.tn', // TODO: confirm with client
      proEmail: 'pro.tunisia@concorde-events.tn', // TODO: confirm with client
      address: {
        en: 'Charguia II Industrial Zone, 2035 Tunis, Tunisia', // TODO: confirm with client
        fr: 'Zone Industrielle Charguia II, 2035 Tunis, Tunisie', // TODO: confirm with client
        ar: 'المنطقة الصناعية الشرقية 2، 2035 تونس، الجمهورية التونسية', // TODO: confirm with client
      },
      hours: {
        en: 'Mon – Fri: 09:00 – 18:00 · Sat: by appointment', // TODO: confirm with client
        fr: 'Lun – Ven : 09h00 – 18h00 · Sam : sur rendez-vous', // TODO: confirm with client
        ar: 'الإثنين – الجمعة: 09:00 – 18:00 · السبت: بموعد مسبق', // TODO: confirm with client
      },
      mapsUrl: 'https://maps.google.com/?q=Charguia+II+Tunis+Tunisia', // TODO: confirm with client
      services: {
        en: [
          'Full furniture & tableware hire across Tunisia',
          'Wedding, private estate & corporate scenography',
          'In-house workshop, upholstery & nationwide fleet',
        ],
        fr: [
          'Location complète de mobilier et art de la table partout en Tunisie',
          'Scénographie de mariages, domaines privés et galas',
          'Atelier intégré, tapisserie et flotte logistique nationale',
        ],
        ar: [
          'كراء متكامل للأثاث وفنون المائدة في كافة ولايات تونس',
          'سينوغرافيا حفلات الزفاف والاستقبالات الخاصة والفعاليات المهنية',
          'ورشة تنجيد وصيانة وأسطول توصيل وطني خاص',
        ],
      },
      imageKey: 'land-01',
      imageAlt: {
        en: 'Outdoor wedding dining setup in a Tunisian olive grove at golden hour',
        fr: "Dîner de mariage en plein air dans une oliveraie tunisienne à l'heure dorée",
        ar: 'عشاء زفاف في بستان زيتون تونسي عند الساعة الذهبية',
      },
    },
    qatar: {
      id: 'qatar',
      countryCode: 'QA',
      name: { en: 'Qatar', fr: 'Qatar', ar: 'قطر' },
      city: { en: 'Doha', fr: 'Doha', ar: 'الدوحة' }, // TODO: confirm with client
      phone: '+974 4400 0000', // TODO: confirm with client
      phoneDisplay: '+974 4400 0000', // TODO: confirm with client
      whatsappNumber: '97444000000', // TODO: confirm with client
      email: 'qatar@concorde-events.tn', // TODO: confirm with client
      proEmail: 'pro.qatar@concorde-events.tn', // TODO: confirm with client
      address: {
        en: 'West Bay / Doha Warehouse District, Doha, Qatar', // TODO: confirm with client
        fr: 'West Bay / Zone logistique, Doha, Qatar', // TODO: confirm with client
        ar: 'الخليج الغربي / المنطقة اللوجستية، الدوحة، قطر', // TODO: confirm with client
      },
      hours: {
        en: 'Sun – Thu: 09:00 – 18:00 · Sat: by appointment', // TODO: confirm with client
        fr: 'Dim – Jeu : 09h00 – 18h00 · Sam : sur rendez-vous', // TODO: confirm with client
        ar: 'الأحد – الخميس: 09:00 – 18:00 · السبت: بموعد مسبق', // TODO: confirm with client
      },
      mapsUrl: 'https://maps.google.com/?q=Doha+Qatar', // TODO: confirm with client
      services: {
        en: [
          'Curated furniture hire for Doha hotels, villas & majlis',
          'International corporate summits, galas & brand launches',
          'Dedicated local delivery, white-glove setup & bilingual crew',
        ],
        fr: [
          'Location de mobilier pour hôtels, villas et majlis à Doha',
          'Sommets internationaux, galas et lancements de marques',
          'Livraison locale dédiée, mise en place soignée et équipes bilingues',
        ],
        ar: [
          'كراء أثاث فاخر لفنادق وفيلات ومجالس الدوحة',
          'قمم دولية وحفلات عشاء وإطلاق علامات تجارية',
          'توصيل محلي مخصص وتركيب متقن وفرق متعددة اللغات',
        ],
      },
      // TODO(image): Replace land-qatar-01.jpg with bespoke Doha blue-hour skyline terrace photograph when image quota resets
      imageKey: 'land-qatar-01',
      imageAlt: {
        en: 'Evening seaside terrace reception with ivory lounge sofas, brushed brass tables and glowing lanterns',
        fr: 'Réception en terrasse à l’heure bleue avec canapés ivoire, tables en laiton et lanternes',
        ar: 'استقبال مسائي في تراس فاخر بأرائك عاجية وطاولات نحاسية وفوانيس مضيئة',
      },
    },
  } satisfies Record<'tunisia' | 'qatar', OfficeConfig>,

  // General international contact fallback
  email: 'contact@concorde-events.tn', // TODO: confirm with client
  proEmail: 'pro@concorde-events.tn', // TODO: confirm with client
  whatsappNumber: '21671000000', // TODO: confirm with client

  social: {
    instagram: 'https://www.instagram.com/concordeevents.tn/', // TODO: confirm with client
    instagramHandle: '@concordeevents.tn', // TODO: confirm with client
    facebook: 'https://www.facebook.com/concordeevents.tn/', // TODO: confirm with client
  },

  legal: {
    companyName: 'Concorde Events SARL', // TODO: confirm with client
    matriculeFiscal: '0000000/A/M/000', // TODO: confirm with client
    rne: 'B01000002026', // TODO: confirm with client
    hosting: 'Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA', // TODO: confirm with client
  },

  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '', // TODO: confirm with client
};

export type Locale = (typeof SITE.locales)[number];

export function buildWhatsAppUrl(message: string, whatsappNumber = SITE.whatsappNumber): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
