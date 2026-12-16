import catalog from '../data/catalog.json';
import photos from '../data/photos.json';

export const site = {
  name: 'Dishhouse',
  domain: 'dishhouse.in',
  description:
    'Dishhouse makes porcelain and stoneware tableware for hotels, restaurants, caterers and homes — plates, bowls, platters, cups and custom-decorated crockery.',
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

export const cover = (cat) => img(cat.series[0].items[0].code);

export const wa = (msg) => `https://wa.me/${site.contact.wa}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { href: '/collections/', label: 'Collections' },
  { href: '/about/', label: 'About' },
  { href: '/specifications/', label: 'Specifications' },
  { href: '/media/', label: 'Media' },
  { href: '/contact/', label: 'Contact' },
];
