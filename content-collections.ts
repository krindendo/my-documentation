import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import {
  type RehypeCodeOptions,
  rehypeCode,
  remarkGfm,
  remarkHeading,
} from "fumadocs-core/mdx-plugins";
import { z } from "zod";

const rehypeCodeOptions: RehypeCodeOptions = {
  themes: {
    light: "dark-plus",
    dark: "dark-plus",
  },
  langs: [
    "tsx",
    "jsx",
    "js",
    "ts",
    "tsx",
    "json",
    "css",
    "shell",
    "ps",
    "bash",
    "sql",
    "docker",
    "diff",
    "vue",
  ],
  addLanguageClass: true,
};

// `_meta.path` uses the OS path separator (backslash on Windows, "/"
// elsewhere), so split on both to get the same slugs on every machine.
const slugs = (path: string) => {
  const slug = path.split(/[\\/]/);
  return {
    slug,
    slugAsPath: slug.filter((s) => s !== "index").join("/"),
  };
};

const docs = defineCollection({
  name: "docs",
  directory: "content/docs",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.string().min(1),
    tags: z.array(z.string()),
    published: z.boolean().default(true),
    content: z.string(),
  }),
  transform: async (page, context) => {
    const body = await context.cache(page.content, async () =>
      compileMDX(context, page, {
        remarkPlugins: [remarkGfm, remarkHeading],
        rehypePlugins: [[rehypeCode, rehypeCodeOptions]],
      }),
    );

    return {
      ...page,
      body,
      date: new Date(page.date),
      ...slugs(page._meta.path),
    };
  },
});

const algorithms = defineCollection({
  name: "algorithms",
  directory: "content/algorithms",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.string().min(1),
    tags: z.array(z.string()),
    published: z.boolean().default(true),
    content: z.string(),
  }),
  transform: async (page, context) => {
    const body = await context.cache(page.content, async () =>
      compileMDX(context, page, {
        remarkPlugins: [remarkGfm, remarkHeading],
        rehypePlugins: [[rehypeCode, rehypeCodeOptions]],
      }),
    );

    return {
      ...page,
      body,
      date: new Date(page.date),
      ...slugs(page._meta.path),
    };
  },
});

const guides = defineCollection({
  name: "guides",
  directory: "content/guides",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    publishedAt: z.string().min(1),
    tags: z.array(z.string()),
    published: z.boolean().default(true),
    content: z.string(),
  }),
  transform: async (page, context) => {
    const body = await context.cache(page.content, async () =>
      compileMDX(context, page, {
        remarkPlugins: [remarkGfm, remarkHeading],
        rehypePlugins: [[rehypeCode, rehypeCodeOptions]],
      }),
    );

    return {
      ...page,
      body,
      publishedAt: new Date(page.publishedAt),
      ...slugs(page._meta.path),
    };
  },
});

export default defineConfig({
  content: [docs, algorithms, guides],
});
