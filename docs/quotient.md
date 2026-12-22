# Quotient

krondor.org uses [Quotient](https://getquotient.ai) for the blog, newsletter
signups, and page analytics. This is what the site depends on in the Quotient
business, so the two don't drift apart. Keys are covered in the README's
Secrets section.

## What the site uses

| Feature | Code | Key | Quotient side |
| --- | --- | --- | --- |
| Blog (Writing) | `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` via `src/lib/quotient.ts` | Private, server only | Published blog posts |
| Newsletter signup | `app/blog/_lib/subscribe.tsx` | Public, browser | Topic `updates` |
| Page views | `app/providers.tsx` (`QuotientProvider`, auto page views) | Public, browser | Web analytics |

## Newsletter

- The subscribe box calls `subscribeToEmail({ emailAddress, topics: ["updates"] })`.
- Topic **Updates** (slug `updates`) defaults to opted out: only people who
  sign up receive it.
- If double opt-in is on, the person must confirm by email first; the box
  tells them to check their inbox.
- No flow is attached to signups. Nothing is sent automatically.

## Sending

- Verified sending domain: `hi.krondor.org`. Send from an address on it, not
  Quotient's shared domain.
- Contact on the site is email only: hello@krondor.org. There is no contact
  form and no lead capture.

## Rules

- Public keys can't upsert people (`POST /people` returns 403). In the browser,
  use `identify()` or `subscribeToEmail()`; anything that writes people
  otherwise goes through the server with the private key.
- Never publish a street address or phone number on the site.

## Leftovers in Quotient

Not used by the site; safe to delete or reuse:

- Person properties `contactmessage` and `contactcompany`, from a contact form
  that was removed.
- Email template "Krondor updates: welcome", written for the archived
  `krondor-updates` topic.
- Archived: topic "Krondor updates", and all flows (archived 2026-12-21).
