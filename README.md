# krondor.org

Developer blog. Next.js with Quotient CMS.

## Structure

- `apps/web` - Next.js app (krondor.org)
- `apps/mojo` - One-page marketing site for mojo (mojo.krondor.org); runs with `pnpm --filter mojo dev` on :3001, no secrets needed. Name, tagline, email and URL live in `apps/mojo/src/lib/site.ts`
- `packages/ui` - Shared UI component library

## Development

```bash
pnpm install
pnpm dev              # Dev server on :3000, with secrets from 1Password
pnpm build            # Build (no secrets; blog pages render empty)
pnpm build:env        # Build with secrets from 1Password
pnpm check            # Biome lint + format
pnpm types            # Type check
```

## Secrets

Secrets live in the `krondor-org-production` 1Password Environment
(ID `fc62ayoafvu67ork2neiyfsuha`), used for local dev and testing alike.
`pnpm dev` and `pnpm build:env` load it with `op run --environment`, so you
need the 1Password CLI (`op`) signed in to an account with access to it.

| Variable | Used by |
| --- | --- |
| `NEXT_PUBLIC_QUOTIENT_API_KEY` | Browser: newsletter signup, analytics |
| `QUOTIENT_PRIVATE_API_KEY` | Server: fetching blog posts |

How the site uses Quotient is documented in [docs/quotient.md](docs/quotient.md).

To run something else with the same secrets:
`op run --environment fc62ayoafvu67ork2neiyfsuha -- <command>`

## CI

Runs on every push/PR to `main`:
- Biome check (format + lint)
- Type check
- Build
