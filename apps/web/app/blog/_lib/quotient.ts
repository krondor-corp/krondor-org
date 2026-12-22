import type { quotientClient } from "@/lib/quotient";

export type Blog = Awaited<
  ReturnType<typeof quotientClient.blog.list>
>["blogs"][number];
