import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { articleStructureFrontmatterSchema } from './lib/articleFrontmatterBlocks.mjs';

/** URL file: stable sous Windows / POSIX pour le loader glob. */
const blogContentDir = new URL('./content/blog', import.meta.url);

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: blogContentDir, pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			shareTitle: z.string().optional(),
			shareDescription: z.string().optional(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			/** Liens Amazon (recherches affiliées) affichés dans la colonne latérale de l’article */
			amazonPreset: z
				.enum([
					'general',
					'mbot',
					'mbot2',
					'mbotVs',
					'matatalab',
					'sansEcran',
					'codeyRocky',
					'cyberpi',
					'raspberry',
					'eilik',
					'scratch',
					'lego',
					'pythonTests',
				])
				.optional(),
			/** Maillage interne : articles mis en avant dans la colonne 1/3 */
			relatedLinks: z
				.array(
					z.object({
						title: z.string(),
						href: z.string(),
					}),
				)
				.optional(),
			/** Série pédagogique (ex. « Python », « Bataille navale ») — hubs /programmation/… */
			series: z.string().optional(),
			/** Ordre dans la série (1, 2, …) */
			seriesOrder: z.number().int().optional(),
			/** Étiquettes (affichage / filtrage futur) */
			tags: z.array(z.string()).optional(),
			/** Quatre catégories par article — liens vers /categorie/[slug]/ */
			categories: z.array(z.string()).length(4),
			articleTheme: z.enum(['refonte']).optional(),
			...articleStructureFrontmatterSchema.shape,
		}),
});

const domotiqueContentDir = new URL('./content/domotique', import.meta.url);

const domotique = defineCollection({
	loader: glob({ base: domotiqueContentDir, pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		category: z.enum(['debuter', 'home-assistant', 'esp32', 'guides-achat', 'robots-aspirateurs']),
		products: z.array(z.string()).optional(),
		priority: z.number().optional(),
		articleTheme: z.enum(['refonte']).optional(),
		...articleStructureFrontmatterSchema.shape,
	}),
});

export const collections = { blog, domotique };
