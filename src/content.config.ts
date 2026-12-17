import { z } from "astro/zod"
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const projectsCollection = defineCollection({
  // Grabs every .md/.mdx under src/content/projects. Nesting one level deep
  // (e.g. aeolus/control.mdx) makes that file a subpage of the `aeolus` project.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),

  schema: () => z.object({
    // --- every page ---
    title: z.string(),
    showHero: z.boolean().default(false),
    statusLabel: z.string().optional(),
    statusDot: z.boolean().default(false),

    // --- top-level project pages: drives the project cards and <head> ---
    description: z.string().optional(),
    dateRange: z.string().optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    isVideo: z.boolean().default(false),
    /** Object-position for the hero crop. Mapped to a static Tailwind class in ProjectLayout. */
    heroPosition: z.enum(['top', 'center', 'bottom']).default('center'),
    /** A transparent cutout (subject with its background removed). When set, the hero
     *  shows it on the right over a plain dark backdrop instead of `cover`. */
    heroCutout: z.string().optional(),
    /** A short muted loop (.webm, with an .mp4 of the same name beside it) shown framed on the
     *  right of the hero, beside the title. Takes the place of `heroCutout` and `cover` there. */
    heroVideo: z.string().optional(),
    /** Still frame for `heroVideo`: shown before it plays, and instead of it for reduced motion. */
    heroPoster: z.string().optional(),
    /** Screen-reader description of `heroVideo`. */
    heroVideoAlt: z.string().optional(),
    /** A short muted loop (.webm, with an .mp4 of the same name beside it) for the large
     *  project card only, in place of `cover` there. The project page hero is unaffected. */
    cardVideo: z.string().optional(),
    /** Still frame for `cardVideo`: the card's blurred backdrop, and shown for reduced motion. */
    cardPoster: z.string().optional(),
    /** 'compact' shortens the hero banner so content starts above the fold. */
    heroSize: z.enum(['full', 'compact']).default('full'),
    /** Hide from /projects while keeping the page routable. */
    hidden: z.boolean().default(false),
    /** Heading above the sidebar nav. Defaults to "On This Page". */
    sidebarTitle: z.string().optional(),
    /** Social/link-preview image. Falls back to `cover`, then the site default. */
    ogImage: z.string().optional(),

    // --- subpages: position and label in the parent's sidebar ---
    order: z.number().optional(),
    navLabel: z.string().optional(),
  }),
});

export const collections = {
  'projects': projectsCollection,
};
