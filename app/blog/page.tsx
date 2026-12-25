import { Metadata } from "next";
import Link from "next/link";
import { posts } from "#site/content";
import { PostList } from "@/components/post-list";
import { siteConfig } from "@/config/site";
import { getPublishedPosts, sortPosts, toPostListItems } from "@/lib/utils";

export const metadata: Metadata = {
  title: siteConfig.blog.title,
  description: siteConfig.blog.description,
};

export default function BlogPage() {
  const sortedPosts = sortPosts(getPublishedPosts(posts));

  const { title, description, placeholder } = siteConfig.blog;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-3 text-muted-foreground">{description}</p>
        </div>
        <Link
          href="/tags"
          className="shrink-0 text-sm font-semibold text-primary transition-colors hover:text-foreground"
        >
          Browse tags →
        </Link>
      </header>
      <div className="mt-10">
        {sortedPosts.length > 0 ? (
          <PostList posts={toPostListItems(sortedPosts)} />
        ) : (
          <p className="text-muted-foreground">{placeholder}</p>
        )}
      </div>
    </div>
  );
}
