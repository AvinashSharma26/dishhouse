import catalog from '../data/catalog.json';
import photos from '../data/photos.json';

export const site = {
  name: 'Dish House',
  domain: 'dishhouse.in',
  description:
    'Dish House supplies ceramic and stoneware crockery — plates, bowls, platters, cups and custom logo tableware — for hotels, restaurants and homes in India.',
  contact: {
    person: 'Gourav Kumar',
    phone: '+91 85950 46606',
    tel: '+918595046606',
    wa: '918595046606',
  },
};

export const categories = catalog.categories;

export const groups = [...new Set(categories.map((c) => c.group))];

export const allItems = categories.flatMap((c) =>
  c.series.flatMap((s) => s.items.map((i) => ({ ...i, category: c.slug, categoryName: c.name })))
);

export const img = (code) => `/photos/${photos.items[code]}`;

export const photo = (key) => `/photos/${photos.wide[key]}`;

export const lookbook = photos.look.map((f) => `/photos/${f}`);

export const cover = (cat) => (photos.covers?.[cat.slug] ? `/photos/${photos.covers[cat.slug]}` : img(cat.series[0].items[0].code));

export const catalogue = { pdf: '/catalogue/Dish-House-Ceramic-Tableware-Catalogue.pdf', pages: Array.from({ length: 10 }, (_, i) => `/catalogue/page-${String(i + 1).padStart(2, '0')}.webp`), size: '8.9 MB' };

export const wa = (msg) => `https://wa.me/${site.contact.wa}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { href: '/collections/', label: 'Collections' },
  { href: '/about/', label: 'About' },
  { href: '/specifications/', label: 'Specifications' },
  { href: '/catalogue/', label: 'Catalogue' },
  { href: '/contact/', label: 'Contact' },
];

export const siteUrl = 'https://dishhouse.in';

// Search-focused names used for page titles, H1s and descriptions.
const seoNames = {
  plates: 'Ceramic Dinner Plates',
  platters: 'Ceramic Serving Platters',
  bowls: 'Ceramic Bowls',
  'serving-bowls': 'Serving Bowls & Casseroles',
  'cups-saucers': 'Tea Cups, Saucers & Mugs',
  accessories: 'Crockery Accessories',
  'self-design': 'Embossed White Crockery',
  'gold-platinum': 'Gold & Platinum Rim Crockery',
  coloured: 'Coloured Ceramic Dinnerware',
  'nature-inspired': 'Leaf & Nature-Inspired Crockery',
  'exclusive-range': 'Designer Crockery Collection',
  'armed-forces': 'Crested Crockery for Messes',
  'dinner-sets-giftware': 'Dinner Sets & Crockery Gift Sets',
  'blue-ceramic-dinnerware': 'Blue Ceramic Dinnerware Set',
  'earthy-speckled-stoneware': 'Speckled Stoneware Dinnerware',
  'sage-green-dinnerware': 'Sage Green Ceramic Dinnerware',
  'bowls-and-serving': 'Ceramic Serving & Pasta Bowls',
  stoneware: 'Stoneware Plates & Bowls',
};

export const seoFor = (cat) => {
  const h1 = seoNames[cat.slug] || cat.name;
  const desc = `${h1} by Dish House for hotels, restaurants, caterers and homes. ${cat.tagline} Bulk orders and custom logo decoration across India.`;
  return { h1, title: h1.length <= 34 ? `${h1} for Hotels` : h1, description: desc.length > 160 ? desc.slice(0, 157).replace(/\s+\S*$/, '') + '…' : desc };
};

export const faqs = [
  { q: 'Do you supply crockery in bulk to hotels and restaurants?', a: 'Yes. Dish House supplies ceramic and stoneware plates, bowls, platters, cups and accessories in bulk for hotels, restaurants, cafés, caterers and banquet halls. Share the pieces and quantities you need on WhatsApp or by phone and we will send pricing and lead time.' },
  { q: 'Can you print our logo or crest on the crockery?', a: 'Yes. We offer custom decoration with your logo, crest, monogram or colours on most of our shapes. We first make a sample for your approval, then move to production.' },
  { q: 'Is Dish House crockery dishwasher and microwave safe?', a: 'Plain-white and colour-glazed ceramic pieces are made for commercial dishwashers and microwaves. Pieces decorated with real gold or platinum should be hand-washed and must not be used in a microwave.' },
  { q: 'What is the difference between ceramic and stoneware?', a: 'Ceramic is bright white, dense and fine, ideal for hotels, banquets and fine dining. Stoneware is heavier and earthy, with reactive glazes that make every piece slightly different, ideal for cafés and rustic tables.' },
  { q: 'Do you make crested crockery for armed forces messes?', a: 'Yes. We produce crested dinner plates, quarter plates, bowls and cups for officers’ messes, regiments and clubs, using your insignia in fired-on colour or gold.' },
  { q: 'How do I get a quote or catalogue?', a: `Message us on WhatsApp or call ${site.contact.person} on ${site.contact.phone}. You can also download our catalogue as a PDF from the Catalogue page. Tell us the items, quantities and delivery location, and we will share prices and timelines.` },
];
