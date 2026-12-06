export type ProductCategory =
  | 'Sandalwood'
  | 'Rose'
  | 'Mogra'
  | 'Lavender'
  | 'Jasmine'
  | 'Premium Agarbatti'
  | 'Dhoop Sticks'
  | 'Puja Essentials';

export interface PackVariant {
  label: string;
  weight: string;
  stickCount: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  fullDescription: string;
  price: number;
  image: string;
  imageAlt: string;
  burnTime: string;
  intensity: 'Gentle' | 'Balanced' | 'Rich';
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  ritualUse: string;
  tag?: string;
  featured?: boolean;
  variants: PackVariant[];
  recommendedIds: string[];
}

export interface RitualRecommendation {
  id: string;
  occasion: string;
  timeOfDay: string;
  description: string;
  productId: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  whatsappPrompt: string;
}

export interface SampleTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  favoriteProduct: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CATEGORIES: readonly ('All' | ProductCategory)[] = [
  'All',
  'Sandalwood',
  'Rose',
  'Mogra',
  'Lavender',
  'Jasmine',
  'Premium Agarbatti',
  'Dhoop Sticks',
  'Puja Essentials',
] as const;

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_incense_divinity_1796593457335.jpg',
  sandalwood: '/src/assets/images/product_sandalwood_agarbatti_1796593457887.jpg',
  floralRoseMogra: '/src/assets/images/product_floral_rose_mogra_1796593457829.jpg',
  lavenderJasmine: '/src/assets/images/product_lavender_jasmine_1796593459464.jpg',
  dhoopPuja: '/src/assets/images/product_dhoop_puja_ritual_1796593461276.jpg',
  craftsmanship: '/src/assets/images/story_craftsmanship_atelier_1796593461402.jpg',
} as const;

