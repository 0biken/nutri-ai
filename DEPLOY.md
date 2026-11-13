# Deploying ChopWise to Vercel
lovely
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
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | your `pk_test_…` or `pk_live_…` |
   | `CLERK_SECRET_KEY` | your `sk_test_…` or `sk_live_…` |
   | `GEMINI_API_KEY` | your Google AI Studio key |
   | `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | `/dashboard` |
   | `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | `/dashboard` |
   | `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` |
   | `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | `/sign-up` |
   | `NEXT_PUBLIC_ARC_NETWORK` | `mainnet` (or `testnet`) |
   | `NEXT_PUBLIC_PASS_CONTRACT` | the deployed `ChopWisePass` address (see below) |

   In production the paid routes return 503 until `NEXT_PUBLIC_PASS_CONTRACT` is set. `NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.
4. Click **Deploy**.

## After deploy

- Get the production URL (e.g. `https://chopwise.vercel.app`).
- In the Clerk dashboard → **Configure → Domains**, add that production URL as an allowed origin, otherwise sign-in popups will fail with a CORS error.
- Visit `/api/health` — expect `{ status: "ok", model: "gemini-flash-latest", echo: "OK", … }`.
- Visit `/dashboard` and smoke-test each tab. Scan and Meal Plan should be locked until you buy a pass from the card at the top.

## Deploying the pass contract to Arc

Arc pays gas in USDC, so the deployer wallet needs a small USDC balance on Arc (deployment costs about a cent). Run these in your own terminal; the private key never goes into the repo.

```bash
cd contracts
npm install
npm test
npx hardhat keystore set DEPLOYER_PRIVATE_KEY
npm run deploy:testnet
npm run deploy:mainnet
```

`keystore set` stores the key encrypted on your machine; alternatively set `DEPLOYER_PRIVATE_KEY` in the shell. Testnet USDC comes from <https://faucet.circle.com>. Each deploy prints the contract address: put it in `NEXT_PUBLIC_PASS_CONTRACT` on Vercel (with the matching `NEXT_PUBLIC_ARC_NETWORK`) and in the README table.

Price and duration default to 0.10 USDC per 24 hours; override with `PASS_PRICE_USDC` and `PASS_DURATION_SECONDS` at deploy time, or call `setTerms` later. Collected USDC is withdrawn by the owner with `withdraw(to)`.

## Ongoing

Every push to `main` triggers a production deploy. PRs get preview deploys automatically.

## Known prototype limits to fix before launch

- `/api/newsletter` only `console.log`s the signup (visible in Vercel function logs). Wire Resend / Vercel KV / Mailchimp before real launch.
- `src/lib/db.js` is an in-memory stub. Wire real Postgres + pgvector before adding production users.
- `src/lib/pgvector.js` returns no RAG context. Wire pgvector similarity search for the chat to use clinical protocols.
- Rotate any API keys that were ever pasted in chat or commits.
