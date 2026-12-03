import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
    appName: z.string().min(1),
    appStoreUrl: z.string().url(),
    sourceCheckedAt: z.coerce.date(),
    appVersion: z.string().optional(),
    contentType: z.enum(['introduction', 'guide', 'update', 'comparison']).default('guide'),
    disclosure: z.string().min(1).default('이 글은 소개하는 앱을 개발·판매하는 운영자가 작성한 앱 소개·활용 안내입니다.'),
  }),
});

export const collections = { blog };
