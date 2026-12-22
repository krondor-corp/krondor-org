import "server-only";
import { QuotientServer } from "@quotientjs/server";

// Server-side Quotient client (private key). Used by the blog and the
// contact form. Builds succeed without the key; API calls fail at runtime.
export const quotientClient = new QuotientServer({
  privateKey: process.env.QUOTIENT_PRIVATE_API_KEY || "missing-key",
  baseUrl: "https://www.getquotient.ai",
});
