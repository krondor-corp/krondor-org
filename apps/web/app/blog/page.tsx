import { quotientClient } from "@/lib/quotient";
import type { Metadata } from "next";
import Link from "next/link";
import { formatPublishDate } from "./_lib/format";
import type { Blog } from "./_lib/quotient";
import { Subscribe } from "./_lib/subscribe";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes from Krondor Corp on engineering, AI, and building products.",
};

// Force static generation
export const dynamic = "force-static";
export const revalidate = 60;

export default async function BlogPage() {
  let blogs: Blog[] = [];
  try {
    const result = await quotientClient.blog.list({
      page: 1,
      limit: 100,
      statuses: ["PUBLISHED"],
    });
    blogs = result.blogs || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
  }

  return (
    <div>
      <div>
        <h1 className="sr-only">Writing</h1>
        <Subscribe />

        {blogs.length === 0 ? (
          <p className="mt-[2em] text-muted-foreground">No posts yet.</p>
        ) : (
          <div className="mt-[2em] space-y-[1em]">
            {blogs.map((blog) => (
              <article key={blog.slug}>
                <Link href={`/blog/${blog.slug}`} className="group block">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                    <h2 className="underline-offset-[0.2em] decoration-1 group-hover:underline">
                      {blog.title}
                    </h2>
                    {blog.publishDate && (
                      <span className="text-[0.8em] text-muted-foreground whitespace-nowrap">
                        {formatPublishDate(blog.publishDate)}
                      </span>
                    )}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
