# Fullstack AI Marketing Platform

This repository contains:
- `nextjs/`: the Next.js frontend and API layer
- `asset-processing-service/`: the Python worker that processes media jobs

## Local Development Without Docker

This project can run locally on a standard Windows machine without Docker and without a GPU.

### Prerequisites

- Node.js 18 or newer
- Python 3.11
- Poetry
- FFmpeg

If native Python packages such as `torch` or `openai-whisper` are difficult to install on Windows, use WSL2 as a fallback for the Python worker only.

### Start Order

Start the Next.js app first, then start the worker.

### 1. Start the Next.js app

```powershell
cd nextjs
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

### 2. Start the Python worker

```powershell
cd asset-processing-service
poetry install
poetry run asset-processing-service
```

### 3. Configure environment variables

Keep the existing `.env` files in each service and update them for local development.

#### `nextjs/.env`

Important values used by the web app:
- `POSTGRES_URL`
- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_HOST`
- `POSTGRES_DATABASE`
- `SERVER_API_KEY`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `STRIPE_WEBHOOK_SECRET`
- `APP_URL`
- `OPENROUTER_API_KEY`
- `BLOB_READ_WRITE_TOKEN`

For local development, `APP_URL` should point to `http://localhost:3000`.

#### `asset-processing-service/.env`

Important values used by the worker:
- `SERVER_API_KEY`
- `WHISPER_MODEL`

For CPU-only machines, set:

```env
WHISPER_MODEL=base
```

You can also use `tiny` if you want faster processing with lower accuracy.

The worker talks to the Next.js API through `API_BASE_URL`, which defaults to `http://localhost:3000/api`.

### Notes

- No GPU is required.
- Whisper runs on CPU, so transcription will be slower than on a machine with a dedicated graphics card.
- If `torch`, `whisper`, or `ffmpeg` cause issues on native Windows, use WSL2 for the worker while keeping the Next.js app on Windows.

## Project Structure

- `nextjs/app/api/`: internal API routes
- `nextjs/components/`: frontend UI components
- `asset-processing-service/asset_processing_service/`: worker implementation
- `asset-processing-service/tests/`: worker tests
