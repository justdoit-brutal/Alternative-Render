# Horror Render Studio

This project contains the vertical Filipino horror short "May Nakatayo sa Labas" and a mobile-friendly Horror Render Studio dashboard. The dashboard collects Remotion/React/Three.js source, audio direction, and output settings, then submits render jobs to a separately hosted backend.

The cloud rendering backend is not included. The dashboard does not execute pasted code, generate audio, or simulate render jobs; rendering and MP4 delivery remain unavailable until a compatible backend is configured.

## Run the Remotion studio and render the sample

```console
npm install
npm run dev
npx remotion render ProvincialWindow out/provincial-window.mp4
```

The composition is registered in `src/Root.tsx`; its format and duration are configured in `src/Composition.tsx`. The scene is built from reusable SVG layers in `src/scenes/ProvincialWindowScene.tsx`, so it does not require external image or sound assets.

## Run the web dashboard

```console
npm run web
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`). To build and preview the static frontend:

```console
npm run web:build
npm run web:preview
```

The dashboard works without a backend for composing a request. Its Render button stays disabled until `VITE_RENDER_API_URL` is set to a compatible backend base URL. Copy `.env.example` to `.env.local` and set that public URL before starting Vite. Values with the `VITE_` prefix are embedded in browser code: use this setting for the API address only, never for API keys or secrets.

### Render API contract

The frontend sends `POST /jobs` with JSON in this shape:

```json
{
  "sourceCode": "paste your animation source here",
  "audio": {
    "narrationText": "...",
    "characterDialogue": "...",
    "instructions": "...",
    "voiceLanguage": "Filipino"
  },
  "output": {
    "width": 1080,
    "height": 1920,
    "fps": 30
  }
}
```

The backend should return a JSON job object with `id`, `status` (`queued`, `processing`, `completed`, or `failed`) and numeric `progress` from 0 to 100. The dashboard polls `GET /jobs/:id`; completed jobs must include a downloadable `videoUrl`. Optional `message` and `error` fields are shown in the job panel. The backend is responsible for sandboxing untrusted code, running Remotion/Three.js rendering, generating and mixing narration/dialogue/audio, storing the MP4, and returning job progress and the video URL. Use backend-managed authentication and authorization; do not put credentials in frontend environment variables.

For cross-origin deployments, configure CORS for the dashboard's exact origin and credentialed requests; do not combine credentialed CORS with a wildcard origin. The backend must also handle the browser's `OPTIONS` preflight for JSON job submissions.

## Checks

```console
npm run lint
npm run web:build
npm run build
```

## GitHub Pages

The site build uses the repository project-page base path and is published at `https://justdoit-brutal.github.io/Alternative-Render/`. The workflow at `.github/workflows/deploy-pages.yml` builds the dashboard from `filipino-horror/` and deploys its `dist/` artifact when changes are pushed to `main` or the workflow is manually run.

Before the first deployment, set the repository's **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow does not run as part of local preparation. It publishes only the static frontend; configure the optional `VITE_RENDER_API_URL` repository Actions variable to connect a separately hosted render backend. This URL is public frontend configuration, not a secret.