/**
 * Centralized Product Catalog for Raj Sugandhalay.
 * Edit names, descriptions, prices, pack sizes, or imagery here to update the storefront.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'royal-mysore-sandalwood',
    name: 'Royal Mysore Sandalwood Agarbatti',
    category: 'Sandalwood',
    shortDescription:
      'Creamy heartwood sandalwood folded with warm amber resin for deep stillness and temple-grade calm.',
    fullDescription:
      'Hand-rolled using aged Mysore sandalwood powder, natural halmaddi resin, and slow-macerated wood oils. Releases an unhurried, creamy woody veil that anchors morning prayers and contemplative evenings.',
    price: 240,
    image: BRAND_IMAGES.sandalwood,
    imageAlt: 'Royal Mysore Sandalwood Agarbatti bundled with golden cord beside raw sandalwood heartwood',
    burnTime: '50–55 mins per stick',
    intensity: 'Rich',
    notes: {
      top: 'Dry Cedar, Warm Cardamom',
      heart: 'Mysore Sandalwood Heartwood',
      base: 'Golden Amber, Sacred Resin',
    },
    ritualUse: 'Morning Puja, Meditation & Evening Serenity',
    tag: 'Signature',
    featured: true,
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 240 },
      { label: 'Family Jar', weight: '250g', stickCount: '160 Sticks', price: 540 },
      { label: 'Royal Gift Box', weight: '400g + Brass Holder', stickCount: '240 Sticks', price: 890 },
    ],
    recommendedIds: ['imperial-oud-kesar', 'temple-sambrani-dhoop'],
  },
  {
    id: 'kannauj-damask-rose',
    name: 'Kannauj Damask Rose Agarbatti',
    category: 'Rose',
    shortDescription:
      'Velvety Indian gulab petals distilled in traditional copper degs, softened by honeyed wood.',
    fullDescription:
      'Inspired by the dawn harvests of Kannauj, each stick captures the lush, dewy warmth of crushed damask rose petals balanced against a whisper of sweet vetiver and sandalwood base.',
    price: 210,
    image: BRAND_IMAGES.floralRoseMogra,
    imageAlt: 'Kannauj Damask Rose Agarbatti arranged on brushed brass tray with fresh crimson rose petals',
    burnTime: '45–50 mins per stick',
    intensity: 'Balanced',
    notes: {
      top: 'Fresh Rose Petals, Morning Dew',
      heart: 'Kannauj Gulab Attar, Geranium',
      base: 'Soft Honeyed Wood, White Musk',
    },
    ritualUse: 'Welcoming Guests, Festive Gatherings & Daily Devotion',
    tag: 'Bestseller',
    featured: true,
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 210 },
      { label: 'Family Jar', weight: '250g', stickCount: '160 Sticks', price: 480 },
      { label: 'Festive Trio', weight: '300g Assorted', stickCount: '195 Sticks', price: 620 },
    ],
    recommendedIds: ['sacred-mogra-blossom', 'royal-mysore-sandalwood'],
  },
  {
    id: 'sacred-mogra-blossom',
    name: 'Sacred Mogra Blossom Agarbatti',
    category: 'Mogra',
    shortDescription:
      'Opulent twilight mogra garlands woven into a luminous, soothing floral trail for home sanctuaries.',
    fullDescription:
      'Celebrates the intoxicating sweetness of freshly strung Indian mogra buds. Crafted for a clean, charcoal-free burn that fills living spaces and prayer rooms with pure floral radiance.',
    price: 220,
    image: BRAND_IMAGES.floralRoseMogra,
    imageAlt: 'Sacred Mogra Blossom Agarbatti displayed alongside white mogra flower buds on warm stone',
    burnTime: '45–50 mins per stick',
    intensity: 'Rich',
    notes: {
      top: 'Green Stem, Crushed White Buds',
      heart: 'Pure Indian Mogra Absolute',
      base: 'Warm Benzoin, Soft Sandalwood',
    },
    ritualUse: 'Evening Aarti, Home Refreshment & Festive Evenings',
    featured: true,
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 220 },
      { label: 'Family Jar', weight: '250g', stickCount: '160 Sticks', price: 495 },
      { label: 'Gift Tin', weight: '200g Keepsake Tin', stickCount: '130 Sticks', price: 450 },
    ],
    recommendedIds: ['moonlit-jasmine-masala', 'kannauj-damask-rose'],
  },
  {
    id: 'himalayan-calm-lavender',
    name: 'Himalayan Calm Lavender Agarbatti',
    category: 'Lavender',
    shortDescription:
      'Crisp mountain lavender blossoms tempered with gentle herbal sage to unwind the mind after dusk.',
    fullDescription:
      'Blended with high-altitude lavender oil and mild botanical binders for a serene, low-smoke finish. Ideal for restorative reading hours, yoga studios, and peaceful sleep rituals.',
    price: 230,
    image: BRAND_IMAGES.lavenderJasmine,
    imageAlt: 'Himalayan Calm Lavender Agarbatti resting in a stoneware holder beside dried lavender sprigs',
    burnTime: '45 mins per stick',
    intensity: 'Gentle',
    notes: {
      top: 'Fresh Bergamot, Crushed Lavender',
      heart: 'Wild Highland Lavender, Clary Sage',
      base: 'Clean Cedarwood, Warm Tonka',
    },
    ritualUse: 'Yoga, Mindful Unwinding & Evening Relaxation',
    featured: true,
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 230 },
      { label: 'Studio Pack', weight: '250g', stickCount: '160 Sticks', price: 520 },
    ],
    recommendedIds: ['moonlit-jasmine-masala', 'royal-mysore-sandalwood'],
  },
  {
    id: 'moonlit-jasmine-masala',
    name: 'Moonlit Jasmine Masala Agarbatti',
    category: 'Jasmine',
    shortDescription:
      'Delicate night-blooming chameli petals infused into hand-rolled flora masala sticks.',
    fullDescription:
      'Captures the serene grace of courtyard jasmine at twilight. Rolled by hand with aromatic herbs and floral oils so the fragrance lingers softly in drapery and timber long after the ember rests.',
    price: 225,
    image: BRAND_IMAGES.lavenderJasmine,
    imageAlt: 'Moonlit Jasmine Masala Agarbatti with fresh white star jasmine flowers on sandstone',
    burnTime: '50 mins per stick',
    intensity: 'Balanced',
    notes: {
      top: 'Crisp Citrus Blossom, Dewy Leaf',
      heart: 'Night-Blooming Chameli Jasmine',
      base: 'Smooth Sandalwood, Vanilla Bean',
    },
    ritualUse: 'Evening Living Spaces, Meditation & Gifting',
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 225 },
      { label: 'Family Jar', weight: '250g', stickCount: '160 Sticks', price: 510 },
    ],
    recommendedIds: ['sacred-mogra-blossom', 'himalayan-calm-lavender'],
  },
  {
    id: 'imperial-oud-kesar',
    name: 'Imperial Oud & Kesar Reserve',
    category: 'Premium Agarbatti',
    shortDescription:
      'Our flagship royal reserve pairing Kashmiri saffron strands, aged oudh, and temple spices.',
    fullDescription:
      'Macerated over 21 days in small batches, Imperial Oud & Kesar Reserve embodies the pinnacle of Raj Sugandhalay perfumery. Deep, smoky, and opulent—crafted for celebratory occasions and grand spaces.',
    price: 380,
    image: BRAND_IMAGES.hero,
    imageAlt: 'Imperial Oud and Kesar Reserve burning agarbatti in a hammered brass vessel with glowing saffron ember',
    burnTime: '60 mins per stick',
    intensity: 'Rich',
    notes: {
      top: 'Kashmiri Saffron, Nutmeg',
      heart: 'Smoked Agarwood Oudh, Velvet Rose',
      base: 'Labdanum, Mysore Sandalwood, Musk',
    },
    ritualUse: 'Special Celebrations, Luxury Gifting & Statement Spaces',
    tag: 'Royal Reserve',
    featured: true,
    variants: [
      { label: 'Atelier Box', weight: '100g', stickCount: '55 Hand-Rolled Sticks', price: 380 },
      { label: 'Collector Chest', weight: '250g + Brass Ash Catcher', stickCount: '140 Sticks', price: 920 },
    ],
    recommendedIds: ['royal-mysore-sandalwood', 'shahi-flora-darbar'],
  },
  {
    id: 'shahi-flora-darbar',
    name: 'Shahi Flora Darbar Agarbatti',
    category: 'Premium Agarbatti',
    shortDescription:
      'Heritage palace masala blend of aromatic resins, wild honey, spices, and pure flower oils.',
    fullDescription:
      'An heirloom recipe reminiscent of royal Indian courts. Thick hand-rolled masala sticks release a rich, celebratory bouquet that transforms any room into a warm sanctuary.',
    price: 320,
    image: BRAND_IMAGES.craftsmanship,
    imageAlt: 'Shahi Flora Darbar hand-rolled masala agarbatti drying beside bowls of sandalwood and botanicals',
    burnTime: '55–60 mins per stick',
    intensity: 'Rich',
    notes: {
      top: 'Warm Clove Bud, Wild Honey',
      heart: 'Palace Florals, Sweet Patchouli',
      base: 'Aged Frankincense, Sandalwood',
    },
    ritualUse: 'Festive Pujas, Evening Hosting & Temple Offerings',
    tag: 'Hand-Rolled',
    variants: [
      { label: 'Atelier Box', weight: '100g', stickCount: '55 Sticks', price: 320 },
      { label: 'Value Reserve', weight: '250g', stickCount: '140 Sticks', price: 740 },
    ],
    recommendedIds: ['imperial-oud-kesar', 'temple-sambrani-dhoop'],
  },
  {
    id: 'temple-sambrani-dhoop',
    name: 'Temple Sambrani & Guggal Dhoop Sticks',
    category: 'Dhoop Sticks',
    shortDescription:
      'Bamboo-less pure resin dhoop sticks crafted with sacred loban, guggal, and sandalwood.',
    fullDescription:
      'Rolled completely free of bamboo cores, our Temple Sambrani Dhoop delivers pure, earthy purifying smoke steeped in ancient Vedic tradition. Includes a handcrafted terracotta stand inside every box.',
    price: 260,
    image: BRAND_IMAGES.dhoopPuja,
    imageAlt: 'Temple Sambrani and Guggal bamboo-less dhoop sticks with golden cones and brass puja diya',
    burnTime: '35–40 mins per stick',
    intensity: 'Rich',
    notes: {
      top: 'Sacred Camphor, Pure Loban',
      heart: 'Vedic Guggal Resin, Dried Herbs',
      base: 'Earthy Vetiver, Cedar Bark',
    },
    ritualUse: 'Space Purification, Sandhya Aarti & Festive Rituals',
    tag: 'Bamboo-Free',
    featured: true,
    variants: [
      { label: 'Classic Box', weight: '30 Dhoop Sticks + Stand', stickCount: '30 Sticks', price: 260 },
      { label: 'Temple Pack', weight: '75 Dhoop Sticks + Brass Stand', stickCount: '75 Sticks', price: 590 },
    ],
    recommendedIds: ['bhimseni-camphor-ritual-set', 'chandan-temple-dhoop-cones'],
  },
  {
    id: 'chandan-temple-dhoop-cones',
    name: 'Chandan & Saffron Dhoop Cones',
    category: 'Dhoop Sticks',
    shortDescription:
      'Slow-smoldering sandalwood and kesar cones that release an instant sacred aroma.',
    fullDescription:
      'Hand-pressed from pure sandalwood dust, natural cow ghee essence, and saffron extracts. Lights cleanly within seconds and scents large foyers or home temples effortlessly.',
    price: 195,
    image: BRAND_IMAGES.dhoopPuja,
    imageAlt: 'Chandan and Saffron Dhoop Cones smoldering softly in a terracotta vessel beside brass puja lamps',
    burnTime: '25–30 mins per cone',
    intensity: 'Balanced',
    notes: {
      top: 'Saffron Mist, Warm Nutmeg',
      heart: 'Pure Chandan Wood',
      base: 'Soft Resin, Sweet Balm',
    },
    ritualUse: 'Quick Morning Prayers & Entrance Welcome Rituals',
    variants: [
      { label: 'Jar of 40', weight: '40 Cones + Holder', stickCount: '40 Cones', price: 195 },
      { label: 'Family Jar of 100', weight: '100 Cones + Holder', stickCount: '100 Cones', price: 430 },
    ],
    recommendedIds: ['temple-sambrani-dhoop', 'royal-mysore-sandalwood'],
  },
  {
    id: 'bhimseni-camphor-ritual-set',
    name: 'Pure Bhimseni Camphor & Brass Diya Set',
    category: 'Puja Essentials',
    shortDescription:
      '100% pine-derived crystalline Bhimseni camphor paired with a hand-polished brass aarti diya.',
    fullDescription:
      'Authentic, soot-free Bhimseni camphor crystals that burn completely with an uplifting cooling aroma, presented alongside an heirloom-weight solid brass diya for daily sacred worship.',
    price: 490,
    image: BRAND_IMAGES.dhoopPuja,
    imageAlt: 'Pure Bhimseni Camphor crystals in a carved brass bowl paired with a glowing antique brass diya lamp',
    burnTime: 'Pure Soot-Free Burn',
    intensity: 'Rich',
    notes: {
      top: 'Crisp Pine Forest, Pure Camphor',
      heart: 'Cooling Eucalyptus Mist',
      base: 'Clean Sacred Air',
    },
    ritualUse: 'Daily Aarti, Housewarming & Festive Puja',
    tag: 'Puja Essential',
    variants: [
      { label: 'Camphor Jar Only', weight: '150g Pure Crystals', stickCount: '150g Jar', price: 290 },
      { label: 'Complete Aarti Set', weight: '150g Camphor + Solid Brass Diya', stickCount: 'Gift Boxed', price: 490 },
    ],
    recommendedIds: ['temple-sambrani-dhoop', 'devotional-festival-hamper'],
  },
  {
    id: 'devotional-festival-hamper',
    name: 'Shubh Aarambh Puja Essentials Hamper',
    category: 'Puja Essentials',
    shortDescription:
      'Curated devotional gift box uniting Mysore Sandalwood, Mogra, Sambrani Dhoop, and pure Kumkum.',
    fullDescription:
      'Thoughtfully composed for Diwali, weddings, housewarmings, and spiritual milestones. Includes four signature Raj Sugandhalay aromatics, hand-rolled cotton wicks, pure roli-chandan, and a brass incense dish.',
    price: 950,
    image: BRAND_IMAGES.sandalwood,
    imageAlt: 'Shubh Aarambh luxury puja essentials gift box with sandalwood agarbatti and golden accents',
    burnTime: '180+ Total Ritual Hours',
    intensity: 'Balanced',
    notes: {
      top: 'Mogra, Damask Rose, Camphor',
      heart: 'Mysore Sandalwood, Guggal',
      base: 'Amber Resin, Temple Spices',
    },
    ritualUse: 'Festive Gifting, Griha Pravesh & Family Celebrations',
    tag: 'Gift Edition',
    variants: [
      { label: 'Classic Gift Box', weight: '4 Fragrances + Puja Kit', stickCount: 'Complete Set', price: 950 },
      { label: 'Grand Royal Chest', weight: '6 Fragrances + Brass Diya & Holder', stickCount: 'Deluxe Set', price: 1650 },
    ],
    recommendedIds: ['imperial-oud-kesar', 'bhimseni-camphor-ritual-set'],
  },
  {
    id: 'kashi-chandan-velvet',
    name: 'Kashi White Chandan Agarbatti',
    category: 'Sandalwood',
    shortDescription:
      'Delicate, cooling white sandalwood blended with tulsi leaf for serene dawn meditation.',
    fullDescription:
      'A lighter, ethereal expression of sandalwood infused with sacred tulsi essence. Leaves a crisp, contemplative wood trail without overwhelming compact urban apartments.',
    price: 215,
    image: BRAND_IMAGES.sandalwood,
    imageAlt: 'Kashi White Chandan Agarbatti sticks arranged neatly beside pale sandalwood pieces',
    burnTime: '45 mins per stick',
    intensity: 'Gentle',
    notes: {
      top: 'Sacred Tulsi Leaf, White Tea',
      heart: 'White Sandalwood Paste',
      base: 'Soft Cedar, Clean Musk',
    },
    ritualUse: 'Daily Meditation, Study & Calm Workspaces',
    variants: [
      { label: 'Classic Pack', weight: '100g', stickCount: '65 Sticks', price: 215 },
      { label: 'Family Jar', weight: '250g', stickCount: '160 Sticks', price: 490 },
    ],
    recommendedIds: ['royal-mysore-sandalwood', 'himalayan-calm-lavender'],
  },
];

export const RITUAL_RECOMMENDATIONS: RitualRecommendation[] = [
  {
    id: 'morning-devotion',
    occasion: 'Morning Prayer & Sankalpa',
    timeOfDay: '6:00 AM – 9:00 AM',
    description:
      'Begin the day with steady, grounding heartwood and pure resin that clears the air and centers intention.',
    productId: 'royal-mysore-sandalwood',
  },
  {
    id: 'evening-unwinding',
    occasion: 'Evening Sanctuary & Meditation',
    timeOfDay: '6:30 PM – 9:00 PM',
    description:
      'Soften the transition from work to rest with high-altitude lavender and calm botanicals.',
    productId: 'himalayan-calm-lavender',
  },
  {
    id: 'festive-welcoming',
    occasion: 'Festive Hosting & Celebration',
    timeOfDay: 'Special Gatherings',
    description:
      'Dress foyers and courtyards in Kashmiri saffron, royal oudh, and temple flora for unforgettable warmth.',
    productId: 'imperial-oud-kesar',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'discovery-trio',
    title: 'The Sacred Discovery Trio',
    subtitle: 'Signature Home Introduction',
    description:
      'Pair any three 100g packs from Sandalwood, Rose, Mogra, Lavender, or Jasmine and receive a handcrafted brass ash catcher on WhatsApp orders.',
    highlight: 'Complimentary Brass Holder on 3-Pack Bundles',
    whatsappPrompt:
      'Hello Raj Sugandhalay, I would like to enquire about The Sacred Discovery Trio bundle with the complimentary brass holder.',
  },
  {
    id: 'festive-corporate',
    title: 'Festive, Wedding & Temple Bulk Orders',
    subtitle: 'Bespoke Gifting & Wholesale',
    description:
      'Custom ribbon-wrapped hampers and wholesale cartons crafted fresh to order for Diwali, weddings, temples, and boutique retailers across India.',
    highlight: 'Direct Factory Pricing on 20+ Boxes',
    whatsappPrompt:
      'Hello Raj Sugandhalay, I am interested in bulk or festive gifting orders. Please share your wholesale catalog and pricing.',
  },
];

/**
 * Clearly marked sample testimonials per brand guidelines.
 * Replace with verified customer reviews once collected.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    quote:
      'The Mysore Sandalwood masala stick burns cleanly without harsh smoke, and the fragrance rests gently in our prayer room well past noon.',
    author: 'Ananya Deshmukh',
    role: 'Sample Patron Feedback',
    city: 'Pune',
    favoriteProduct: 'Royal Mysore Sandalwood Agarbatti',
  },
  {
    id: 'sample-2',
    quote:
      'We ordered the Shubh Aarambh festive hampers for family gifting over WhatsApp. The packaging felt like a fine perfumery house and every box arrived fresh.',
    author: 'Vikramaditya Mehta',
    role: 'Sample Patron Feedback',
    city: 'Mumbai',
    favoriteProduct: 'Shubh Aarambh Puja Essentials Hamper',
  },
  {
    id: 'sample-3',
    quote:
      'Finally a Mogra and Damask Rose incense that smells like real dawn blossoms rather than synthetic perfume. Our studio guests ask about it every week.',
    author: 'Meera Nair',
    role: 'Sample Patron Feedback',
    city: 'Bengaluru',
    favoriteProduct: 'Sacred Mogra Blossom Agarbatti',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-ordering',
    question: 'How do I place an order with Raj Sugandhalay?',
    answer:
      'Select any fragrance from our collection and click "Order on WhatsApp". Your chosen product and pack size are pre-filled in a direct WhatsApp message to our team, who confirm stock, delivery timelines, and payment options immediately.',
  },
  {
    id: 'faq-burn-time',
    question: 'How long does each agarbatti or dhoop stick burn?',
    answer:
      'Our hand-rolled masala agarbatti sticks burn evenly for 45 to 60 minutes depending on airflow, while our bamboo-free Temple Sambrani dhoop sticks burn for 35 to 40 minutes with rich lingering fragrance.',
  },
  {
    id: 'faq-ingredients',
    question: 'Are your incense sticks made with natural aromatics and low smoke?',
    answer:
      'Yes. We blend traditional wood powders, natural plant resins like halmaddi and guggal, pure essential oils, and botanical petals—avoiding harsh chemical accelerants for a smooth, pleasant breathing experience.',
  },
  {
    id: 'faq-bulk-gifting',
    question: 'Do you accept wholesale, temple supply, or wedding gift orders?',
    answer:
      'Yes, we supply temples, retail stockists, corporate gifting programs, and wedding celebrations with bespoke gift hampers and wholesale pricing. Reach out via WhatsApp or the enquiry form below for a tailored quotation.',
  },
  {
    id: 'faq-shipping',
    question: 'Where do you deliver and how are products packed?',
    answer:
      'We dispatch across India in moisture-sealed inner pouches housed inside rigid aromatic cartons so every stick arrives unbroken and retains its full essential oil freshness.',
  },
];
