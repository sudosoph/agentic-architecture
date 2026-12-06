# Agentic Architect Faceless Video Studio (\$0 Stack)

Automated **Playwright + Remotion + Free Neural TTS** pipeline for creating faceless educational tutorials, software demos, and LinkedIn/YouTube walkthroughs in the warm cream-paper `agenticarchitect.ai` brand aesthetic.

## Cost
- **Playwright (`playwright-core` + local Chrome):** \$0
- **Remotion:** \$0 (free license for individuals & teams up to 3 people)
- **Voiceover (`edge-tts` via `uvx`):** \$0 (or swap `--tts gemini` to use `gemini-api tts`)

## Quick Start

```bash
cd video-studio
npm install

# Render 16:9 Landscape MP4 (YouTube, blog embed, /work-with-me)
npm run demo:mcp

# Render 1:1 Square MP4 (LinkedIn native feed video)
npm run demo:mcp:square

# Record any live website (example: agenticarchitect.ai/work-with-me)
npm run demo:site

# Open interactive Remotion preview in browser
npm run studio
```

## How to Add a New Faceless Demo
1. Duplicate `scenarios/mcp-guardrail-demo.json` into `scenarios/<your-topic>.json`.
2. Point `targetUrl` at any local HTML sandbox, localhost app, or live URL.
3. List each scene's `narration`, `caption`, Playwright `actions` (`click`, `fill`, `scroll`, `wait`), and `zoom` selector.
4. Run `npm run demo:build -- --scenario scenarios/<your-topic>.json`.
5. Output lands in `video-studio/out/<id>-landscape.mp4` (and `-square.mp4` with `--format square`).
