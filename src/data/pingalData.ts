export interface ProductItem {
  id: string;
  index: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  description: string;
  ingredientsPlaceholder: string;
  weightPlaceholder: string;
  flavourNote: string;
  textureNote: string;
  servingIdea: string;
  image: string;
  imageAlt: string;
  accentHex: string;
}

export interface BrandValueItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconName: 'leaf' | 'award' | 'sparkles' | 'sun';
}

export interface StoryChapter {
  id: string;
  index: string;
  title: string;
  placeholderLabel: string;
  body: string;
}

export interface SocialPostItem {
  id: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  aspectFocus?: string;
}

/**
 * Editable Brand Configuration
 * Update these values with your live business details whenever ready.
 */
export const BRAND_CONFIG = {
  name: 'PINGAL',
  tagline: 'Goodness in Every Spoon.',
  announcement: {
    text: 'Discover the goodness of PINGAL.',
    secondaryLinkText: 'Enquire to purchase',
    secondaryLinkHref: '#contact',
  },
  contact: {
    whatsappNumber: '916354584612',
    whatsappDisplayPlaceholder: '+91 63545 84612',
    whatsappIsPlaceholder: false,
    email: 'pingalfood@gmail.com',
    phone: '+91 63545 84612',
    location: '' as string,
    instagramHandle: '@pingal_butterno5',
    instagramUrl:
      'https://www.instagram.com/pingal_butterno5?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw==',
  },
  heroImage: {
    src: '/src/assets/images/hero_pingal_collection_1795957940414.jpg',
    alt: 'PINGAL collection of five glass nut butter jars with matte black lids and cream labels arranged on warm travertine stone with roasted peanuts, almonds, cashews, pistachios, walnuts, and a wooden spoon',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Products', href: '#products' },
  { label: 'Why PINGAL', href: '#why-pingal' },
  { label: 'Contact', href: '#contact' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pure-peanut-butter',
    index: '01',
    name: 'Pure Peanut Butter',
    shortName: 'Peanut',
    categoryLabel: 'Roasted Peanut Spread',
    description:
      'A classic, deeply satisfying nut butter with a warm roasted peanut aroma and a smooth, comforting finish suited to every table.',
    ingredientsPlaceholder: 'Peanuts',
    weightPlaceholder: '',
    flavourNote: 'Warm, familiar roasted nuttiness with a balanced savoury-sweet finish.',
    textureNote: 'Smooth and generously spoonable straight from the glass jar.',
    servingIdea: 'Spread over warm sourdough toast, swirl into morning oats, or enjoy by the spoon.',
    image: '/src/assets/images/pingal_peanut_butter_1795957943487.jpg',
    imageAlt: 'PINGAL Pure Peanut Butter in a clear glass jar with matte black lid and cream label beside whole peanuts on travertine stone',
    accentHex: '#B68545',
  },
  {
    id: 'pure-almond-butter',
    index: '02',
    name: 'Pure Almond Butter',
    shortName: 'Almond',
    categoryLabel: 'Velvety Almond Spread',
    description:
      'Rich, rounded almond character with a delicate toasted warmth and a silky consistency crafted for effortless everyday enjoyment.',
    ingredientsPlaceholder: 'Almonds',
    weightPlaceholder: '',
    flavourNote: 'Toasted almond depth with naturally subtle warmth and clean finish.',
    textureNote: 'Velvety, fine-milled body that melts smoothly onto warm food.',
    servingIdea: 'Drizzle over sliced fruit, stir into warm porridge, or pair with crisp crackers.',
    image: '/src/assets/images/pingal_almond_butter_1795957942107.jpg',
    imageAlt: 'PINGAL Pure Almond Butter in a clear glass jar with matte black lid and cream label beside whole almonds on travertine stone',
    accentHex: '#8E6242',
  },
  {
    id: 'pure-cashew-butter',
    index: '03',
    name: 'Pure Cashew Butter',
    shortName: 'Cashew',
    categoryLabel: 'Creamy Cashew Spread',
    description:
      'Delicately sweet, pale ivory, and luxuriously creamy—bringing the soft, mellow richness of cashews into a versatile pantry jar.',
    ingredientsPlaceholder: 'Cashews',
    weightPlaceholder: '',
    flavourNote: 'Gentle, buttery sweetness with a clean, mellow nut profile.',
    textureNote: 'Exceptionally silky and pale cream in tone.',
    servingIdea: 'Blend into smoothies, fold into warm breakfast bowls, or spread onto freshly baked bread.',
    image: '/src/assets/images/pingal_cashew_butter_1795957945048.jpg',
    imageAlt: 'PINGAL Pure Cashew Butter in a clear glass jar with matte black lid and cream label beside whole cashews on travertine stone',
    accentHex: '#D1BC9B',
  },
  {
    id: 'pure-pistachio-butter',
    index: '04',
    name: 'Pure Pistachio Butter',
    shortName: 'Pistachio',
    categoryLabel: 'Rich Pistachio Spread',
    description:
      'Distinctively aromatic and naturally olive-hued, offering the unmistakable, indulgent character of pistachios in every spoonful.',
    ingredientsPlaceholder: 'Pistachios',
    weightPlaceholder: '',
    flavourNote: 'Fragrant, refined pistachio richness with an unmistakably distinct aroma.',
    textureNote: 'Lush, full-bodied spread with natural emerald-olive colour.',
    servingIdea: 'Spoon over pastries, yogurt bowls, desserts, or savour directly as an afternoon treat.',
    image: '/src/assets/images/pingal_pistachio_butter_1795957943489.jpg',
    imageAlt: 'PINGAL Pure Pistachio Butter in a clear glass jar with matte black lid and cream label beside shelled green pistachios on travertine stone',
    accentHex: '#6F7D46',
  },
  {
    id: 'pure-walnut-butter',
    index: '05',
    name: 'Pure Walnut Butter',
    shortName: 'Walnut',
    categoryLabel: 'Earthy Walnut Spread',
    description:
      'Deep, earthy, and quietly sophisticated—highlighting the nuanced warmth of walnuts for those who appreciate bold, grounded flavours.',
    ingredientsPlaceholder: 'Walnuts',
    weightPlaceholder: '',
    flavourNote: 'Earthy, softly toasted walnut character with an elegant lingering depth.',
    textureNote: 'Rich, creamy spread with a warm amber-brown hue.',
    servingIdea: 'Pair with honey on crusty bread, swirl into baked oats, or serve alongside fresh figs and apples.',
    image: '/src/assets/images/pingal_walnut_butter_1795957945045.jpg',
    imageAlt: 'PINGAL Pure Walnut Butter in a clear glass jar with matte black lid and cream label beside walnut halves on travertine stone',
    accentHex: '#654735',
  },
];

export const BRAND_VALUES: BrandValueItem[] = [
  {
    id: 'thoughtful-ingredients',
    index: '01',
    title: 'Thoughtful Ingredients',
    description:
      'Every PINGAL jar centres on the natural character of the nut itself—celebrating simple, recognizable food without unnecessary complication.',
    iconName: 'leaf',
  },
  {
    id: 'quality-focused',
    index: '02',
    title: 'Quality-Focused Approach',
    description:
      'From selecting nuts for flavour consistency to presenting every spread in clean glass jars with matte black lids, care shows in every detail.',
    iconName: 'award',
  },
  {
    id: 'rich-nutty-flavours',
    index: '03',
    title: 'Rich Nutty Flavours',
    description:
      'Whether it is the comfort of peanut, the delicacy of cashew, or the aroma of pistachio, each variety delivers true, distinct taste.',
    iconName: 'sparkles',
  },
  {
    id: 'everyday-moments',
    index: '04',
    title: 'Made for Everyday Moments',
    description:
      'Designed to feel just as natural at a quiet weekday breakfast as it does on a weekend brunch table or shared as a thoughtful gift.',
    iconName: 'sun',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'how-it-started',
    index: '01',
    title: 'How PINGAL Started',
    placeholderLabel: 'Editable brand origin',
    body: 'Share the true beginning of PINGAL here—the moment the idea first took shape, the kitchen experiments, and what inspired the very first jar of nut butter.',
  },
  {
    id: 'the-inspiration',
    index: '02',
    title: 'The Inspiration Behind the Brand',
    placeholderLabel: 'Editable inspiration',
    body: 'PINGAL was envisioned around a quiet appreciation for honest flavours and timeless simplicity—turning everyday nut spreads into something you genuinely look forward to opening.',
  },
  {
    id: 'the-people',
    index: '03',
    title: 'The People Behind the Business',
    placeholderLabel: 'Editable team note',
    body: 'Introduce the founders and the people who care for PINGAL day to day. Replace this editable note with your authentic personal introduction and values.',
  },
  {
    id: 'the-vision',
    index: '04',
    title: 'The Brand’s Vision',
    placeholderLabel: 'Editable future vision',
    body: 'To become a trusted staple on kitchen shelves—known for warmth, integrity, and a thoughtfully curated range of nut butters crafted to be shared.',
  },
];

export const SOCIAL_POSTS: SocialPostItem[] = [
  {
    id: 'social-1',
    category: 'Product Photography',
    caption: 'Five glass jars, five distinct nut profiles. The complete PINGAL pantry lineup in warm morning light.',
    image: '/src/assets/images/hero_pingal_collection_1795957940414.jpg',
    imageAlt: 'PINGAL full nut butter lineup arranged on travertine stone',
    imagePosition: 'object-center',
  },
  {
    id: 'social-2',
    category: 'Nut Butter Textures',
    caption: 'A spoonful of velvety pistachio goodness—rich, natural colour and unhurried flavour.',
    image: '/src/assets/images/hero_pingal_collection_1795957940414.jpg',
    imageAlt: 'Close-up of wooden spoon with creamy pistachio butter next to open PINGAL glass jar',
    imagePosition: 'object-[62%_78%]',
    aspectFocus: 'scale-125',
  },
  {
    id: 'social-3',
    category: 'Whole Ingredients',
    caption: 'Pure Almond Butter—warm, toasted depth resting beside whole almonds on natural stone.',
    image: '/src/assets/images/pingal_almond_butter_1795957942107.jpg',
    imageAlt: 'PINGAL Pure Almond Butter jar with scattered whole almonds',
    imagePosition: 'object-center',
  },
  {
    id: 'social-4',
    category: 'Lifestyle Imagery',
    caption: 'Morning essentials made simple: Pure Peanut Butter ready for warm toast and slow starts.',
    image: '/src/assets/images/pingal_peanut_butter_1795957943487.jpg',
    imageAlt: 'PINGAL Pure Peanut Butter jar in soft sunlit kitchen setting',
    imagePosition: 'object-center',
  },
  {
    id: 'social-5',
    category: 'Pantry Favourites',
    caption: 'Silky pale cream Pure Cashew Butter—subtle natural sweetness in our signature cream-labelled glass jar.',
    image: '/src/assets/images/pingal_cashew_butter_1795957945048.jpg',
    imageAlt: 'PINGAL Pure Cashew Butter jar with whole cashews',
    imagePosition: 'object-center',
  },
  {
    id: 'social-6',
    category: 'Behind the Scenes',
    caption: 'Earthy, grounded, and deeply comforting—Pure Walnut Butter photographed on our travertine studio table.',
    image: '/src/assets/images/pingal_walnut_butter_1795957945045.jpg',
    imageAlt: 'PINGAL Pure Walnut Butter jar with walnut halves',
    imagePosition: 'object-center',
  },
];

export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = BRAND_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digitsOnly}?text=${encoded}`;
}
