import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/content";
import { Container } from "@/components/shared/Container";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === id);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = blogPosts.find((p) => p.id === id);
  if (!post) notFound();

  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container className="max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wide text-accent">{post.category}</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">{post.title}</h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-muted">
          <span>{formatDate(post.date)}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <div className="relative mt-8 h-64 w-full overflow-hidden rounded-2xl sm:h-96">
          <Image src={post.image} alt={post.title} fill className="object-cover" />
        </div>

        <div className="mt-8 space-y-4 leading-relaxed text-muted">
          <p>{post.excerpt}</p>
          <p>
            This article is part of the Domus renter&apos;s library — practical, no-nonsense guidance for
            anyone navigating the UAE rental market. Reach out to our team if you&apos;d like a personalized
            walkthrough for your specific situation.
          </p>
        </div>
      </Container>
    </div>
  );
}
