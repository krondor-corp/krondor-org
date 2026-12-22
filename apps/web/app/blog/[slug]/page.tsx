import { quotientClient } from "@/lib/quotient";
import { Blog as BlogContent } from "@quotientjs/react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fixHardBreaks } from "../_lib/content";
import { formatAuthorString, formatPublishDate } from "../_lib/format";

// Force static generation
export const dynamic = "force-static";
export const revalidate = 60;

// Generate static params for all blog posts at build time
export async function generateStaticParams() {
  try {
    const result = await quotientClient.blog.list({
      page: 1,
      limit: 100,
      statuses: ["PUBLISHED"],
    });

    return (result.blogs || []).map((blog) => ({
      slug: blog.slug,
    }));
  } catch (error) {
    console.error("Error fetching blogs for static params:", error);
    // Return empty array if API fails - allows build to continue
    return [];
  }
}

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;

  let blog;
  try {
    const result = await quotientClient.blog.get({ slug });

    blog = result.blog;
  } catch (error) {
    console.error(`Error fetching blog metadata for slug: ${slug}`, error);
    return {
      title: "Blog Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  if (!blog) {
    return {
      title: "Blog Not Found",
      description: "The requested blog post could not be found.",
    };
  }

  const authors = formatAuthorString(
    blog.authors
      .filter((author) => author.name)
      .map((author) => ({
        name: author.name!,
      })),
  );
  const tags = blog.tags.map((tag) => tag.name).join(", ");

  const metadata: Metadata = {
    title: `${blog.title}`,
    description: blog.metaDescription || `Read ${blog.title} on the blog.`,
    openGraph: {
      title: blog.title,
      description: blog.metaDescription || `Read ${blog.title} on the blog.`,
      type: "article",
      url: `${process.env.BASE_URL}/blog/${slug}`,
      images: blog.dominantImageUrl
        ? [
            {
              url: blog.dominantImageUrl,
              width: 1200,
              height: 630,
              alt: blog.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.metaDescription || `Read ${blog.title} on the blog.`,
      images: blog.dominantImageUrl ? [blog.dominantImageUrl] : undefined,
    },
    other: {
      "article:author": authors,
      "article:tag": tags,
    },
  };

  if (blog.publishDate) {
    metadata.other!["article:published_time"] = blog.publishDate;
  }

  return metadata;
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;

  let blog;
  try {
    const result = await quotientClient.blog.get({ slug });
    blog = result.blog;
  } catch (error) {
    console.error(`Error fetching blog for slug: ${slug}`, error);
    return notFound();
  }

  if (!blog) {
    return notFound();
  }

  return (
    <div>
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-[0.85em] text-muted-foreground hover:text-foreground mb-[2em]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Writing
        </Link>

        <article>
          {/* Header */}
          <header className="mb-[2em]">
            <h1 className="text-[1.35em] leading-tight font-semibold">
              {blog.title}
            </h1>

            {/* Meta */}
            <div className="mt-[0.5em] flex flex-wrap items-center gap-2 text-[0.8em] text-muted-foreground">
              {blog.authors && blog.authors.length > 0 && (
                <>
                  <span>
                    {formatAuthorString(
                      blog.authors
                        .filter((author) => author.name)
                        .map((author) => ({
                          name: author.name!,
                        })),
                    )}
                  </span>
                  <span>·</span>
                </>
              )}
              {blog.publishDate && (
                <span>{formatPublishDate(blog.publishDate)}</span>
              )}
              {blog.tags && blog.tags.length > 0 && (
                <>
                  <span>·</span>
                  <span>{blog.tags.map((tag) => tag.name).join(", ")}</span>
                </>
              )}
            </div>

            {blog.metaDescription && (
              <p className="mt-[1em] italic text-muted-foreground">
                {blog.metaDescription}
              </p>
            )}
          </header>

          {/* Featured Image */}
          {blog.dominantImageUrl && (
            <div className="mb-[2em]">
              <Image
                src={blog.dominantImageUrl}
                alt={blog.title}
                width={1200}
                height={630}
                className="w-full"
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          {/* Content */}
          <div className="max-w-none">
            <BlogContent
              content={fixHardBreaks(blog.content)}
              elementClassName={{
                strong: "font-semibold",
                em: "italic",
                code: "px-1 py-0.5 rounded bg-muted text-[0.8em] font-mono",
                a: "text-primary underline underline-offset-[0.2em] decoration-1 hover:decoration-2",
                h1: "font-semibold mb-[0.75em] mt-[2.5em]",
                h2: "font-semibold mb-[0.75em] mt-[2.5em]",
                h3: "font-semibold italic mb-[0.5em] mt-[2em]",
                h4: "italic mb-[0.5em] mt-[1.5em]",
                h5: "italic mb-[0.5em] mt-[1.5em]",
                h6: "italic mb-[0.5em] mt-[1.5em]",
                p: "mb-[1em]",
                ul: "list-disc pl-[1.25em] mb-[1em] space-y-[0.25em]",
                ol: "list-decimal pl-[1.25em] mb-[1em] space-y-[0.25em]",
                li: "",
                blockquote:
                  "border-l-2 border-border pl-[1em] my-[1em] italic text-muted-foreground",
                codeBlock:
                  "bg-muted p-[1em] mb-[1em] mt-[0.5em] overflow-x-auto font-mono text-[0.75em] leading-relaxed",
                image: "my-[1.5em] w-full",
                asset: "my-4",
              }}
            />
          </div>
        </article>
      </div>
    </div>
  );
}
