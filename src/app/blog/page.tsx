import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/shared/Container";
import { blogPosts } from "@/data/content";
import { formatDate } from "@/lib/utils";

export const metadata = {
  title: "Blog",
  description: "Renting tips, moving guides, and rental market updates from the Domus team.",
};

export default function BlogPage() {
  return (
    <div className="pb-20 pt-28 sm:pt-32">
      <Container>
        <SectionHeading
          eyebrow="The journal"
          title="Renting Tips & Market Updates"
          description="Practical guides for finding, comparing, and moving into your next apartment."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.id} className="group overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg">
              <div className="relative h-44 w-full overflow-hidden">
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">{post.category}</span>
                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-foreground">{post.title}</h3>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{formatDate(post.date)}</span>
                  <span>{post.readTime}</span>
                </div>
                <Link href={`/blog/${post.id}`} className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
