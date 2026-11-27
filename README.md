# ChopWise

Nutrition assistant for Nigerian foods, built with Next.js 14, Supabase Auth + Postgres and Google Gemini. It has four AI features: Snap & Scan (food photo analysis), a meal plan generator, an AI nutritionist chat, and a smart substitute engine.

## Repository layout

| Path | What's in it |
|---|---|
| [`chopwise-implementation/chopwise/`](chopwise-implementation/chopwise/) | The Next.js app. See its [README](chopwise-implementation/chopwise/README.md) for the stack and architecture. |
| [`DEPLOY.md`](DEPLOY.md) | Vercel deployment steps. The Vercel Root Directory must be `chopwise-implementation/chopwise`. |
| [`docs/`](docs/) | [Data models](docs/ChopWise_Data_Models.md) and [Gemini prompt templates](docs/ChopWise_Gemini_Prompt_Templates.md). |
| [`marketing/`](marketing/) | Standalone landing page ([`chopwise-landing.html`](marketing/chopwise-landing.html)). |

## Quick start

```bash
cd chopwise-implementation/chopwise
npm install
npm run dev
```

Required environment variables (put them in `.env.local`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `GEMINI_API_KEY`. See [`.env.example`](chopwise-implementation/chopwise/.env.example) and [DEPLOY.md](DEPLOY.md).

## License

See [LICENSE](LICENSE).
