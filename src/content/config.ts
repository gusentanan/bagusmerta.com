// 1. Import utilities from `astro:content`
import { defineCollection, z } from "astro:content"

// 2. Define a schema for each collection you'd like to validate.
const projectCollection = defineCollection({
	schema: ({ image }) => z.object({
		draft: z.boolean(),
		title: z.string(),
		description: z.string(),
		image: image().refine((img) => img.width >= 100, {
			message: "Cover image must be at least 100 pixels wide!"
		  }),
		links: z.array(z.object({ label: z.string(), href: z.string() })).min(1),
		tags: z.array(z.string()),
		createdDate: z.string().transform((string) => new Date(string)),
		status: z.enum(['live', 'sunset', 'archived']).optional().default('archived'),
		meta: z.string().optional(),
		role: z.string().optional(),
		category: z.array(z.string()).optional().default([]),
	})
});

const blogCollection = defineCollection({
	schema: ({ image }) => z.object({
	  id: z.number(),
	  title: z.string(),
	  description: z.string(),
	  date: z.date(),
	  banner: image().refine((img) => img.width >= 1080, {
		message: "Cover image must be at least 1080 pixels wide!"
	  }),
	  readCount: z.string(),
	  tags: z.array(z.string()),
	})
  });


const bookmarkCollection = defineCollection({
	schema: ({}) => z.object({
		id: z.number(),
		title: z.string(),
		description: z.string(),
		link: z.string(),
		tags: z.array(z.string()),
		type: z.enum(['read', 'tool', 'book', 'site']).optional().default('read'),
		year: z.number().optional(),
	})
});

const niceWordsCollection = defineCollection({
	schema: ({image}) => z.object({
		id: z.number(),
		words: z.string(),
		name: z.string(),
		workplace: z.string(),
		image: z.string()
	})
});

// 3. Export a single `collections` object to register your collection(s)
export const collections = {
	blog: blogCollection,
	project: projectCollection,
	bookmark: bookmarkCollection,
	nicewords: niceWordsCollection
  };
