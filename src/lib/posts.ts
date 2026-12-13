import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/config";

export interface BlogPost {
  slug: string;
  locale: Locale;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  draft: boolean;
}

export interface BlogPostWithSource extends BlogPost {
  source: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// gray-matter evals `---js` frontmatter by default. Posts only need YAML.
function rejectJsFrontmatter(): never {
  throw new Error("JavaScript frontmatter is not allowed in blog posts");
}

function isCalendarDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function includeDrafts(): boolean {
  return (
    process.env.NODE_ENV === "development" ||
    process.env.BLOG_INCLUDE_DRAFTS === "1"
  );
}

function fail(file: string, message: string): never {
  throw new Error(`Invalid blog post ${file}: ${message}`);
}

function readPost(locale: Locale, fileName: string): BlogPostWithSource {
  const file = path.join(CONTENT_DIR, locale, fileName);
  const slug = fileName.replace(/\.mdx$/, "");
  if (!SLUG_PATTERN.test(slug)) {
    fail(file, "the file name must be a lowercase-kebab-case slug");
  }

  const { data, content } = matter(fs.readFileSync(file, "utf8"), {
    engines: { js: rejectJsFrontmatter, javascript: rejectJsFrontmatter },
  });

  if (typeof data.title !== "string" || !data.title) fail(file, "missing title");
  // YAML turns an unquoted date into a Date and rolls 2026-02-30 over to March, so require quotes.
  if (typeof data.date !== "string" || !isCalendarDate(data.date)) {
    fail(file, 'date must be a real date in quotes, e.g. "2026-12-31"');
  }
  if (typeof data.excerpt !== "string") fail(file, "missing excerpt");
  if (
    data.tags !== undefined &&
    (!Array.isArray(data.tags) || data.tags.some((t) => typeof t !== "string"))
  ) {
    fail(file, "tags must be a list of strings");
  }
  // Required, so a forgotten or misspelled flag fails the build instead of publishing the post.
  if (typeof data.draft !== "boolean") {
    fail(file, "draft must be set to true or false");
  }

  return {
    slug,
    locale,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt,
    tags: data.tags ?? [],
    draft: data.draft,
    source: content,
  };
}

function readLocalePosts(locale: Locale): BlogPostWithSource[] {
  const dir = path.join(CONTENT_DIR, locale);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => readPost(locale, fileName))
    .filter((post) => !post.draft || includeDrafts())
    .sort((a, b) => b.date.localeCompare(a.date));
}

function withoutSource(post: BlogPostWithSource): BlogPost {
  const { slug, locale, title, date, excerpt, tags, draft } = post;
  return { slug, locale, title, date, excerpt, tags, draft };
}

/** Visible posts for a locale, newest first. Drafts are included only in dev or with BLOG_INCLUDE_DRAFTS=1. */
export function getPosts(locale: Locale): BlogPost[] {
  return readLocalePosts(locale).map(withoutSource);
}

export function getPost(locale: Locale, slug: string): BlogPostWithSource | undefined {
  return readLocalePosts(locale).find((post) => post.slug === slug);
}
