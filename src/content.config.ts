import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';
import { sampleProducts } from './data/sample-products';

const localizedTextSchema = z.object({
  en: z.string(),
  fr: z.string(),
  ar: z.string(),
});

const localizedListSchema = z.object({
  en: z.array(z.string()),
  fr: z.array(z.string()),
  ar: z.array(z.string()),
});

const products = defineCollection({
  loader: async () => sampleProducts,
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    sample: z.boolean().default(true),
    category: z.enum([
      'seating',
      'sofas',
      'tables',
      'linen',
      'tableware',
      'lighting',
      'decor',
      'poufs',
    ]),
    styles: z.array(z.string()),
    finishFamily: z.enum(['gold', 'velvet', 'wood', 'linen', 'crystal', 'brass', 'leather', 'rattan']),
    name: localizedTextSchema,
    description: localizedTextSchema,
    dimensions: z.string(),
    stock: z.number(),
    finishes: z.array(
      z.object({
        id: z.string(),
        label: localizedTextSchema,
        swatch: z.string(),
      })
    ),
    image: z.string(),
    gallery: z.array(z.string()),
    alt: localizedTextSchema,
    related: z.array(z.string()),
    featured: z.boolean().optional(),
  }),
});

const categories = defineCollection({
  loader: file('src/content/categories.json'),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    number: z.string(),
    title: localizedTextSchema,
    description: localizedTextSchema,
    bigImage: z.string(),
    thumbImage: z.string(),
    alt: localizedTextSchema,
  }),
});

const styles = defineCollection({
  loader: file('src/content/styles.json'),
  schema: z.object({
    id: z.string(),
    number: z.string(),
    title: localizedTextSchema,
    description: localizedTextSchema,
    image: z.string(),
    alt: localizedTextSchema,
  }),
});

const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    number: z.string(),
    title: localizedTextSchema,
    short: localizedTextSchema,
    heroImage: z.string(),
    alt: localizedTextSchema,
    body: localizedTextSchema,
    included: localizedListSchema,
    steps: localizedListSchema,
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    placeholder: z.boolean().default(true),
    year: z.string().default('[YEAR]'),
    ratio: z.enum(['3:4', '3:2', '4:5', '1:1']),
    title: localizedTextSchema,
    type: localizedTextSchema,
    place: localizedTextSchema,
    guests: z.string(),
    date: localizedTextSchema,
    coverImage: z.string(),
    heroImage: z.string(),
    alt: localizedTextSchema,
    story: localizedListSchema,
    gallery: z.array(z.string()),
    productsUsed: z.array(z.string()),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: z.object({
    id: z.string(),
    todoConfirm: z.boolean().default(true),
    question: localizedTextSchema,
    answer: localizedTextSchema,
  }),
});

const story = defineCollection({
  loader: file('src/content/story.json'),
  schema: z.object({
    id: z.string(),
    number: z.string(),
    year: z.string(),
    metric: z.string(),
    todoConfirm: z.boolean().default(true),
    title: localizedTextSchema,
    body: localizedTextSchema,
    image: z.string(),
    videoId: z.string().optional(),
    alt: localizedTextSchema,
  }),
});

const figures = defineCollection({
  loader: file('src/content/figures.json'),
  schema: z.object({
    id: z.string(),
    value: z.string(),
    placeholder: z.boolean().default(true),
    todoConfirm: z.boolean().default(true),
    label: localizedTextSchema,
  }),
});

const partners = defineCollection({
  loader: file('src/content/partners.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    logo: z.string(),
    url: z.string().optional(),
  }),
});

export const collections = {
  products,
  categories,
  styles,
  services,
  projects,
  faq,
  story,
  figures,
  partners,
};
