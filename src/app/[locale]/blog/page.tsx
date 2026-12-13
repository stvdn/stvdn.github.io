import type { Metadata } from "next";
import { getPosts } from "@/lib/posts";
import { getDictionary } from "@/i18n/dictionaries";
import { getPortfolioData } from "@/data/portfolio";
import { isLocale, type Locale } from "@/i18n/config";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { BlogCard } from "@/components/BlogCard";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MouseFollower } from "@/components/MouseFollower";

export const metadata: Metadata = {
  alternates: { languages: { en: "/en/blog", es: "/es/blog" } },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "es" }];
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return null;
  }
  const typedLocale: Locale = locale;
  const dictionary = getDictionary(typedLocale);
  const portfolio = getPortfolioData(typedLocale);
  const posts = getPosts(typedLocale);

  return (
    <>
      <Header
        name={portfolio.name}
        role={portfolio.role}
        roleAlternatives={portfolio.roleAlternatives}
        locale={typedLocale}
        dictionary={dictionary}
        navLink={{ href: `/${typedLocale}`, label: dictionary.nav.about }}
        showLanguageSwitcher={false}
        showIntro={false}
      />

      <div className="portfolio-grid blog-grid">
        <MouseFollower>
          <main className="space-y-16">
            <ScrollReveal>
              <section>
                <h1 className="section-heading">{dictionary.blog.title}</h1>
                <div>
                  {posts.length > 0 ? (
                    posts.map((post) => (
                      <BlogCard
                        key={post.slug}
                        post={post}
                        locale={typedLocale}
                      />
                    ))
                  ) : (
                    <div className="py-12">
                      <p className="text-sm text-gray-400 mb-2">
                        {dictionary.blog.emptyTitle}
                      </p>
                      <p className="text-xs text-gray-500">
                        {dictionary.blog.emptyBody}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            </ScrollReveal>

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
