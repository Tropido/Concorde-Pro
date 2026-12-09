export interface ProductFinish {
  id: string;
  label: { fr: string; en: string; ar: string };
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
  finishFamily: 'or' | 'velours' | 'bois' | 'lin' | 'cristal' | 'laiton' | 'cuir' | 'rotin';
  name: { fr: string; en: string; ar: string };
  description: { fr: string; en: string; ar: string };
  dimensions: string;
  stock: number;
  finishes: ProductFinish[];
  image: string;
  gallery: string[];
  alt: { fr: string; en: string; ar: string };
  related: string[];
  featured?: boolean;
}

export const sampleProducts: SampleProduct[] = [
  // 1. ASSISES (seating)
  {
    id: 'chaise-napoleon-doree',
    slug: 'chaise-napoleon-doree',
    sample: true,
    category: 'seating',
    styles: ['royal', 'gala', 'jardin'],
    finishFamily: 'or',
    name: {
      fr: 'Chaise Napoléon dorée',
      en: 'Brushed Gold Napoleon Chair',
      ar: 'كرسي نابليون ذهبي معتّق',
    },
    description: {
      fr: 'Silhouette emblématique des grands dîners de réception, finition or brossé mat et galette d’assise en lin ivoire déhoussable.',
      en: 'Iconic banquet silhouette finished in brushed aged gold with a tailored removable ivory linen seat pad.',
      ar: 'تصميم كلاسيكي راقٍ لحفلات العشاء الكبرى بتشطيب ذهبي مطفأ ووسادة مقعد من الكتان العاجي.',
    },
    dimensions: 'L 40 × P 42 × H 92 cm (assise 45 cm)',
    stock: 420,
    finishes: [
      { id: 'or-brosse', label: { fr: 'Or brossé', en: 'Brushed gold', ar: 'ذهبي مطفأ' }, swatch: '#B89B5E' },
      { id: 'champagne', label: { fr: 'Champagne', en: 'Champagne', ar: 'شامبانيا' }, swatch: '#D6C49F' },
      { id: 'ivoire', label: { fr: 'Ivoire patiné', en: 'Patina ivory', ar: 'عاجي معتّق' }, swatch: '#EAE4D7' },
    ],
    image: 'product-chaise-napoleon-doree',
    gallery: ['product-chaise-napoleon-doree', 'cat-seating-big', 'style-royal'],
    alt: {
      fr: 'Chaise Napoléon dorée avec coussin ivoire sur fond crème',
      en: 'Brushed gold Napoleon chair with ivory cushion on ivory backdrop',
      ar: 'كرسي نابليون ذهبي مع وسادة عاجية على خلفية فاتحة',
    },
    related: ['table-imperiale-bois', 'assiette-presentation-doree', 'candelabre-laiton-5-branches'],
  },
  {
    id: 'chaise-fantome-cristal',
    slug: 'chaise-fantome-cristal',
    sample: true,
    category: 'seating',
    styles: ['minimal', 'plage', 'gala'],
    finishFamily: 'cristal',
    name: {
      fr: 'Chaise Fantôme cristal',
      en: 'Crystal Ghost Chair',
      ar: 'كرسي فانتوم شفاف',
    },
    description: {
      fr: 'Ligne médaillon contemporaine en polycarbonate transparent haute clarté. Laisse respirer la lumière et l’architecture du lieu.',
      en: 'Contemporary medallion silhouette in optical-grade transparent polycarbonate that preserves the light and architecture of the venue.',
      ar: 'خطوط عصرية من البوليكربونات الشفاف عالي النقاء يسمح بمرور الضوء وإبراز هندسة المكان.',
    },
    dimensions: 'L 54 × P 55 × H 94 cm (assise 47 cm)',
    stock: 300,
    finishes: [
      { id: 'cristal', label: { fr: 'Transparent cristal', en: 'Clear crystal', ar: 'شفاف كريستالي' }, swatch: '#E7E9EC' },
      { id: 'fume', label: { fr: 'Fumé léger', en: 'Light smoke', ar: 'دخاني خفيف' }, swatch: '#9A9B9E' },
    ],
    image: 'product-chaise-fantome-cristal',
    gallery: ['product-chaise-fantome-cristal', 'hero-04', 'style-minimal'],
    alt: {
      fr: 'Chaise Fantôme transparente en polycarbonate sur fond ivoire',
      en: 'Transparent polycarbonate ghost chair on ivory backdrop',
      ar: 'كرسي شفاف من البوليكربونات على خلفية عاجية',
    },
    related: ['table-imperiale-bois', 'nappe-lin-ivoire', 'verre-pied-cristal'],
  },
  {
    id: 'fauteuil-medaillon-olive',
    slug: 'fauteuil-medaillon-olive',
    sample: true,
    category: 'seating',
    styles: ['jardin', 'gala', 'royal'],
    finishFamily: 'velours',
    featured: true,
    name: {
      fr: 'Fauteuil Médaillon velours olive',
      en: 'Olive Velvet Medallion Armchair',
      ar: 'كرسي ميداليون بمخمل الزيتون',
    },
    description: {
      fr: 'Notre pièce signature : structure Louis XVI en bois sculpté patiné et velours ras vert olive profond, confectionné dans notre atelier.',
      en: 'Our signature piece: carved patina Louis XVI hardwood frame upholstered in deep olive velvet in our own workshop.',
      ar: 'قطعتنا الأيقونية: هيكل خشبي منحوت بطراز لويس السادس عشر وتنجيد فاخر بمخمل الزيتون العميق من ورشتنا.',
    },
    dimensions: 'L 62 × P 58 × H 96 cm (assise 46 cm)',
    stock: 160,
    finishes: [
      { id: 'velours-olive', label: { fr: 'Velours olive', en: 'Olive velvet', ar: 'مخمل زيتوني' }, swatch: '#4B5035' },
      { id: 'velours-ivoire', label: { fr: 'Velours ivoire', en: 'Ivory velvet', ar: 'مخمل عاجي' }, swatch: '#E8E1D3' },
      { id: 'velours-terracotta', label: { fr: 'Velours terracotta', en: 'Terracotta velvet', ar: 'مخمل طيني' }, swatch: '#9E533B' },
    ],
    image: 'product-fauteuil-medaillon-olive',
    gallery: ['product-fauteuil-medaillon-olive', 'service-location', 'land-09'],
    alt: {
      fr: 'Fauteuil Médaillon en velours olive et bois patiné sur fond ivoire',
      en: 'Olive velvet Medallion armchair with patina wood frame on ivory backdrop',
      ar: 'كرسي ميداليون بمخمل أخضر زيتوني وإطار خشبي معتّق',
    },
    related: ['canape-chesterfield-olive', 'table-imperiale-bois', 'serviette-lin-olive'],
  },

  // 2. CANAPÉS & SALONS (sofas)
  {
    id: 'canape-chesterfield-olive',
    slug: 'canape-chesterfield-olive',
    sample: true,
    category: 'sofas',
    styles: ['gala', 'royal', 'oriental'],
    finishFamily: 'velours',
    name: {
      fr: 'Canapé Chesterfield velours olive',
      en: 'Olive Velvet Chesterfield Sofa',
      ar: 'أريكة تشيسترفيلد بمخمل الزيتون',
    },
    description: {
      fr: 'Canapé trois places capitonné main en velours mat vert olive. Idéal pour structurer un salon d’honneur ou un espace VIP feutré.',
      en: 'Hand-tufted three-seat sofa in matte deep olive velvet. Anchors reception lounges and intimate VIP seating areas.',
      ar: 'أريكة فاخرة لثلاثة أشخاص مبطنة يدوياً بمخمل الزيتون العميق لصالونات الاستقبال وكبار الضيوف.',
    },
    dimensions: 'L 215 × P 92 × H 76 cm',
    stock: 18,
    finishes: [
      { id: 'velours-olive', label: { fr: 'Velours olive', en: 'Olive velvet', ar: 'مخمل زيتوني' }, swatch: '#4B5035' },
      { id: 'velours-prune', label: { fr: 'Velours prune', en: 'Plum velvet', ar: 'مخمل برقوقي' }, swatch: '#4C2A3B' },
      { id: 'velours-sable', label: { fr: 'Velours sable', en: 'Sand velvet', ar: 'مخمل رملي' }, swatch: '#C9B99F' },
    ],
    image: 'product-canape-chesterfield-olive',
    gallery: ['product-canape-chesterfield-olive', 'service-location', 'cat-sofas-big'],
    alt: {
      fr: 'Canapé Chesterfield trois places en velours olive profond',
      en: 'Deep olive velvet three-seat Chesterfield sofa',
      ar: 'أريكة تشيسترفيلد ثلاثية المقاعد بمخمل أخضر زيتوني',
    },
    related: ['fauteuil-medaillon-olive', 'pouf-cuir-cognac', 'lanterne-laiton-ajoure'],
  },
  {
    id: 'canape-courbe-terracotta',
    slug: 'canape-courbe-terracotta',
    sample: true,
    category: 'sofas',
    styles: ['boheme', 'plage', 'minimal'],
    finishFamily: 'velours',
    name: {
      fr: 'Canapé courbe velours terracotta',
      en: 'Curved Terracotta Velvet Sofa',
      ar: 'أريكة منحنية بمخمل التراكوتا',
    },
    description: {
      fr: 'Ligne organique enveloppante sur piètement fin en laiton brossé. Crée des alcôves de conversation fluides en extérieur ou sous tente.',
      en: 'Sculptural curved profile on slender brushed brass legs, designed to compose organic conversation lounges.',
      ar: 'تصميم منحنٍ انسيابي على أرجل نحاسية رفيعة لخلق مساحات جلسات راقية ومتناغمة.',
    },
    dimensions: 'L 230 × P 95 × H 78 cm',
    stock: 12,
    finishes: [
      { id: 'terracotta', label: { fr: 'Velours terracotta', en: 'Terracotta velvet', ar: 'مخمل تراكوتا' }, swatch: '#9E533B' },
      { id: 'lin-ivoire', label: { fr: 'Lin naturel ivoire', en: 'Ivory linen', ar: 'كتان عاجي' }, swatch: '#EFEAE0' },
    ],
    image: 'product-canape-courbe-terracotta',
    gallery: ['product-canape-courbe-terracotta', 'cat-sofas-big', 'land-02'],
    alt: {
      fr: 'Canapé courbe en velours terracotta sur piètement laiton',
      en: 'Curved terracotta velvet sofa with brass legs',
      ar: 'أريكة منحنية بمخمل التراكوتا وأرجل نحاسية',
    },
    related: ['fauteuil-paon-rotin', 'tapis-berbere-laine', 'vase-ceramique-sculptural'],
  },
  {
    id: 'fauteuil-paon-rotin',
    slug: 'fauteuil-paon-rotin',
    sample: true,
    category: 'sofas',
    styles: ['boheme', 'jardin', 'plage'],
    finishFamily: 'rotin',
    name: {
      fr: 'Fauteuil Paon en rotin naturel',
      en: 'Natural Rattan Peacock Chair',
      ar: 'كرسي الطاووس من الخيزران الطبيعي',
    },
    description: {
      fr: 'Tressage artisanal ajouré en rotin naturel, accompagné d’un coussin sur mesure en velours terracotta ou lin écru.',
      en: 'Handwoven natural rattan statement chair paired with a bespoke terracotta velvet or raw linen cushion.',
      ar: 'تضفير يدوي تقليدي من الخيزران الطبيعي مزوّد بوسادة مصممة خصيصاً من المخمل أو الكتان.',
    },
    dimensions: 'L 104 × P 72 × H 148 cm',
    stock: 14,
    finishes: [
      { id: 'rotin-terracotta', label: { fr: 'Rotin & terracotta', en: 'Rattan & terracotta', ar: 'خيزران وتراكوتا' }, swatch: '#B37A4C' },
      { id: 'rotin-ecru', label: { fr: 'Rotin & lin écru', en: 'Rattan & ecru linen', ar: 'خيزران وكتان طبيعي' }, swatch: '#D5C2A3' },
    ],
    image: 'product-fauteuil-paon-rotin',
    gallery: ['product-fauteuil-paon-rotin', 'hero-03', 'land-03'],
    alt: {
      fr: 'Fauteuil Paon en rotin tressé avec coussin terracotta',
      en: 'Woven rattan peacock chair with terracotta velvet cushion',
      ar: 'كرسي الطاووس من الخيزران المجدول مع وسادة تراكوتا',
    },
    related: ['pouf-cuir-cognac', 'tapis-berbere-laine', 'arche-florale-laiton'],
  },

  // 3. TABLES (tables)
  {
    id: 'table-imperiale-bois',
    slug: 'table-imperiale-bois',
    sample: true,
    category: 'tables',
    styles: ['jardin', 'boheme', 'minimal'],
    finishFamily: 'bois',
    name: {
      fr: 'Table impériale en bois massif',
      en: 'Solid Timber Imperial Banquet Table',
      ar: 'مائدة إمبراطورية من الخشب الطبيعي',
    },
    description: {
      fr: 'Grande table rectangulaire en chêne patiné pouvant s’assembler en longues tablées continues. Conçue pour rester nue ou habillée d’un chemin de lin.',
      en: 'Generous patina oak banquet table designed to join into seamless long tables, styled bare or with a washed linen runner.',
      ar: 'مائدة مستطيلة فاخرة من خشب البلوط المعتّق قابلة للوصل لتشكيل موائد ممتدة، مثالية عارية أو مع مفرش كتان.',
    },
    dimensions: 'L 280 × l 105 × H 76 cm (8 à 10 convives)',
    stock: 48,
    finishes: [
      { id: 'chene-miel', label: { fr: 'Chêne miel patiné', en: 'Patina honey oak', ar: 'بلوط عسلي معتّق' }, swatch: '#9D7B54' },
      { id: 'noyer-fume', label: { fr: 'Noyer fumé', en: 'Smoked walnut', ar: 'جوز مدخّن' }, swatch: '#594537' },
    ],
    image: 'product-table-imperiale-bois',
    gallery: ['product-table-imperiale-bois', 'land-01', 'hero-04'],
    alt: {
      fr: 'Table impériale rectangulaire en bois massif patiné',
      en: 'Rectangular solid timber imperial dining table',
      ar: 'مائدة إمبراطورية مستطيلة من الخشب الطبيعي',
    },
    related: ['chaise-napoleon-doree', 'chemin-table-sauge', 'candelabre-laiton-5-branches'],
  },
  {
    id: 'table-ronde-180',
    slug: 'table-ronde-180',
    sample: true,
    category: 'tables',
    styles: ['royal', 'gala', 'minimal'],
    finishFamily: 'lin',
    name: {
      fr: 'Table ronde de réception 180 cm',
      en: '180 cm Round Banquet Table',
      ar: 'مائدة استقبال دائرية 180 سم',
    },
    description: {
      fr: 'Table de dîner ronde de grand diamètre accueillant confortablement 10 convives avec un retombé de nappe jusqu’au sol.',
      en: 'Generous round gala dining table comfortably seating 10 guests with floor-length linen drape.',
      ar: 'مائدة عشاء دائرية واسعة تتسع لعشرة ضيوف براحة تامة مع مفرش ينسدل حتى الأرض.',
    },
    dimensions: 'Ø 180 × H 76 cm (10 convives)',
    stock: 90,
    finishes: [
      { id: 'plateau-nu', label: { fr: 'Plateau nu (à napper)', en: 'Bare top (for linen)', ar: 'سطح جاهز للمفرش' }, swatch: '#C9B596' },
      { id: 'avec-nappe-ivoire', label: { fr: 'Habillée lin ivoire', en: 'Dressed ivory linen', ar: 'مكسوّة بكتان عاجي' }, swatch: '#F3F0EA' },
    ],
    image: 'product-table-ronde-180',
    gallery: ['product-table-ronde-180', 'land-04', 'style-royal'],
    alt: {
      fr: 'Table ronde 180 cm habillée d’une nappe en lin ivoire tombant au sol',
      en: '180cm round reception table dressed in floor-length ivory linen',
      ar: 'مائدة دائرية بقطر 180 سم مغطاة بمفرش كتان عاجي طويل',
    },
    related: ['nappe-lin-ivoire', 'chaise-napoleon-doree', 'lustre-cristal-empire'],
  },
  {
    id: 'mange-debout-ivoire',
    slug: 'mange-debout-ivoire',
    sample: true,
    category: 'tables',
    styles: ['gala', 'plage', 'minimal', 'jardin'],
    finishFamily: 'lin',
    name: {
      fr: 'Mange-debout de cocktail',
      en: 'Cocktail High-Top Table',
      ar: 'طاولة كوكتيل عالية',
    },
    description: {
      fr: 'Table haute stable pour cocktails d’accueil et réceptions en extérieur, proposée avec housse en lin drapé ivoire ou plateau bois et laiton.',
      en: 'Weighted cocktail high table for garden drinks and evening receptions, styled with draped ivory linen or timber and brass.',
      ar: 'طاولة كوكتيل متينة لحفلات الاستقبال والحدائق، متوفرة بغطاء كتان عاجي منسدل أو سطح خشبي ونحاسي.',
    },
    dimensions: 'Ø 80 × H 110 cm',
    stock: 75,
    finishes: [
      { id: 'drape-ivoire', label: { fr: 'Lin drapé ivoire', en: 'Draped ivory linen', ar: 'كتان عاجي منسدل' }, swatch: '#F0ECE3' },
      { id: 'bois-laiton', label: { fr: 'Bois foncé & laiton', en: 'Dark wood & brass', ar: 'خشب داكن ونحاس' }, swatch: '#4A3C31' },
    ],
    image: 'product-mange-debout-ivoire',
    gallery: ['product-mange-debout-ivoire', 'land-05', 'land-02'],
    alt: {
      fr: 'Mange-debout de cocktail habillé de lin ivoire',
      en: 'Cocktail high table dressed in ivory linen',
      ar: 'طاولة كوكتيل عالية مكسوّة بالكتان العاجي',
    },
    related: ['verre-pied-cristal', 'vase-ceramique-sculptural', 'lanterne-laiton-ajoure'],
  },

  // 4. LINGE DE TABLE (linen)
  {
    id: 'nappe-lin-ivoire',
    slug: 'nappe-lin-ivoire',
    sample: true,
    category: 'linen',
    styles: ['minimal', 'royal', 'jardin', 'plage'],
    finishFamily: 'lin',
    name: {
      fr: 'Nappe en lin lavé ivoire',
      en: 'Washed Ivory Linen Tablecloth',
      ar: 'مفرش مائدة من الكتان العاجي المغسول',
    },
    description: {
      fr: 'Lin lourd 260 g/m² au tombé souple et mat, repassé et préparé sur cintre dans notre blanchisserie dédiée.',
      en: 'Heavyweight 260 gsm matte washed linen with graceful floor-length drape, steamed and delivered on hangers.',
      ar: 'كتان فاخر ثقيل بانسيابية طبيعية مطفأة، يُكوى ويُجهَّز بعناية قبل كل مناسبة.',
    },
    dimensions: 'Ø 330 cm (ronde) ou 360 × 180 cm',
    stock: 140,
    finishes: [
      { id: 'ivoire', label: { fr: 'Ivoire chaud', en: 'Warm ivory', ar: 'عاجي دافئ' }, swatch: '#F3F0EA' },
      { id: 'blanc-craie', label: { fr: 'Blanc craie', en: 'Chalk white', ar: 'أبيض طباشيري' }, swatch: '#FAF9F6' },
      { id: 'sable', label: { fr: 'Sable naturel', en: 'Natural sand', ar: 'رملي طبيعي' }, swatch: '#D6CBB8' },
    ],
    image: 'product-nappe-lin-ivoire',
    gallery: ['product-nappe-lin-ivoire', 'cat-linen-big', 'hero-02'],
    alt: {
      fr: 'Nappe en lin lavé ivoire pliée montrant sa texture tissée',
      en: 'Folded washed ivory linen tablecloth showing woven texture',
      ar: 'مفرش مائدة من الكتان العاجي المطوي يبرز نسيجه الطبيعي',
    },
    related: ['table-ronde-180', 'chemin-table-sauge', 'serviette-lin-olive'],
  },
  {
    id: 'chemin-table-sauge',
    slug: 'chemin-table-sauge',
    sample: true,
    category: 'linen',
    styles: ['jardin', 'boheme', 'plage'],
    finishFamily: 'lin',
    name: {
      fr: 'Chemin de table en gaze de lin sauge',
      en: 'Sage Linen Gauze Table Runner',
      ar: 'شريط مائدة من شاش الكتان المريمي',
    },
    description: {
      fr: 'Gaze de lin aérienne teinte en vert sauge doux, ourlets effilochés main pour accompagner les tables en bois brut.',
      en: 'Airy linen gauze dyed in soft sage green with hand-finished edges, ideal for bare wooden banquet tables.',
      ar: 'شاش كتان خفيف بلون أخضر مريمي هادئ وحواف مشغولة يدوياً لمرافقة الموائد الخشبية.',
    },
    dimensions: 'L 420 × l 55 cm',
    stock: 110,
    finishes: [
      { id: 'sauge', label: { fr: 'Vert sauge', en: 'Sage green', ar: 'أخضر مريمي' }, swatch: '#98A18D' },
      { id: 'terracotta-clair', label: { fr: 'Argile douce', en: 'Soft clay', ar: 'طيني فاتح' }, swatch: '#C28A73' },
      { id: 'ecru', label: { fr: 'Écru', en: 'Ecru', ar: 'بيج طبيعي' }, swatch: '#E5DDD0' },
    ],
    image: 'product-chemin-table-sauge',
    gallery: ['product-chemin-table-sauge', 'hero-02', 'land-01'],
    alt: {
      fr: 'Chemin de table en gaze de lin vert sauge drapé',
      en: 'Draped sage green linen gauze table runner',
      ar: 'شريط مائدة من شاش الكتان الأخضر المريمي',
    },
    related: ['table-imperiale-bois', 'serviette-lin-olive', 'assiette-presentation-doree'],
  },
  {
    id: 'serviette-lin-olive',
    slug: 'serviette-lin-olive',
    sample: true,
    category: 'linen',
    styles: ['jardin', 'gala', 'royal', 'boheme'],
    finishFamily: 'lin',
    name: {
      fr: 'Serviette en lin olive & anneau laiton',
      en: 'Olive Linen Napkin & Brass Ring',
      ar: 'منديل كتان زيتوني مع حلقة نحاسية',
    },
    description: {
      fr: 'Serviette carrée généreuse 50 × 50 cm en lin lavé vert olive, livrée avec son anneau cylindrique en laiton brossé ou prête à être nouée d’un brin d’olivier.',
      en: 'Generous 50 × 50 cm washed olive linen napkin, paired with a brushed brass ring or styled simply with an olive sprig.',
      ar: 'منديل مائدة فاخر من الكتان الزيتوني المغسول بمقاس 50×50 سم مع حلقة من النحاس المصقول.',
    },
    dimensions: '50 × 50 cm',
    stock: 600,
    finishes: [
      { id: 'olive', label: { fr: 'Lin olive', en: 'Olive linen', ar: 'كتان زيتوني' }, swatch: '#596042' },
      { id: 'ivoire', label: { fr: 'Lin ivoire', en: 'Ivory linen', ar: 'كتان عاجي' }, swatch: '#F0ECE3' },
      { id: 'terracotta', label: { fr: 'Lin terracotta', en: 'Terracotta linen', ar: 'كتان تراكوتا' }, swatch: '#A35C44' },
    ],
    image: 'product-serviette-lin-olive',
    gallery: ['product-serviette-lin-olive', 'hero-02', 'cat-linen-big'],
    alt: {
      fr: 'Serviette en lin vert olive glissée dans un anneau en laiton brossé',
      en: 'Olive linen napkin in a brushed brass napkin ring',
      ar: 'منديل كتان أخضر زيتوني داخل حلقة نحاسية',
    },
    related: ['assiette-presentation-doree', 'menagere-laiton-brosse', 'nappe-lin-ivoire'],
  },

  // 5. ART DE LA TABLE (tableware)
  {
    id: 'assiette-presentation-doree',
    slug: 'assiette-presentation-doree',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'jardin', 'oriental'],
    finishFamily: 'or',
    name: {
      fr: 'Assiette de présentation or vieilli',
      en: 'Aged Gold Charger Plate',
      ar: 'طبق تقديم بلمسة الذهب المعتّق',
    },
    description: {
      fr: 'Sous-assiette en métal finition or vieilli finement perlé. Rehausse la porcelaine blanche ou le grès artisanal sans brillance excessive.',
      en: 'Finely beaded aged-gold charger plate that frames white porcelain or handmade stoneware with understated warmth.',
      ar: 'طبق تقديم فاخر بحافة مطرزة بلون الذهب المعتّق يبرز جمال الخزف الأبيض بأناقة هادئة.',
    },
    dimensions: 'Ø 33 cm',
    stock: 500,
    finishes: [
      { id: 'or-vieilli', label: { fr: 'Or vieilli', en: 'Aged gold', ar: 'ذهب معتّق' }, swatch: '#B39356' },
      { id: 'verre-filet-or', label: { fr: 'Verre filet or', en: 'Gold-rimmed glass', ar: 'زجاج بحافة ذهبية' }, swatch: '#DFD2B5' },
    ],
    image: 'product-assiette-presentation-doree',
    gallery: ['product-assiette-presentation-doree', 'hero-02', 'style-royal'],
    alt: {
      fr: 'Assiette de présentation en or vieilli avec bord perlé',
      en: 'Aged gold beaded-rim charger plate',
      ar: 'طبق تقديم بلون الذهب المعتّق بحافة دقيقة',
    },
    related: ['verre-pied-cristal', 'menagere-laiton-brosse', 'serviette-lin-olive'],
  },
  {
    id: 'verre-pied-cristal',
    slug: 'verre-pied-cristal',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'minimal', 'jardin'],
    finishFamily: 'cristal',
    name: {
      fr: 'Verre à pied en cristal soufflé',
      en: 'Hand-Blown Crystal Stemware',
      ar: 'كؤوس كريستال منفوخة يدوياً',
    },
    description: {
      fr: 'Collection coordonnée en cristallin ultra-fin : verre à eau, verre à vin et coupe à champagne, livrés polis en casiers dédiés.',
      en: 'Coordinated ultra-fine crystal suite — water goblet, wine glass and champagne coupe — delivered polished in fitted racks.',
      ar: 'طقم متكامل من الكريستال الرفيع للماء والعصائر وكؤوس الاحتفال، يُسلَّم مصقولاً وجاهزاً للاستعمال.',
    },
    dimensions: 'H 21 à 24 cm (eau / vin / coupe)',
    stock: 800,
    finishes: [
      { id: 'cristal-clair', label: { fr: 'Cristal clair', en: 'Clear crystal', ar: 'كريستال شفاف' }, swatch: '#E9ECEF' },
      { id: 'cristal-filet-or', label: { fr: 'Cristal filet or', en: 'Gold-rim crystal', ar: 'كريستال بحافة ذهبية' }, swatch: '#D7C497' },
    ],
    image: 'product-verre-pied-cristal',
    gallery: ['product-verre-pied-cristal', 'hero-02', 'cat-tableware-big'],
    alt: {
      fr: 'Trio de verres à pied en cristal soufflé sur fond ivoire',
      en: 'Trio of hand-blown crystal stemware glasses on ivory backdrop',
      ar: 'ثلاثة كؤوس كريستال فاخرة على خلفية عاجية',
    },
    related: ['assiette-presentation-doree', 'menagere-laiton-brosse', 'nappe-lin-ivoire'],
  },
  {
    id: 'menagere-laiton-brosse',
    slug: 'menagere-laiton-brosse',
    sample: true,
    category: 'tableware',
    styles: ['royal', 'gala', 'jardin', 'boheme'],
    finishFamily: 'laiton',
    name: {
      fr: 'Couverts en laiton brossé (4 pièces)',
      en: 'Brushed Brass Cutlery Set (4-Piece)',
      ar: 'طقم أدوات مائدة من النحاس المصقول (4 قطع)',
    },
    description: {
      fr: 'Ligne effilée contemporaine en acier inoxydable PVD laiton satiné. Prise en main équilibrée et reflet chaud à la bougie.',
      en: 'Slender contemporary stainless steel cutlery in satin brass PVD finish with warm candlelight sheen.',
      ar: 'أدوات مائدة بتصميم انسيابي عصري وتشطيب نحاسي مطفأ يعكس دفء الشموع على المائدة.',
    },
    dimensions: 'Fourchette, couteau, cuillère, dessert',
    stock: 550,
    finishes: [
      { id: 'laiton-satine', label: { fr: 'Laiton satiné', en: 'Satin brass', ar: 'نحاس ساتان' }, swatch: '#B89B5E' },
      { id: 'argent-brosse', label: { fr: 'Acier brossé', en: 'Brushed silver', ar: 'فضي مصقول' }, swatch: '#BFC2C5' },
    ],
    image: 'product-menagere-laiton-brosse',
    gallery: ['product-menagere-laiton-brosse', 'hero-02', 'cat-tableware-big'],
    alt: {
      fr: 'Service de quatre couverts en laiton brossé alignés sur fond ivoire',
      en: 'Four-piece brushed brass cutlery set laid neatly on ivory backdrop',
      ar: 'طقم أدوات مائدة من أربع قطع باللون النحاسي المصقول',
    },
    related: ['assiette-presentation-doree', 'verre-pied-cristal', 'serviette-lin-olive'],
  },

  // 6. LUMINAIRES (lighting)
  {
    id: 'candelabre-laiton-5-branches',
    slug: 'candelabre-laiton-5-branches',
    sample: true,
    category: 'lighting',
    styles: ['royal', 'gala', 'jardin'],
    finishFamily: 'laiton',
    name: {
      fr: 'Candélabre en laiton à 5 branches',
      en: 'Five-Arm Aged Brass Candelabra',
      ar: 'شمعدان نحاسي بخمس أذرع',
    },
    description: {
      fr: 'Candélabre sculptural en laiton massif patiné, pensé pour porter de hautes bougies cierges ivoire au-dessus du regard des convives.',
      en: 'Sculptural solid aged-brass candelabra elevating tall ivory taper candles gracefully above guest eye-line.',
      ar: 'شمعدان منحوت من النحاس المعتّق يحمل خمس شموع طويلة فوق مستوى النظر ليضفي دفئاً ملكياً على المائدة.',
    },
    dimensions: 'Ø 38 × H 75 cm',
    stock: 64,
    finishes: [
      { id: 'laiton-vieilli', label: { fr: 'Laiton vieilli', en: 'Aged brass', ar: 'نحاس معتّق' }, swatch: '#9E824B' },
      { id: 'or-champagne', label: { fr: 'Or champagne', en: 'Champagne gold', ar: 'ذهبي شامبانيا' }, swatch: '#CDB88E' },
    ],
    image: 'product-candelabre-laiton-5-branches',
    gallery: ['product-candelabre-laiton-5-branches', 'style-royal', 'hero-02'],
    alt: {
      fr: 'Candélabre en laiton vieilli à cinq branches avec bougies ivoire',
      en: 'Five-arm aged brass candelabra with ivory taper candles',
      ar: 'شمعدان نحاسي معتّق بخمس أذرع مع شموع عاجية',
    },
    related: ['lustre-cristal-empire', 'table-imperiale-bois', 'assiette-presentation-doree'],
  },
  {
    id: 'lustre-cristal-empire',
    slug: 'lustre-cristal-empire',
    sample: true,
    category: 'lighting',
    styles: ['royal', 'gala'],
    finishFamily: 'cristal',
    name: {
      fr: 'Lustre en cristal Empire',
      en: 'Empire Crystal Chandelier',
      ar: 'ثريا كريستال إمباير',
    },
    description: {
      fr: 'Suspension majestueuse en pampilles de cristal taillé et cerclage laiton antique. Installation et raccordement assurés par nos techniciens.',
      en: 'Statement cut-crystal chandelier framed in antique brass, rigged and wired exclusively by our technical crew.',
      ar: 'ثريا فاخرة من الكريستال المصقول بإطار نحاسي عتيق، يتولى فريقنا التقني تعليقها وتوصيلها بالكامل.',
    },
    dimensions: 'Ø 80 × H 105 cm (poids 24 kg)',
    stock: 16,
    finishes: [
      { id: 'laiton-cristal', label: { fr: 'Laiton antique & cristal', en: 'Antique brass & crystal', ar: 'نحاس عتيق وكريستال' }, swatch: '#B39864' },
    ],
    image: 'product-lustre-cristal-empire',
    gallery: ['product-lustre-cristal-empire', 'style-royal', 'land-04'],
    alt: {
      fr: 'Lustre Empire en cristal taillé et laiton antique',
      en: 'Empire chandelier in cut crystal and antique brass',
      ar: 'ثريا إمباير من الكريستال والنحاس العتيق',
    },
    related: ['candelabre-laiton-5-branches', 'chaise-napoleon-doree', 'table-ronde-180'],
  },
  {
    id: 'lanterne-laiton-ajoure',
    slug: 'lanterne-laiton-ajoure',
    sample: true,
    category: 'lighting',
    styles: ['oriental', 'henne', 'jardin', 'boheme'],
    finishFamily: 'laiton',
    name: {
      fr: 'Lanterne en laiton ajouré',
      en: 'Pierced Brass Tunisian Lantern',
      ar: 'فانوس نحاسي مخرّم تقليدي',
    },
    description: {
      fr: 'Travail artisanal tunisien en laiton ciselé à la main : projette une dentelle de lumière chaude le long des allées, terrasses et riads.',
      en: 'Hand-pierced Tunisian brass lantern casting intricate warm light patterns across walkways, terraces and riads.',
      ar: 'حرفية تونسية أصيلة في النحاس المخرّم يدوياً تنثر ظلالاً دافئة في الممرات والرياض والتراسات.',
    },
    dimensions: 'L 26 × P 26 × H 58 cm',
    stock: 120,
    finishes: [
      { id: 'laiton-patine', label: { fr: 'Laiton patiné', en: 'Patina brass', ar: 'نحاس معتّق' }, swatch: '#9A7C46' },
      { id: 'cuivre-brun', label: { fr: 'Bronze foncé', en: 'Dark bronze', ar: 'برونز داكن' }, swatch: '#5A4A3A' },
    ],
    image: 'product-lanterne-laiton-ajoure',
    gallery: ['product-lanterne-laiton-ajoure', 'hero-05', 'land-06'],
    alt: {
      fr: 'Lanterne artisanale tunisienne en laiton ajouré avec bougie allumée',
      en: 'Tunisian pierced brass lantern with lit candle',
      ar: 'فانوس نحاسي تونسي مخرّم بداخله شمعة مضيئة',
    },
    related: ['banquette-basse-henne', 'tapis-berbere-laine', 'pouf-cuir-cognac'],
  },

  // 7. DÉCOR & ACCESSOIRES (decor)
  {
    id: 'arche-florale-laiton',
    slug: 'arche-florale-laiton',
    sample: true,
    category: 'decor',
    styles: ['minimal', 'jardin', 'boheme', 'plage', 'royal'],
    finishFamily: 'laiton',
    name: {
      fr: 'Arche cérémonielle en laiton brossé',
      en: 'Brushed Brass Ceremony Arch',
      ar: 'قوس مراسم من النحاس المصقول',
    },
    description: {
      fr: 'Structure autoportante lestée aux lignes architecturales épurées, prête à accueillir vos compositions florales ou drapés de lin.',
      en: 'Weighted free-standing architectural frame in brushed brass, engineered for lush floral installations or linen draping.',
      ar: 'هيكل قائم بذاته بخطوط معمارية نقية من النحاس المصقول، مهيأ لتنسيقات الزهور أو ستائر الكتان.',
    },
    dimensions: 'L 220 × P 60 × H 245 cm',
    stock: 10,
    finishes: [
      { id: 'laiton-brosse', label: { fr: 'Laiton brossé', en: 'Brushed brass', ar: 'نحاس مصقول' }, swatch: '#BAA068' },
      { id: 'ivoire-mat', label: { fr: 'Ivoire mat', en: 'Matte ivory', ar: 'عاجي مطفأ' }, swatch: '#ECE6DA' },
    ],
    image: 'product-arche-florale-laiton',
    gallery: ['product-arche-florale-laiton', 'cat-decor-big', 'land-01'],
    alt: {
      fr: 'Arche cérémonielle minimaliste en laiton brossé sur fond ivoire',
      en: 'Minimalist brushed brass ceremony arch on ivory backdrop',
      ar: 'قوس مراسم بسيط من النحاس المصقول',
    },
    related: ['vase-ceramique-sculptural', 'chaise-fantome-cristal', 'fauteuil-paon-rotin'],
  },
  {
    id: 'vase-ceramique-sculptural',
    slug: 'vase-ceramique-sculptural',
    sample: true,
    category: 'decor',
    styles: ['boheme', 'minimal', 'jardin', 'plage'],
    finishFamily: 'lin',
    name: {
      fr: 'Vase sculptural en grès mat',
      en: 'Sculptural Matte Stoneware Vase',
      ar: 'مزهرية منحوتة من الخزف الحجري المطفأ',
    },
    description: {
      fr: 'Amphore en céramique tournée à la main en Tunisie, émail minéral ivoire mat pour branches d’olivier ou compositions sèches.',
      en: 'Hand-thrown Tunisian stoneware amphora with mineral matte ivory finish for olive branches or sculptural florals.',
      ar: 'جرة خزفية مشغولة يدوياً في تونس بطلاء حجري عاجي مطفأ مثالية لأغصان الزيتون والزهور.',
    },
    dimensions: 'Ø 28 × H 48 cm',
    stock: 42,
    finishes: [
      { id: 'gres-ivoire', label: { fr: 'Grès ivoire', en: 'Ivory stoneware', ar: 'خزف عاجي' }, swatch: '#E7E0D3' },
      { id: 'terre-cuite', label: { fr: 'Terre cuite brute', en: 'Raw terracotta', ar: 'فخار طبيعي' }, swatch: '#B87255' },
    ],
    image: 'product-vase-ceramique-sculptural',
    gallery: ['product-vase-ceramique-sculptural', 'cat-decor-thumb', 'service-location'],
    alt: {
      fr: 'Vase amphore sculptural en céramique mate ivoire',
      en: 'Sculptural matte ivory ceramic amphora vase',
      ar: 'مزهرية خزفية منحوتة باللون العاجي المطفأ',
    },
    related: ['arche-florale-laiton', 'paravent-cannelle-bois', 'canape-courbe-terracotta'],
  },
  {
    id: 'paravent-cannelle-bois',
    slug: 'paravent-cannelle-bois',
    sample: true,
    category: 'decor',
    styles: ['minimal', 'gala', 'jardin', 'boheme'],
    finishFamily: 'bois',
    name: {
      fr: 'Paravent architectural bois cannelé & lin',
      en: 'Fluted Oak & Linen Architectural Screen',
      ar: 'حاجز معماري من الخشب المخدّد والكتان',
    },
    description: {
      fr: 'Trois panneaux articulés mêlant chêne cannelé et toile de lin tendue. Idéal pour délimiter un espace cocktail, un photobooth ou un fond de scène.',
      en: 'Three hinged panels combining fluted oak and taut ivory linen to frame cocktail lounges, backdrops or private zones.',
      ar: 'ثلاثة ألواح مفصلية تجمع بين خشب البلوط المخدد والكتان المشدود لتقسيم المساحات بلمسة معمارية.',
    },
    dimensions: 'L 195 × H 210 cm (3 volets)',
    stock: 14,
    finishes: [
      { id: 'chene-lin', label: { fr: 'Chêne naturel & lin', en: 'Natural oak & linen', ar: 'بلوط طبيعي وكتان' }, swatch: '#BFA582' },
    ],
    image: 'product-paravent-cannelle-bois',
    gallery: ['product-paravent-cannelle-bois', 'service-location', 'land-08'],
    alt: {
      fr: 'Paravent trois volets en chêne cannelé et lin ivoire',
      en: 'Three-panel fluted oak and ivory linen room divider',
      ar: 'حاجز خشبي من ثلاث لوحات بالبلوط والكتان العاجي',
    },
    related: ['canape-courbe-terracotta', 'vase-ceramique-sculptural', 'fauteuil-medaillon-olive'],
  },

  // 8. POUFS & TAPIS (poufs)
  {
    id: 'pouf-cuir-cognac',
    slug: 'pouf-cuir-cognac',
    sample: true,
    category: 'poufs',
    styles: ['boheme', 'oriental', 'henne', 'jardin'],
    finishFamily: 'cuir',
    name: {
      fr: 'Pouf rond en cuir cognac surpiqué',
      en: 'Stitched Cognac Leather Pouf',
      ar: 'مقعد بوف دائري من الجلد الطبيعي',
    },
    description: {
      fr: 'Cuir pleine fleur tannage végétal, cousu main et garni ferme pour une assise d’appoint chaleureuse en salon bas ou terrasse.',
      en: 'Vegetable-tanned full-grain leather pouf, hand-stitched and firmly filled for relaxed terrace and lounge seating.',
      ar: 'جلد طبيعي فاخر مخيط يدوياً بحشوة متماسكة مثالي للجلسات المنخفضة والتراسات.',
    },
    dimensions: 'Ø 55 × H 34 cm',
    stock: 46,
    finishes: [
      { id: 'cognac', label: { fr: 'Cuir cognac', en: 'Cognac leather', ar: 'جلد كونياك' }, swatch: '#9A5B32' },
      { id: 'sable', label: { fr: 'Cuir sable', en: 'Sand leather', ar: 'جلد رملي' }, swatch: '#C9B393' },
      { id: 'olive-cuir', label: { fr: 'Cuir olive', en: 'Olive leather', ar: 'جلد زيتوني' }, swatch: '#555A3E' },
    ],
    image: 'product-pouf-cuir-cognac',
    gallery: ['product-pouf-cuir-cognac', 'land-07', 'cat-poufs-big'],
    alt: {
      fr: 'Pouf rond artisanal en cuir cognac surpiqué sur fond ivoire',
      en: 'Hand-stitched round cognac leather pouf on ivory backdrop',
      ar: 'مقعد بوف دائري من الجلد الكونياك المطرز يدوياً',
    },
    related: ['tapis-berbere-laine', 'banquette-basse-henne', 'lanterne-laiton-ajoure'],
  },
  {
    id: 'tapis-berbere-laine',
    slug: 'tapis-berbere-laine',
    sample: true,
    category: 'poufs',
    styles: ['boheme', 'oriental', 'henne', 'jardin'],
    finishFamily: 'lin',
    name: {
      fr: 'Tapis berbère tissé main en laine écrue',
      en: 'Handwoven Natural Wool Berber Rug',
      ar: 'سجاد بربري منسوج يدوياً من الصوف الطبيعي',
    },
    description: {
      fr: 'Laine naturelle écrue rehaussée de fins losanges brun-olive. Ancre instantanément un salon lounge en plein air ou sous les dunes.',
      en: 'Natural cream handwoven wool rug with subtle olive-charcoal geometric motifs to anchor outdoor lounges.',
      ar: 'صوف طبيعي بلون عاجي بنقوش هندسية هادئة يجمع عناصر الجلسة الخارجية بدفء وأصالة.',
    },
    dimensions: '300 × 200 cm',
    stock: 28,
    finishes: [
      { id: 'ecru-olive', label: { fr: 'Laine écrue & brun', en: 'Cream & dark olive', ar: 'عاجي وبني داكن' }, swatch: '#E4DDD1' },
      { id: 'kilim-sable', label: { fr: 'Kilim sable & terracotta', en: 'Sand & terracotta kilim', ar: 'كليم رملي وتراكوتا' }, swatch: '#C79B7C' },
    ],
    image: 'product-tapis-berbere-laine',
    gallery: ['product-tapis-berbere-laine', 'land-07', 'land-06'],
    alt: {
      fr: 'Tapis berbère en laine écrue tissée main avec motifs géométriques',
      en: 'Handwoven cream wool Berber rug with understated geometric lines',
      ar: 'سجاد بربري من الصوف العاجي المنسوج يدوياً',
    },
    related: ['pouf-cuir-cognac', 'banquette-basse-henne', 'fauteuil-paon-rotin'],
  },
  {
    id: 'banquette-basse-henne',
    slug: 'banquette-basse-henne',
    sample: true,
    category: 'poufs',
    styles: ['henne', 'oriental'],
    finishFamily: 'velours',
    name: {
      fr: 'Banquette basse orientale & coussins brodés',
      en: 'Low Oriental Lounge Banquette & Embroidered Cushions',
      ar: 'جلسة شرقية منخفضة مع وسائد مطرزة',
    },
    description: {
      fr: 'Module de salon bas composé pour les nuits de henné (outia) et réceptions en riad : assise lin ivoire et coussins brodés fil d’or, carmin et émeraude.',
      en: 'Modular low banquette curated for Tunisian henna nights (outia) and riad receptions, dressed in ivory linen and gold-embroidered cushions.',
      ar: 'جلسة عربية منخفضة مصممة لليالي الحناء والوطية واستقبالات الرياض، مع وسائد مطرزة بخيوط الذهب والقرمزي.',
    },
    dimensions: 'L 180 × P 85 × H 42 cm (modulaire)',
    stock: 24,
    finishes: [
      { id: 'carmin-or', label: { fr: 'Carmin, or & ivoire', en: 'Crimson, gold & ivory', ar: 'قرمزي وذهبي وعاجي' }, swatch: '#7D2927' },
      { id: 'emeraude-or', label: { fr: 'Émeraude & or', en: 'Emerald & gold', ar: 'زمردي وذهبي' }, swatch: '#224C3C' },
    ],
    image: 'product-banquette-basse-henne',
    gallery: ['product-banquette-basse-henne', 'hero-05', 'land-06'],
    alt: {
      fr: 'Banquette basse de nuit de henné avec coussins brodés rouge et or',
      en: 'Low henna-night lounge banquette with embroidered red and gold cushions',
      ar: 'جلسة منخفضة لليلة الحناء مع وسائد مطرزة بالأحمر والذهبي',
    },
    related: ['lanterne-laiton-ajoure', 'tapis-berbere-laine', 'pouf-cuir-cognac'],
  },
];
