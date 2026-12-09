export interface ProductFinish {
  id: string;
  label: { en: string; fr: string; ar: string };
  swatch: string;
}

export interface SampleProduct {
  id: string;
  slug: string;
  sample: boolean;
  category:
    | 'seating'
    | 'sofas'
    | 'tables'
    | 'linen'
    | 'tableware'
    | 'lighting'
    | 'decor'
    | 'poufs';
  styles: string[];
  finishFamily: 'gold' | 'velvet' | 'wood' | 'linen' | 'crystal' | 'brass' | 'leather' | 'rattan';
  name: { en: string; fr: string; ar: string };
  description: { en: string; fr: string; ar: string };
  dimensions: string;
  stock: number;
  finishes: ProductFinish[];
  image: string;
  gallery: string[];
  alt: { en: string; fr: string; ar: string };
  related: string[];
  featured?: boolean;
}

export const sampleProducts: SampleProduct[] = [
  // 1. SEATING
  {
    id: 'napoleon-chair-gold',
    slug: 'napoleon-chair-gold',
    sample: true,
    category: 'seating',
    styles: ['royal', 'gala', 'jardin'],
    finishFamily: 'gold',
    name: {
      en: 'Brushed Gold Napoleon Chair',
      fr: 'Chaise Napoléon dorée',
      ar: 'كرسي نابليون ذهبي معتّق',
    },
    description: {
      en: 'A classic banquet silhouette finished in matte brushed gold with a tailored, removable ivory linen seat pad.',
      fr: 'Silhouette emblématique des grands dîners de réception, finition or brossé mat et galette d’assise en lin ivoire déhoussable.',
      ar: 'تصميم كلاسيكي راقٍ لحفلات العشاء الكبرى بتشطيب ذهبي مطفأ ووسادة مقعد من الكتان العاجي.',
    },
    dimensions: 'W 40 × D 42 × H 92 cm (seat 45 cm)',
    stock: 420,
    finishes: [
      { id: 'brushed-gold', label: { en: 'Brushed gold', fr: 'Or brossé', ar: 'ذهبي مطفأ' }, swatch: '#B89B5E' },
      { id: 'champagne', label: { en: 'Champagne', fr: 'Champagne', ar: 'شامبانيا' }, swatch: '#D6C49F' },
      { id: 'patina-ivory', label: { en: 'Patina ivory', fr: 'Ivoire patiné', ar: 'عاجي معتّق' }, swatch: '#EAE4D7' },
    ],
    image: 'product-chaise-napoleon-doree',
    gallery: ['product-chaise-napoleon-doree', 'cat-seating-big', 'style-royal'],
    alt: {
      en: 'Brushed gold Napoleon dining chair with tailored ivory seat cushion',
      fr: 'Chaise Napoléon dorée avec coussin ivoire sur fond crème',
      ar: 'كرسي نابليون ذهبي مع وسادة عاجية على خلفية فاتحة',
    },
    related: ['imperial-timber-table', 'aged-gold-charger-plate', 'five-arm-brass-candelabra'],
  },
  {
    id: 'crystal-ghost-chair',
    slug: 'crystal-ghost-chair',
    sample: true,
    category: 'seating',
    styles: ['minimal', 'plage', 'gala'],
    finishFamily: 'crystal',
    name: {
      en: 'Crystal Ghost Chair',
      fr: 'Chaise Fantôme cristal',
      ar: 'كرسي فانتوم شفاف',
    },
    description: {
      en: 'Sculpted medallion form in optical-grade transparent polycarbonate, preserving daylight and architectural sightlines.',
      fr: 'Ligne médaillon contemporaine en polycarbonate transparent haute clarté. Laisse respirer la lumière et l’architecture du lieu.',
      ar: 'خطوط عصرية من البوليكربونات الشفاف عالي النقاء يسمح بمرور الضوء وإبراز هندسة المكان.',
    },
    dimensions: 'W 54 × D 55 × H 94 cm (seat 47 cm)',
    stock: 300,
    finishes: [
      { id: 'clear-crystal', label: { en: 'Clear crystal', fr: 'Transparent cristal', ar: 'شفاف كريستالي' }, swatch: '#E7E9EC' },
      { id: 'light-smoke', label: { en: 'Light smoke', fr: 'Fumé léger', ar: 'دخاني خفيف' }, swatch: '#9A9B9E' },
    ],
    image: 'product-chaise-fantome-cristal',
    gallery: ['product-chaise-fantome-cristal', 'hero-04', 'style-minimal'],
    alt: {
      en: 'Transparent polycarbonate ghost armchair on warm ivory backdrop',
      fr: 'Chaise Fantôme transparente en polycarbonate sur fond ivoire',
      ar: 'كرسي شفاف من البوليكربونات على خلفية عاجية',
    },
    related: ['imperial-timber-table', 'washed-ivory-linen-tablecloth', 'crystal-stemware-suite'],
  },
  {
    id: 'medallion-armchair-olive',
    slug: 'medallion-armchair-olive',
    sample: true,
    category: 'seating',
    styles: ['jardin', 'gala', 'royal'],
    finishFamily: 'velvet',
    featured: true,
    name: {
      en: 'Olive Velvet Medallion Armchair',
      fr: 'Fauteuil Médaillon velours olive',
      ar: 'كرسي ميداليون بمخمل الزيتون',
    },
    description: {
      en: 'Our signature silhouette: carved patina Louis XVI hardwood frame upholstered in deep olive velvet in our own workshop.',
      fr: 'Notre pièce signature : structure Louis XVI en bois sculpté patiné et velours ras vert olive profond, confectionné dans notre atelier.',
      ar: 'قطعتنا الأيقونية: هيكل خشبي منحوت بطراز لويس السادس عشر وتنجيد فاخر بمخمل الزيتون العميق من ورشتنا.',
    },
    dimensions: 'W 62 × D 58 × H 96 cm (seat 46 cm)',
    stock: 160,
    finishes: [
      { id: 'olive-velvet', label: { en: 'Olive velvet', fr: 'Velours olive', ar: 'مخمل زيتوني' }, swatch: '#4B5035' },
      { id: 'ivory-velvet', label: { en: 'Ivory velvet', fr: 'Velours ivoire', ar: 'مخمل عاجي' }, swatch: '#E8E1D3' },
      { id: 'terracotta-velvet', label: { en: 'Terracotta velvet', fr: 'Velours terracotta', ar: 'مخمل طيني' }, swatch: '#9E533B' },
    ],
    image: 'product-fauteuil-medaillon-olive',
    gallery: ['product-fauteuil-medaillon-olive', 'service-location', 'land-09'],
    alt: {
      en: 'Olive velvet Medallion armchair with patina timber frame on ivory backdrop',
      fr: 'Fauteuil Médaillon en velours olive et bois patiné sur fond ivoire',
      ar: 'كرسي ميداليون بمخمل أخضر زيتوني وإطار خشبي معتّق',
    },
    related: ['chesterfield-sofa-olive', 'imperial-timber-table', 'olive-linen-napkin-brass-ring'],
  },

  // 2. SOFAS & LOUNGES
  {
    id: 'chesterfield-sofa-olive',
    slug: 'chesterfield-sofa-olive',
    sample: true,
    category: 'sofas',
    styles: ['gala', 'royal', 'oriental'],
    finishFamily: 'velvet',
    name: {
      en: 'Olive Velvet Chesterfield Sofa',
      fr: 'Canapé Chesterfield velours olive',
      ar: 'أريكة تشيسترفيلد بمخمل الزيتون',
    },
    description: {
      en: 'Hand-tufted three-seat sofa in matte deep olive velvet, tailored to anchor evening reception lounges and VIP corners.',
      fr: 'Canapé trois places capitonné main en velours mat vert olive. Idéal pour structurer un salon d’honneur ou un espace VIP feutré.',
      ar: 'أريكة فاخرة لثلاثة أشخاص مبطنة يدوياً بمخمل الزيتون العميق لصالونات الاستقبال وكبار الضيوف.',
    },
    dimensions: 'W 215 × D 92 × H 76 cm',
    stock: 18,
    finishes: [
      { id: 'olive-velvet', label: { en: 'Olive velvet', fr: 'Velours olive', ar: 'مخمل زيتوني' }, swatch: '#4B5035' },
      { id: 'plum-velvet', label: { en: 'Plum velvet', fr: 'Velours prune', ar: 'مخمل برقوقي' }, swatch: '#4C2A3B' },
      { id: 'sand-velvet', label: { en: 'Sand velvet', fr: 'Velours sable', ar: 'مخمل رملي' }, swatch: '#C9B99F' },
    ],
    image: 'product-canape-chesterfield-olive',
    gallery: ['product-canape-chesterfield-olive', 'service-location', 'cat-sofas-big'],
    alt: {
      en: 'Deep olive velvet three-seat Chesterfield sofa',
      fr: 'Canapé Chesterfield trois places en velours olive profond',
      ar: 'أريكة تشيسترفيلد ثلاثية المقاعد بمخمل أخضر زيتوني',
    },
    related: ['medallion-armchair-olive', 'stitched-cognac-leather-pouf', 'pierced-brass-lantern'],
  },
  {
    id: 'curved-sofa-terracotta',
    slug: 'curved-sofa-terracotta',
    sample: true,
    category: 'sofas',
    styles: ['boheme', 'plage', 'minimal'],
    finishFamily: 'velvet',
    name: {
      en: 'Curved Terracotta Velvet Sofa',
      fr: 'Canapé courbe velours terracotta',
      ar: 'أريكة منحنية بمخمل التراكوتا',
    },
    description: {
      en: 'Organic curved profile resting on slender brushed brass legs, built for fluid conversation lounges indoors or on terraces.',
      fr: 'Ligne organique enveloppante sur piètement fin en laiton brossé. Crée des alcôves de conversation fluides en extérieur ou sous tente.',
      ar: 'تصميم منحنٍ انسيابي على أرجل نحاسية رفيعة لخلق مساحات جلسات راقية ومتناغمة.',
    },
    dimensions: 'W 230 × D 95 × H 78 cm',
    stock: 12,
    finishes: [
      { id: 'terracotta', label: { en: 'Terracotta velvet', fr: 'Velours terracotta', ar: 'مخمل تراكوتا' }, swatch: '#9E533B' },
      { id: 'ivory-linen', label: { en: 'Ivory linen', fr: 'Lin naturel ivoire', ar: 'كتان عاجي' }, swatch: '#EFEAE0' },
    ],
    image: 'product-canape-courbe-terracotta',
    gallery: ['product-canape-courbe-terracotta', 'cat-sofas-big', 'land-02'],
    alt: {
      en: 'Curved terracotta velvet lounge sofa with slender brass legs',
      fr: 'Canapé courbe en velours terracotta sur piètement laiton',
      ar: 'أريكة منحنية بمخمل التراكوتا وأرجل نحاسية',
    },
    related: ['rattan-peacock-chair', 'handwoven-berber-wool-rug', 'sculptural-stoneware-vase'],
  },
  {
    id: 'rattan-peacock-chair',
    slug: 'rattan-peacock-chair',
    sample: true,
    category: 'sofas',
    styles: ['boheme', 'jardin', 'plage'],
    finishFamily: 'rattan',
    name: {
      en: 'Natural Rattan Peacock Chair',
      fr: 'Fauteuil Paon en rotin naturel',
      ar: 'كرسي الطاووس من الخيزران الطبيعي',
    },
    description: {
      en: 'Handwoven natural rattan statement armchair paired with a tailored terracotta velvet or raw linen cushion.',
      fr: 'Tressage artisanal ajouré en rotin naturel, accompagné d’un coussin sur mesure en velours terracotta ou lin écru.',
      ar: 'تضفير يدوي تقليدي من الخيزران الطبيعي مزوّد بوسادة مصممة خصيصاً من المخمل أو الكتان.',
    },
    dimensions: 'W 104 × D 72 × H 148 cm',
    stock: 14,
    finishes: [
      { id: 'rattan-terracotta', label: { en: 'Rattan & terracotta', fr: 'Rotin & terracotta', ar: 'خيزران وتراكوتا' }, swatch: '#B37A4C' },
      { id: 'rattan-ecru', label: { en: 'Rattan & ecru linen', fr: 'Rotin & lin écru', ar: 'خيزران وكتان طبيعي' }, swatch: '#D5C2A3' },
    ],
    image: 'product-fauteuil-paon-rotin',
    gallery: ['product-fauteuil-paon-rotin', 'hero-03', 'land-03'],
    alt: {
      en: 'Handwoven rattan peacock armchair with terracotta velvet cushion',
      fr: 'Fauteuil Paon en rotin tressé avec coussin terracotta',
      ar: 'كرسي الطاووس من الخيزران المجدول مع وسادة تراكوتا',
    },
    related: ['stitched-cognac-leather-pouf', 'handwoven-berber-wool-rug', 'brushed-brass-ceremony-arch'],
  },

  // 3. TABLES
  {
    id: 'imperial-timber-table',
    slug: 'imperial-timber-table',
    sample: true,
    category: 'tables',
    styles: ['jardin', 'boheme', 'minimal'],
    finishFamily: 'wood',
    name: {
      en: 'Solid Timber Imperial Banquet Table',
      fr: 'Table impériale en bois massif',
      ar: 'مائدة إمبراطورية من الخشب الطبيعي',
    },
    description: {
      en: 'Patina oak banquet table built to join seamlessly into long sweeping dining runs, styled bare or with a washed linen runner.',
      fr: 'Grande table rectangulaire en chêne patiné pouvant s’assembler en longues tablées continues. Conçue pour rester nue ou habillée d’un chemin de lin.',
      ar: 'مائدة مستطيلة فاخرة من خشب البلوط المعتّق قابلة للوصل لتشكيل موائد ممتدة، مثالية عارية أو مع مفرش كتان.',
    },
    dimensions: 'L 280 × W 105 × H 76 cm (8–10 guests)',
    stock: 48,
    finishes: [
      { id: 'honey-oak', label: { en: 'Patina honey oak', fr: 'Chêne miel patiné', ar: 'بلوط عسلي معتّق' }, swatch: '#9D7B54' },
      { id: 'smoked-walnut', label: { en: 'Smoked walnut', fr: 'Noyer fumé', ar: 'جوز مدخّن' }, swatch: '#594537' },
    ],
    image: 'product-table-imperiale-bois',
    gallery: ['product-table-imperiale-bois', 'land-01', 'hero-04'],
    alt: {
      en: 'Rectangular solid timber imperial dining table',
      fr: 'Table impériale rectangulaire en bois massif patiné',
      ar: 'مائدة إمبراطورية مستطيلة من الخشب الطبيعي',
    },
    related: ['napoleon-chair-gold', 'sage-linen-table-runner', 'five-arm-brass-candelabra'],
  },
  {
    id: 'round-banquet-table-180',
    slug: 'round-banquet-table-180',
    sample: true,
    category: 'tables',
    styles: ['royal', 'gala', 'minimal'],
    finishFamily: 'linen',
    name: {
      en: '180 cm Round Banquet Table',
      fr: 'Table ronde de réception 180 cm',
      ar: 'مائدة استقبال دائرية 180 سم',
    },
    description: {
      en: 'Generous round gala dining table comfortably seating ten guests with a crisp floor-length linen drape.',
      fr: 'Table de dîner ronde de grand diamètre accueillant confortablement 10 convives avec un retombé de nappe jusqu’au sol.',
      ar: 'مائدة عشاء دائرية واسعة تتسع لعشرة ضيوف براحة تامة مع مفرش ينسدل حتى الأرض.',
    },
    dimensions: 'Ø 180 × H 76 cm (10 guests)',
    stock: 90,
    finishes: [
      { id: 'bare-top', label: { en: 'Bare top (for linen)', fr: 'Plateau nu (à napper)', ar: 'سطح جاهز للمفرش' }, swatch: '#C9B596' },
      { id: 'dressed-ivory', label: { en: 'Dressed ivory linen', fr: 'Habillée lin ivoire', ar: 'مكسوّة بكتان عاجي' }, swatch: '#F3F0EA' },
    ],
    image: 'product-table-ronde-180',
    gallery: ['product-table-ronde-180', 'land-04', 'style-royal'],
    alt: {
      en: '180 cm round reception dining table dressed in floor-length ivory linen',
      fr: 'Table ronde 180 cm habillée d’une nappe en lin ivoire tombant au sol',
      ar: 'مائدة دائرية بقطر 180 سم مغطاة بمفرش كتان عاجي طويل',
    },
    related: ['washed-ivory-linen-tablecloth', 'napoleon-chair-gold', 'empire-crystal-chandelier'],
  },
  {
    id: 'cocktail-high-table-ivory',
    slug: 'cocktail-high-table-ivory',
    sample: true,
    category: 'tables',
    styles: ['gala', 'plage', 'minimal', 'jardin'],
    finishFamily: 'linen',
    name: {
      en: 'Cocktail High-Top Table',
      fr: 'Mange-debout de cocktail',
      ar: 'طاولة كوكتيل عالية',
    },
    description: {
      en: 'Weighted cocktail table for garden drinks and evening receptions, finished in draped ivory linen or dark timber and brass.',
      fr: 'Table haute stable pour cocktails d’accueil et réceptions en extérieur, proposée avec housse en lin drapé ivoire ou plateau bois et laiton.',
      ar: 'طاولة كوكتيل متينة لحفلات الاستقبال والحدائق، متوفرة بغطاء كتان عاجي منسدل أو سطح خشبي ونحاسي.',
    },
    dimensions: 'Ø 80 × H 110 cm',
    stock: 75,
    finishes: [
      { id: 'draped-ivory', label: { en: 'Draped ivory linen', fr: 'Lin drapé ivoire', ar: 'كتان عاجي منسدل' }, swatch: '#F0ECE3' },
      { id: 'wood-brass', label: { en: 'Dark wood & brass', fr: 'Bois foncé & laiton', ar: 'خشب داكن ونحاس' }, swatch: '#4A3C31' },
    ],
    image: 'product-mange-debout-ivoire',
    gallery: ['product-mange-debout-ivoire', 'land-05', 'land-02'],
    alt: {
      en: 'Tall cocktail reception table dressed in draped ivory linen',
      fr: 'Mange-debout de cocktail habillé de lin ivoire',
      ar: 'طاولة كوكتيل عالية مكسوّة بالكتان العاجي',
    },
    related: ['crystal-stemware-suite', 'sculptural-stoneware-vase', 'pierced-brass-lantern'],
  },

  // 4. TABLE LINEN
  {
    id: 'washed-ivory-linen-tablecloth',
    slug: 'washed-ivory-linen-tablecloth',
    sample: true,
    category: 'linen',
    styles: ['minimal', 'royal', 'jardin', 'plage'],
    finishFamily: 'linen',
    name: {
      en: 'Washed Ivory Linen Tablecloth',
      fr: 'Nappe en lin lavé ivoire',
      ar: 'مفرش مائدة من الكتان العاجي المغسول',
    },
    description: {
      en: 'Heavyweight 260 gsm matte washed linen with an effortless floor-length fall, steamed and delivered on hangers.',
      fr: 'Lin lourd 260 g/m² au tombé souple et mat, repassé et préparé sur cintre dans notre blanchisserie dédiée.',
      ar: 'كتان فاخر ثقيل بانسيابية طبيعية مطفأة، يُكوى ويُجهَّز بعناية قبل كل مناسبة.',
    },
    dimensions: 'Ø 330 cm (round) or 360 × 180 cm',
    stock: 140,
    finishes: [
      { id: 'warm-ivory', label: { en: 'Warm ivory', fr: 'Ivoire chaud', ar: 'عاجي دافئ' }, swatch: '#F3F0EA' },
      { id: 'chalk-white', label: { en: 'Chalk white', fr: 'Blanc craie', ar: 'أبيض طباشيري' }, swatch: '#FAF9F6' },
      { id: 'natural-sand', label: { en: 'Natural sand', fr: 'Sable naturel', ar: 'رملي طبيعي' }, swatch: '#D6CBB8' },
    ],
    image: 'product-nappe-lin-ivoire',
    gallery: ['product-nappe-lin-ivoire', 'cat-linen-big', 'hero-02'],
    alt: {
      en: 'Folded heavyweight washed ivory linen tablecloth showing woven grain',
      fr: 'Nappe en lin lavé ivoire pliée montrant sa texture tissée',
      ar: 'مفرش مائدة من الكتان العاجي المطوي يبرز نسيجه الطبيعي',
    },
    related: ['round-banquet-table-180', 'sage-linen-table-runner', 'olive-linen-napkin-brass-ring'],
  },
  {
    id: 'sage-linen-table-runner',
    slug: 'sage-linen-table-runner',
    sample: true,
    category: 'linen',
    styles: ['jardin', 'boheme', 'plage'],
    finishFamily: 'linen',
    name: {
      en: 'Sage Linen Gauze Table Runner',
      fr: 'Chemin de table en gaze de lin sauge',
      ar: 'شريط مائدة من شاش الكتان المريمي',
    },
    description: {
      en: 'Airy linen gauze dyed in soft sage green with hand-frayed edges, designed to soften bare solid-wood tables.',
      fr: 'Gaze de lin aérienne teinte en vert sauge doux, ourlets effilochés main pour accompagner les tables en bois brut.',
      ar: 'شاش كتان خفيف بلون أخضر مريمي هادئ وحواف مشغولة يدوياً لمرافقة الموائد الخشبية.',
    },
    dimensions: 'L 420 × W 55 cm',
    stock: 110,
    finishes: [
      { id: 'sage-green', label: { en: 'Sage green', fr: 'Vert sauge', ar: 'أخضر مريمي' }, swatch: '#98A18D' },
      { id: 'soft-clay', label: { en: 'Soft clay', fr: 'Argile douce', ar: 'طيني فاتح' }, swatch: '#C28A73' },
      { id: 'ecru', label: { en: 'Ecru', fr: 'Écru', ar: 'بيج طبيعي' }, swatch: '#E5DDD0' },
    ],
    image: 'product-chemin-table-sauge',
    gallery: ['product-chemin-table-sauge', 'hero-02', 'land-01'],
    alt: {
      en: 'Draped sage-green linen gauze table runner',
      fr: 'Chemin de table en gaze de lin vert sauge drapé',
      ar: 'شريط مائدة من شاش الكتان الأخضر المريمي',
    },
    related: ['imperial-timber-table', 'olive-linen-napkin-brass-ring', 'aged-gold-charger-plate'],
  },
  {
    id: 'olive-linen-napkin-brass-ring',
    slug: 'olive-linen-napkin-brass-ring',
    sample: true,
    category: 'linen',
    styles: ['jardin', 'gala', 'royal', 'boheme'],
    finishFamily: 'linen',
    name: {
      en: 'Olive Linen Napkin & Brass Ring',
      fr: 'Serviette en lin olive & anneau laiton',
      ar: 'منديل كتان زيتوني مع حلقة نحاسية',
    },
    description: {
      en: 'Generous 50 × 50 cm washed olive linen napkin supplied with a brushed brass ring or styled simply with an olive sprig.',
      fr: 'Serviette carrée généreuse 50 × 50 cm en lin lavé vert olive, livrée avec son anneau cylindrique en laiton brossé ou prête à être nouée d’un brin d’olivier.',
      ar: 'منديل مائدة فاخر من الكتان الزيتوني المغسول بمقاس 50×50 سم مع حلقة من النحاس المصقول.',
    },
    dimensions: '50 × 50 cm',
    stock: 600,
    finishes: [
      { id: 'olive-linen', label: { en: 'Olive linen', fr: 'Lin olive', ar: 'كتان زيتوني' }, swatch: '#596042' },
      { id: 'ivory-linen', label: { en: 'Ivory linen', fr: 'Lin ivoire', ar: 'كتان عاجي' }, swatch: '#F0ECE3' },
      { id: 'terracotta-linen', label: { en: 'Terracotta linen', fr: 'Lin terracotta', ar: 'كتان تراكوتا' }, swatch: '#A35C44' },
    ],
    image: 'product-serviette-lin-olive',
    gallery: ['product-serviette-lin-olive', 'hero-02', 'cat-linen-big'],
    alt: {
      en: 'Washed olive linen napkin threaded through a brushed brass ring',
      fr: 'Serviette en lin vert olive glissée dans un anneau en laiton brossé',
      ar: 'منديل كتان أخضر زيتوني داخل حلقة نحاسية',
    },
    related: ['aged-gold-charger-plate', 'brushed-brass-cutlery-set', 'washed-ivory-linen-tablecloth'],
  },

  // 5. TABLEWARE
  {
    id: 'aged-gold-charger-plate',
    slug: 'aged-gold-charger-plate',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'jardin', 'oriental'],
    finishFamily: 'gold',
    name: {
      en: 'Aged-Gold Charger Plate',
      fr: 'Assiette de présentation or vieilli',
      ar: 'طبق تقديم بلمسة الذهب المعتّق',
    },
    description: {
      en: 'Finely beaded aged-gold charger plate that frames crisp white porcelain or handmade stoneware with understated warmth.',
      fr: 'Sous-assiette en métal finition or vieilli finement perlé. Rehausse la porcelaine blanche ou le grès artisanal sans brillance excessive.',
      ar: 'طبق تقديم فاخر بحافة مطرزة بلون الذهب المعتّق يبرز جمال الخزف الأبيض بأناقة هادئة.',
    },
    dimensions: 'Ø 33 cm',
    stock: 500,
    finishes: [
      { id: 'aged-gold', label: { en: 'Aged gold', fr: 'Or vieilli', ar: 'ذهب معتّق' }, swatch: '#B39356' },
      { id: 'gold-rimmed-glass', label: { en: 'Gold-rimmed glass', fr: 'Verre filet or', ar: 'زجاج بحافة ذهبية' }, swatch: '#DFD2B5' },
    ],
    image: 'product-assiette-presentation-doree',
    gallery: ['product-assiette-presentation-doree', 'hero-02', 'style-royal'],
    alt: {
      en: 'Round aged-gold beaded charger plate on ivory backdrop',
      fr: 'Assiette de présentation en or vieilli avec bord perlé',
      ar: 'طبق تقديم بلون الذهب المعتّق بحافة دقيقة',
    },
    related: ['crystal-stemware-suite', 'brushed-brass-cutlery-set', 'olive-linen-napkin-brass-ring'],
  },
  {
    id: 'crystal-stemware-suite',
    slug: 'crystal-stemware-suite',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'minimal', 'jardin'],
    finishFamily: 'crystal',
    name: {
      en: 'Hand-Blown Crystal Stemware Suite',
      fr: 'Verre à pied en cristal soufflé',
      ar: 'كؤوس كريستال منفوخة يدوياً',
    },
    description: {
      en: 'Coordinated fine crystal suite — water goblet, wine glass and champagne coupe — delivered polished in fitted transport racks.',
      fr: 'Collection coordonnée en cristallin ultra-fin : verre à eau, verre à vin et coupe à champagne, livrés polis en casiers dédiés.',
      ar: 'طقم متكامل من الكريستال الرفيع للماء والعصائر وكؤوس الاحتفال، يُسلَّم مصقولاً وجاهزاً للاستعمال.',
    },
    dimensions: 'H 21–24 cm (water / wine / coupe)',
    stock: 800,
    finishes: [
      { id: 'clear-crystal', label: { en: 'Clear crystal', fr: 'Cristal clair', ar: 'كريستال شفاف' }, swatch: '#E9ECEF' },
      { id: 'gold-rim', label: { en: 'Gold-rim crystal', fr: 'Cristal filet or', ar: 'كريستال بحافة ذهبية' }, swatch: '#D7C497' },
    ],
    image: 'product-verre-pied-cristal',
    gallery: ['product-verre-pied-cristal', 'hero-02', 'cat-tableware-big'],
    alt: {
      en: 'Matched trio of hand-blown crystal stemware glasses',
      fr: 'Trio de verres à pied en cristal soufflé sur fond ivoire',
      ar: 'ثلاثة كؤوس كريستال فاخرة على خلفية عاجية',
    },
    related: ['aged-gold-charger-plate', 'brushed-brass-cutlery-set', 'washed-ivory-linen-tablecloth'],
  },
  {
    id: 'brushed-brass-cutlery-set',
    slug: 'brushed-brass-cutlery-set',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'jardin', 'boheme'],
    finishFamily: 'brass',
    name: {
      en: 'Brushed Brass Cutlery Set (4-Piece)',
      fr: 'Couverts en laiton brossé (4 pièces)',
      ar: 'طقم أدوات مائدة من النحاس المصقول (4 قطع)',
    },
    description: {
      en: 'Slender contemporary stainless steel flatware in satin brass PVD, balanced in hand with a soft warm sheen by candlelight.',
      fr: 'Ligne effilée contemporaine en acier inoxydable PVD laiton satiné. Prise en main équilibrée et reflet chaud à la bougie.',
      ar: 'أدوات مائدة بتصميم انسيابي عصري وتشطيب نحاسي مطفأ يعكس دفء الشموع على المائدة.',
    },
    dimensions: 'Fork, knife, tablespoon, dessert spoon',
    stock: 550,
    finishes: [
      { id: 'satin-brass', label: { en: 'Satin brass', fr: 'Laiton satiné', ar: 'نحاس ساتان' }, swatch: '#B89B5E' },
      { id: 'brushed-silver', label: { en: 'Brushed steel', fr: 'Acier brossé', ar: 'فضي مصقول' }, swatch: '#BFC2C5' },
    ],
    image: 'product-menagere-laiton-brosse',
    gallery: ['product-menagere-laiton-brosse', 'hero-02', 'cat-tableware-big'],
    alt: {
      en: 'Four-piece satin brushed brass cutlery set laid on ivory surface',
      fr: 'Service de quatre couverts en laiton brossé alignés sur fond ivoire',
      ar: 'طقم أدوات مائدة من أربع قطع باللون النحاسي المصقول',
    },
    related: ['aged-gold-charger-plate', 'crystal-stemware-suite', 'olive-linen-napkin-brass-ring'],
  },

  // 6. LIGHTING
  {
    id: 'five-arm-brass-candelabra',
    slug: 'five-arm-brass-candelabra',
    sample: true,
    category: 'lighting',
    styles: ['royal', 'gala', 'jardin'],
    finishFamily: 'brass',
    name: {
      en: 'Five-Arm Aged Brass Candelabra',
      fr: 'Candélabre en laiton à 5 branches',
      ar: 'شمعدان نحاسي بخمس أذرع',
    },
    description: {
      en: 'Sculptural solid aged-brass candelabra lifting tall ivory taper candles gracefully above eye level across banquet tables.',
      fr: 'Candélabre sculptural en laiton massif patiné, pensé pour porter de hautes bougies cierges ivoire au-dessus du regard des convives.',
      ar: 'شمعدان منحوت من النحاس المعتّق يحمل خمس شموع طويلة فوق مستوى النظر ليضفي دفئاً ملكياً على المائدة.',
    },
    dimensions: 'Ø 38 × H 75 cm',
    stock: 64,
    finishes: [
      { id: 'aged-brass', label: { en: 'Aged brass', fr: 'Laiton vieilli', ar: 'نحاس معتّق' }, swatch: '#9E824B' },
      { id: 'champagne-gold', label: { en: 'Champagne gold', fr: 'Or champagne', ar: 'ذهبي شامبانيا' }, swatch: '#CDB88E' },
    ],
    image: 'product-candelabre-laiton-5-branches',
    gallery: ['product-candelabre-laiton-5-branches', 'style-royal', 'hero-02'],
    alt: {
      en: 'Five-arm aged brass candelabra with tall ivory taper candles',
      fr: 'Candélabre en laiton vieilli à cinq branches avec bougies ivoire',
      ar: 'شمعدان نحاسي معتّق بخمس أذرع مع شموع عاجية',
    },
    related: ['empire-crystal-chandelier', 'imperial-timber-table', 'aged-gold-charger-plate'],
  },
  {
    id: 'empire-crystal-chandelier',
    slug: 'empire-crystal-chandelier',
    sample: true,
    category: 'lighting',
    styles: ['royal', 'gala'],
    finishFamily: 'crystal',
    name: {
      en: 'Empire Crystal Chandelier',
      fr: 'Lustre en cristal Empire',
      ar: 'ثريا كريستال إمباير',
    },
    description: {
      en: 'Cut-crystal chandelier ringed in antique brass for ballrooms and grand marquees, rigged exclusively by our technical crew.',
      fr: 'Suspension majestueuse en pampilles de cristal taillé et cerclage laiton antique. Installation et raccordement assurés par nos techniciens.',
      ar: 'ثريا فاخرة من الكريستال المصقول بإطار نحاسي عتيق، يتولى فريقنا التقني تعليقها وتوصيلها بالكامل.',
    },
    dimensions: 'Ø 80 × H 105 cm (24 kg)',
    stock: 16,
    finishes: [
      { id: 'antique-brass', label: { en: 'Antique brass & crystal', fr: 'Laiton antique & cristal', ar: 'نحاس عتيق وكريستال' }, swatch: '#B39864' },
    ],
    image: 'product-lustre-cristal-empire',
    gallery: ['product-lustre-cristal-empire', 'style-royal', 'land-04'],
    alt: {
      en: 'Empire crystal and antique brass chandelier',
      fr: 'Lustre Empire en cristal taillé et laiton antique',
      ar: 'ثريا إمباير من الكريستال والنحاس العتيق',
    },
    related: ['five-arm-brass-candelabra', 'napoleon-chair-gold', 'round-banquet-table-180'],
  },
  {
    id: 'pierced-brass-lantern',
    slug: 'pierced-brass-lantern',
    sample: true,
    category: 'lighting',
    styles: ['oriental', 'henne', 'jardin', 'boheme'],
    finishFamily: 'brass',
    name: {
      en: 'Hand-Pierced Brass Lantern',
      fr: 'Lanterne en laiton ajouré',
      ar: 'فانوس نحاسي مخرّم تقليدي',
    },
    description: {
      en: 'Artisan hand-pierced brass lantern casting warm geometric lacework across courtyard walls, terraces and majlis lounges.',
      fr: 'Travail artisanal en laiton ciselé à la main : projette une dentelle de lumière chaude le long des allées, terrasses et riads.',
      ar: 'حرفية أصيلة في النحاس المخرّم يدوياً تنثر ظلالاً دافئة في الممرات والرياض والتراسات.',
    },
    dimensions: 'W 26 × D 26 × H 58 cm',
    stock: 120,
    finishes: [
      { id: 'patina-brass', label: { en: 'Patina brass', fr: 'Laiton patiné', ar: 'نحاس معتّق' }, swatch: '#9A7C46' },
      { id: 'dark-bronze', label: { en: 'Dark bronze', fr: 'Bronze foncé', ar: 'برونز داكن' }, swatch: '#5A4A3A' },
    ],
    image: 'product-lanterne-laiton-ajoure',
    gallery: ['product-lanterne-laiton-ajoure', 'hero-05', 'land-06'],
    alt: {
      en: 'Artisan pierced brass lantern glowing with a pillar candle',
      fr: 'Lanterne artisanale en laiton ajouré avec bougie allumée',
      ar: 'فانوس نحاسي مخرّم بداخله شمعة مضيئة',
    },
    related: ['low-oriental-lounge-banquette', 'handwoven-berber-wool-rug', 'stitched-cognac-leather-pouf'],
  },

  // 7. DÉCOR & PROPS
  {
    id: 'brushed-brass-ceremony-arch',
    slug: 'brushed-brass-ceremony-arch',
    sample: true,
    category: 'decor',
    styles: ['minimal', 'jardin', 'boheme', 'plage', 'royal'],
    finishFamily: 'brass',
    name: {
      en: 'Brushed Brass Ceremony Arch',
      fr: 'Arche cérémonielle en laiton brossé',
      ar: 'قوس مراسم من النحاس المصقول',
    },
    description: {
      en: 'Weighted free-standing architectural frame in brushed aged brass, engineered for lush floral installations or sheer linen draping.',
      fr: 'Structure autoportante lestée aux lignes architecturales épurées, prête à accueillir vos compositions florales ou drapés de lin.',
      ar: 'هيكل قائم بذاته بخطوط معمارية نقية من النحاس المصقول، مهيأ لتنسيقات الزهور أو ستائر الكتان.',
    },
    dimensions: 'W 220 × D 60 × H 245 cm',
    stock: 10,
    finishes: [
      { id: 'brushed-brass', label: { en: 'Brushed brass', fr: 'Laiton brossé', ar: 'نحاس مصقول' }, swatch: '#BAA068' },
      { id: 'matte-ivory', label: { en: 'Matte ivory', fr: 'Ivoire mat', ar: 'عاجي مطفأ' }, swatch: '#ECE6DA' },
    ],
    image: 'product-arche-florale-laiton',
    gallery: ['product-arche-florale-laiton', 'cat-decor-big', 'land-01'],
    alt: {
      en: 'Minimalist brushed brass ceremony arch frame',
      fr: 'Arche cérémonielle minimaliste en laiton brossé sur fond ivoire',
      ar: 'قوس مراسم بسيط من النحاس المصقول',
    },
    related: ['sculptural-stoneware-vase', 'crystal-ghost-chair', 'rattan-peacock-chair'],
  },
  {
    id: 'sculptural-stoneware-vase',
    slug: 'sculptural-stoneware-vase',
    sample: true,
    category: 'decor',
    styles: ['boheme', 'minimal', 'jardin', 'plage'],
    finishFamily: 'linen',
    name: {
      en: 'Sculptural Matte Stoneware Vase',
      fr: 'Vase sculptural en grès mat',
      ar: 'مزهرية منحوتة من الخزف الحجري المطفأ',
    },
    description: {
      en: 'Hand-thrown stoneware amphora finished in mineral matte ivory glaze for olive branches, palm stems or dried grasses.',
      fr: 'Amphore en céramique tournée à la main, émail minéral ivoire mat pour branches d’olivier ou compositions sèches.',
      ar: 'جرة خزفية مشغولة يدوياً بطلاء حجري عاجي مطفأ مثالية لأغصان الزيتون والزهور.',
    },
    dimensions: 'Ø 28 × H 48 cm',
    stock: 42,
    finishes: [
      { id: 'ivory-stoneware', label: { en: 'Ivory stoneware', fr: 'Grès ivoire', ar: 'خزف عاجي' }, swatch: '#E7E0D3' },
      { id: 'raw-terracotta', label: { en: 'Raw terracotta', fr: 'Terre cuite brute', ar: 'فخار طبيعي' }, swatch: '#B87255' },
    ],
    image: 'product-vase-ceramique-sculptural',
    gallery: ['product-vase-ceramique-sculptural', 'cat-decor-thumb', 'service-location'],
    alt: {
      en: 'Sculptural matte off-white stoneware amphora vase',
      fr: 'Vase amphore sculptural en céramique mate ivoire',
      ar: 'مزهرية خزفية منحوتة باللون العاجي المطفأ',
    },
    related: ['brushed-brass-ceremony-arch', 'fluted-oak-linen-screen', 'curved-sofa-terracotta'],
  },
  {
    id: 'fluted-oak-linen-screen',
    slug: 'fluted-oak-linen-screen',
    sample: true,
    category: 'decor',
    styles: ['minimal', 'gala', 'jardin', 'boheme'],
    finishFamily: 'wood',
    name: {
      en: 'Fluted Oak & Linen Architectural Screen',
      fr: 'Paravent architectural bois cannelé & lin',
      ar: 'حاجز معماري من الخشب المخدّد والكتان',
    },
    description: {
      en: 'Three hinged panels pairing warm fluted oak with taut ivory linen to define cocktail lounges, backdrops or private zones.',
      fr: 'Trois panneaux articulés mêlant chêne cannelé et toile de lin tendue. Idéal pour délimiter un espace cocktail, un photobooth ou un fond de scène.',
      ar: 'ثلاثة ألواح مفصلية تجمع بين خشب البلوط المخدد والكتان المشدود لتقسيم المساحات بلمسة معمارية.',
    },
    dimensions: 'W 195 × H 210 cm (3 panels)',
    stock: 14,
    finishes: [
      { id: 'oak-linen', label: { en: 'Natural oak & linen', fr: 'Chêne naturel & lin', ar: 'بلوط طبيعي وكتان' }, swatch: '#BFA582' },
    ],
    image: 'product-paravent-cannelle-bois',
    gallery: ['product-paravent-cannelle-bois', 'service-location', 'land-08'],
    alt: {
      en: 'Three-panel architectural folding screen in fluted oak and ivory linen',
      fr: 'Paravent trois volets en chêne cannelé et lin ivoire',
      ar: 'حاجز خشبي من ثلاث لوحات بالبلوط والكتان العاجي',
    },
    related: ['curved-sofa-terracotta', 'sculptural-stoneware-vase', 'medallion-armchair-olive'],
  },

  // 8. POUFS & RUGS
  {
    id: 'stitched-cognac-leather-pouf',
    slug: 'stitched-cognac-leather-pouf',
    sample: true,
    category: 'poufs',
    styles: ['boheme', 'oriental', 'henne', 'jardin'],
    finishFamily: 'leather',
    name: {
      en: 'Stitched Cognac Leather Pouf',
      fr: 'Pouf rond en cuir cognac surpiqué',
      ar: 'مقعد بوف دائري من الجلد الطبيعي',
    },
    description: {
      en: 'Vegetable-tanned full-grain leather pouf, hand-stitched and firmly filled for warm extra seating on terraces and desert lounges.',
      fr: 'Cuir pleine fleur tannage végétal, cousu main et garni ferme pour une assise d’appoint chaleureuse en salon bas ou terrasse.',
      ar: 'جلد طبيعي فاخر مخيط يدوياً بحشوة متماسكة مثالي للجلسات المنخفضة والتراسات.',
    },
    dimensions: 'Ø 55 × H 34 cm',
    stock: 46,
    finishes: [
      { id: 'cognac-leather', label: { en: 'Cognac leather', fr: 'Cuir cognac', ar: 'جلد كونياك' }, swatch: '#9A5B32' },
      { id: 'sand-leather', label: { en: 'Sand leather', fr: 'Cuir sable', ar: 'جلد رملي' }, swatch: '#C9B393' },
      { id: 'olive-leather', label: { en: 'Olive leather', fr: 'Cuir olive', ar: 'جلد زيتوني' }, swatch: '#555A3E' },
    ],
    image: 'product-pouf-cuir-cognac',
    gallery: ['product-pouf-cuir-cognac', 'land-07', 'cat-poufs-big'],
    alt: {
      en: 'Hand-stitched round cognac leather pouf ottoman',
      fr: 'Pouf rond artisanal en cuir cognac surpiqué sur fond ivoire',
      ar: 'مقعد بوف دائري من الجلد الكونياك المطرز يدوياً',
    },
    related: ['handwoven-berber-wool-rug', 'low-oriental-lounge-banquette', 'pierced-brass-lantern'],
  },
  {
    id: 'handwoven-berber-wool-rug',
    slug: 'handwoven-berber-wool-rug',
    sample: true,
    category: 'poufs',
    styles: ['boheme', 'oriental', 'henne', 'jardin'],
    finishFamily: 'linen',
    name: {
      en: 'Handwoven Natural Wool Berber Rug',
      fr: 'Tapis berbère tissé main en laine écrue',
      ar: 'سجاد بربري منسوج يدوياً من الصوف الطبيعي',
    },
    description: {
      en: 'Natural cream handwoven wool rug marked with understated dark-olive diamond lines, grounding outdoor and desert majlis lounges.',
      fr: 'Laine naturelle écrue rehaussée de fins losanges brun-olive. Ancre instantanément un salon lounge en plein air ou sous les dunes.',
      ar: 'صوف طبيعي بلون عاجي بنقوش هندسية هادئة يجمع عناصر الجلسة الخارجية بدفء وأصالة.',
    },
    dimensions: '300 × 200 cm',
    stock: 28,
    finishes: [
      { id: 'cream-olive', label: { en: 'Cream & dark olive', fr: 'Laine écrue & brun', ar: 'عاجي وبني داكن' }, swatch: '#E4DDD1' },
      { id: 'sand-kilim', label: { en: 'Sand & terracotta kilim', fr: 'Kilim sable & terracotta', ar: 'كليم رملي وتراكوتا' }, swatch: '#C79B7C' },
    ],
    image: 'product-tapis-berbere-laine',
    gallery: ['product-tapis-berbere-laine', 'land-07', 'land-06'],
    alt: {
      en: 'Handwoven cream wool Berber rug with fine dark geometric motifs',
      fr: 'Tapis berbère en laine écrue tissée main avec motifs géométriques',
      ar: 'سجاد بربري من الصوف العاجي المنسوج يدوياً',
    },
    related: ['stitched-cognac-leather-pouf', 'low-oriental-lounge-banquette', 'rattan-peacock-chair'],
  },
  {
    id: 'low-oriental-lounge-banquette',
    slug: 'low-oriental-lounge-banquette',
    sample: true,
    category: 'poufs',
    styles: ['henne', 'oriental'],
    finishFamily: 'velvet',
    name: {
      en: 'Low Oriental & Majlis Banquette',
      fr: 'Banquette basse orientale & coussins brodés',
      ar: 'جلسة شرقية منخفضة مع وسائد مطرزة',
    },
    description: {
      en: 'Modular low lounge banquette tailored for henna nights, riad receptions and desert majlis gatherings, dressed in ivory linen and embroidered velvet cushions.',
      fr: 'Module de salon bas composé pour les nuits de henné (outia), riads et majlis : assise lin ivoire et coussins brodés fil d’or, carmin et émeraude.',
      ar: 'جلسة عربية منخفضة مصممة لليالي الحناء والوطية والمجالس الراقية، مع وسائد مطرزة بخيوط الذهب والقرمزي.',
    },
    dimensions: 'W 180 × D 85 × H 42 cm (modular)',
    stock: 24,
    finishes: [
      { id: 'crimson-gold', label: { en: 'Crimson, gold & ivory', fr: 'Carmin, or & ivoire', ar: 'قرمزي وذهبي وعاجي' }, swatch: '#7D2927' },
      { id: 'emerald-gold', label: { en: 'Emerald & gold', fr: 'Émeraude & or', ar: 'زمردي وذهبي' }, swatch: '#224C3C' },
    ],
    image: 'product-banquette-basse-henne',
    gallery: ['product-banquette-basse-henne', 'hero-05', 'land-06'],
    alt: {
      en: 'Low oriental lounge banquette dressed with crimson and gold embroidered cushions',
      fr: 'Banquette basse de nuit de henné avec coussins brodés rouge et or',
      ar: 'جلسة منخفضة لليلة الحناء مع وسائد مطرزة بالأحمر والذهبي',
    },
    related: ['pierced-brass-lantern', 'handwoven-berber-wool-rug', 'stitched-cognac-leather-pouf'],
  },
];
