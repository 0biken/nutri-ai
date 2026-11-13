# ChopWise

Nutrition assistant for Nigerian foods, built with Next.js 14, Clerk auth and Google Gemini. It has four AI features: Snap & Scan (food photo analysis), a meal plan generator, an AI nutritionist chat, and a smart substitute engine.

## Built on Arc

Snap & Scan and the meal plan generator are paid features. Access is sold as a timed pass, paid in USDC on [Arc](https://arc.io) and checked on-chain on every request. Chat and Substitute are free.

| | |
|---|---|
| Network | Arc mainnet (chain ID 5042) |
| Contract | `ChopWisePass` — address: _not deployed yet; fill in after the mainnet deploy_ |
| Source | [`contracts/contracts/ChopWisePass.sol`](contracts/contracts/ChopWisePass.sol) |
| Price | 0.10 USDC for 24 hours (owner-adjustable) |

How it works:

1. The dashboard asks the user to connect a wallet and calls `pay(account)` with 0.10 USDC attached. `account` is `keccak256` of the user's app ID, so a pass belongs to the app account, not to a wallet.
2. The contract records `paidUntil[account]` and emits `Paid(account, payer, amount, paidUntil)`.
3. `/api/scan` and `/api/meal-plan` read `paidUntil` from Arc before calling Gemini and return HTTP 402 if there is no active pass ([`src/lib/pass.js`](chopwise-implementation/chopwise/src/lib/pass.js)).

Why Arc: USDC is the native asset, so a payment is one transaction with no token approval, and gas is paid in the same USDC at a predictable cost. That makes a ten-cent charge practical, which card rails in Nigeria do not. The app keeps no payment records of its own; the chain is the only source of truth.

## Repository layout

| Path | What's in it |
|---|---|
| [`chopwise-implementation/chopwise/`](chopwise-implementation/chopwise/) | The Next.js app. See its [README](chopwise-implementation/chopwise/README.md) for the stack and architecture. |
| [`contracts/`](contracts/) | The `ChopWisePass` Solidity contract, tests and deploy script (Hardhat). |
| [`DEPLOY.md`](DEPLOY.md) | Vercel deployment steps. The Vercel Root Directory must be `chopwise-implementation/chopwise`. |
| [`docs/`](docs/) | [Data models](docs/ChopWise_Data_Models.md) and [Gemini prompt templates](docs/ChopWise_Gemini_Prompt_Templates.md). |
| [`marketing/`](marketing/) | Standalone landing page ([`chopwise-landing.html`](marketing/chopwise-landing.html)). |

## Quick start

```bash
cd chopwise-implementation/chopwise
npm install
npm run dev
```

Required environment variables (put them in `.env.local`): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `GEMINI_API_KEY`. Payments are off in development until `NEXT_PUBLIC_PASS_CONTRACT` is set; see [`.env.example`](chopwise-implementation/chopwise/.env.example) and [DEPLOY.md](DEPLOY.md).

Contract tests:

```bash
cd contracts
npm install
npm test
```

## License

See [LICENSE](LICENSE).
