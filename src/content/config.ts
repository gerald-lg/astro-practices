import { z, defineCollection } from "astro:content";

const blogPosts = defineCollection({
	schema: z.object({
		title: z.string().min(5).max(100),
		pubDate: z.date(),
    tags: z.array(z.string()).optional(),
    published: z.boolean().default(true),
	}),
});

export const collections = {
  blog: blogPosts
};
