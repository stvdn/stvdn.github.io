import Link from "next/link";
import type { BlogPost } from "@/lib/posts";
import { formatPostDate } from "@/lib/format-date";
import type { Locale } from "@/i18n/config";
import { BlogTags } from "./BlogTags";

interface BlogCardProps {
  post: BlogPost;
  locale: Locale;
}

export function BlogCard({ post, locale }: BlogCardProps) {
  return (
    <Link href={`/${locale}/blog/${post.slug}`} className="group block">
      <article className="border-t border-divider pt-6 pb-8">
        <div className="flex items-center gap-3 mb-3">
          <time className="text-xs text-gray-500 tracking-wide" dateTime={post.date}>
            {formatPostDate(post.date, locale)}
          </time>
        </div>
        <h3 className="group relative inline-block text-lg font-bold text-white mb-2">
          {post.title}
          <span className="absolute -bottom-0.5 left-1/2 h-0.5 w-0 bg-white transition-all duration-300 group-hover:left-0 group-hover:w-full" />
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-4">
          {post.excerpt}
        </p>
        <BlogTags tags={post.tags} />
      </article>
    </Link>
  );
}
