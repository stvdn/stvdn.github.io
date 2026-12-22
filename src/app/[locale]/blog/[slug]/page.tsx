import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/posts";
import { formatPostDate } from "@/lib/format-date";
import { getDictionary } from "@/i18n/dictionaries";
import { getPortfolioData } from "@/data/portfolio";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { BlogTags } from "@/components/BlogTags";
import { Footer } from "@/components/Footer";
import { MouseFollower } from "@/components/MouseFollower";
import { MdxContent } from "@/components/mdx/MdxContent";

// Next calls generateStaticParams once per locale, and `output: "export"` fails the build if any
// locale returns an empty list. A locale with no visible posts gets this unlinked 404 page instead.
const NO_POSTS_SLUG = "_no-posts";

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const posts = isLocale(params.locale) ? getPosts(params.locale) : [];
  return posts.length > 0
    ? posts.map(({ slug }) => ({ slug }))
    : [{ slug: NO_POSTS_SLUG }];
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const post = getPost(locale, slug);
  if (!post) return {};
  const portfolio = getPortfolioData(locale);
  return {
    title: `${post.title} — ${portfolio.name}`,
    description: post.excerpt,
    alternates: {
      languages: Object.fromEntries(
        locales
          .filter((l) => getPost(l, slug))
          .map((l) => [l, `/${l}/blog/${slug}`]),
      ),
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const typedLocale: Locale = locale;
  const post = getPost(typedLocale, slug);
  if (!post) notFound();

  const dictionary = getDictionary(typedLocale);
  const portfolio = getPortfolioData(typedLocale);
  // Translations share a slug; a post missing in a locale falls back to that locale's blog index.
  const languageHrefs = Object.fromEntries(
    locales.map((l) => [l, getPost(l, slug) ? `/${l}/blog/${slug}` : `/${l}/blog`]),
  );

  return (
    <>
      <Header
        name={portfolio.name}
        role={portfolio.role}
        roleAlternatives={portfolio.roleAlternatives}
        locale={typedLocale}
        dictionary={dictionary}
        navLink={{ href: `/${typedLocale}`, label: dictionary.nav.about }}
        languageHrefs={languageHrefs}
        showIntro={false}
      />

      <div className="portfolio-grid blog-grid">
        <MouseFollower>
          <main className="space-y-16">
            <article className="min-w-0">
              <Link
                href={`/${typedLocale}/blog`}
                className="mb-8 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#b9b9b9] transition-colors hover:text-white focus-visible:text-white"
              >
                <ArrowLeft aria-hidden="true" size={14} />
                {dictionary.blog.back}
              </Link>

              <header className="section-heading mb-10">
                <time
                  className="mb-3 block text-xs font-normal tracking-wide text-[#929292]"
                  dateTime={post.date}
                >
                  {formatPostDate(post.date, typedLocale)}
                </time>
                <h1 className="mb-4">{post.title}</h1>
                <BlogTags tags={post.tags} />
              </header>

              <div className="blog-content">
                <MdxContent source={post.source} compareLabels={dictionary.blog.compare} />
              </div>
            </article>

            <hr className="border-t border-gray-700" />
          </main>
        </MouseFollower>
        <Sidebar portfolio={portfolio} />
      </div>

      <Footer
        label={dictionary.footer.contact}
        mailtoHref={portfolio.contactLinks.find((c) => c.href.startsWith("mailto:"))?.href ?? "#"}
        contactApiUrl={process.env.NEXT_PUBLIC_CONTACT_API_URL}
        strings={dictionary.contact}
      />
    </>
  );
}
