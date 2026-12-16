import { MetadataRoute } from 'next';
import { observatoryInstruments } from '@/data/observatory';

const BASE_URL = 'https://www.khayali.xyz';

// Static routes with their priorities and change frequencies
const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: BASE_URL + '/book-of-butterflies', changeFrequency: 'monthly', priority: 0.8 },
  { url: BASE_URL + '/the-net', changeFrequency: 'monthly', priority: 0.8 },
  { url: BASE_URL + '/visit', changeFrequency: 'monthly', priority: 0.8 },
  { url: BASE_URL + '/ding-dong-gold', changeFrequency: 'monthly', priority: 0.8 },
  { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  { url: `${BASE_URL}/music`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE_URL}/podcasts`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
  { url: `${BASE_URL}/something-there-is`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: `${BASE_URL}/playspace`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: `${BASE_URL}/observatory`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: `${BASE_URL}/blogs`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  { url: `${BASE_URL}/labs`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  { url: `${BASE_URL}/worldworkshop`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  { url: `${BASE_URL}/worldworkshop/living-world`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...STATIC_ROUTES, ...['three-body', ...Object.keys(observatoryInstruments)].map(instrument => ({
    url: `${BASE_URL}/observatory/${instrument}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))];
}
