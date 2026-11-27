# Deploying ChopWise to Vercel

The app lives in a subdirectory of this repo, so the Vercel project must be configured to use that as its root.

## One-time setup at vercel.com

1. Go to <https://vercel.com/new> and import the GitHub repo `0biken/nutri-ai`.
2. On the **Configure Project** screen, set:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `chopwise-implementation/chopwise`  ← important
   - **Build Command**: leave default (`next build`)
   - **Output Directory**: leave default (`.next`)
   - **Install Command**: leave default (`npm install`)
3. Expand **Environment Variables** and add these (mark them for *Production*, *Preview*, and *Development*):

   | Name | Value |
   |---|---|
   | `GEMINI_API_KEY` | your Google AI Studio key |
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://[ref].supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (`sb_publishable_…`) |
   | `DATABASE_URL` | Supabase Postgres transaction pooler URL (port `6543`) |
   | `DIRECT_URL` | Supabase Postgres direct session URL (port `5432`) |
   | `NEXT_PUBLIC_APP_URL` | your production URL (e.g. `https://chopwise.vercel.app`) |

4. Click **Deploy**.

## After deploy

- Get the production URL (e.g. `https://chopwise.vercel.app`).
- In the Supabase dashboard → **Authentication → URL Configuration**:
  - Set **Site URL** to your production URL.
  - Add `https://<your-domain>/auth/callback` to **Redirect URLs**.
- Visit `/sign-up` or `/sign-in` to create a test account.
- Visit `/api/health` (while signed in) — expect `{ status: "ok", model: "gemini-flash-latest", echo: "OK", … }`.
- Visit `/dashboard` and smoke-test each tab.

## Ongoing

Every push to `main` triggers a production deploy. PRs get preview deploys automatically.

## Known prototype limits to fix before launch

- `/api/newsletter` only `console.log`s the signup (visible in Vercel function logs). Wire Resend / Vercel KV / Mailchimp before real launch.
- `src/lib/db.js` is an in-memory stub. Wire real Postgres + pgvector before adding production users.
- `src/lib/pgvector.js` returns no RAG context. Wire pgvector similarity search for the chat to use clinical protocols.
- Rotate any API keys or database passwords that were ever pasted in chat or commits.
