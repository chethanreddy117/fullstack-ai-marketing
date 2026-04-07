# Asset Processing Service

This service is the Python worker that processes assets for the Next.js app.

## Local Development

### Prerequisites

- Python 3.11
- Poetry
- FFmpeg
- A working `SERVER_API_KEY` shared with the Next.js app

If native Windows installation of `torch` or `openai-whisper` is painful, use WSL2 for this service only.

### Install Dependencies

```powershell
cd asset-processing-service
poetry install
```

### Run the Worker

```powershell
poetry run asset-processing-service
```

### Environment Variables

The worker reads these values from `.env`:
- `SERVER_API_KEY`
- `WHISPER_MODEL`

Optional but useful for local development:
- `API_BASE_URL` if your Next.js app is not running at `http://localhost:3000/api`

### CPU-Only Whisper

Set a small model to keep CPU transcription practical:

```env
WHISPER_MODEL=base
```

`tiny` is faster, and `base` is usually a good balance for a laptop without a GPU.

### How It Works

The worker polls the Next.js API for jobs, fetches the asset file, converts audio or video with FFmpeg, transcribes audio with Whisper, and sends the processed content back through authenticated API calls.
