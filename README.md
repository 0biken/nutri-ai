# ChopWise

Nutrition assistant for Nigerian foods, built with Next.js 14, Clerk auth and Google Gemini. It has four AI features: Snap & Scan (food photo analysis), a meal plan generator, an AI nutritionist chat, and a smart substitute engine.

## Repository layout

| Path | What's in it |
|---|---|
| [`nutriai-implementation/nutriai/`](nutriai-implementation/nutriai/) | The Next.js app. See its [README](nutriai-implementation/nutriai/README.md) for the stack and architecture. |
| [`DEPLOY.md`](DEPLOY.md) | Vercel deployment steps. The Vercel Root Directory must be `nutriai-implementation/nutriai`. |
| [`docs/`](docs/) | [Data models](docs/ChopWise_Data_Models.md) and [Gemini prompt templates](docs/ChopWise_Gemini_Prompt_Templates.md). |
| [`marketing/`](marketing/) | Standalone landing page ([`chopwise-landing.html`](marketing/chopwise-landing.html)). |

## Quick start

```bash
cd nutriai-implementation/nutriai
npm install
npm run dev
```

Required environment variables (put them in `.env.local`): `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `GEMINI_API_KEY`. See [DEPLOY.md](DEPLOY.md) for details.

## License

See [LICENSE](LICENSE).
