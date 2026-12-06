# Agentic Architect Real-Tool Video Studio (\$0 OSS Stack)

100% open-source pipeline for recording **real live software** (Docker `n8n` + local `Ollama` `gemma4:31b`/`qwen3.8:27b` + real MCP server via official `@modelcontextprotocol/inspector` + `agy` CLI) with **0-second kinetic hooks, word-level animated subtitles, clean 2-font diagram cutaways, and zero paid API keys**.

> **Hard Rule:** Mocked HTML toy apps (`demo-apps/*.html`) are permanently banned by `scripts/brand-quality-gate.mjs`. Every demo records real tools running live.

## 1. Spin Up Real Local Tools (\$0 Forever)

```bash
cd video-studio

# Start real self-hosted n8n + Postgres wired to local Ollama (http://localhost:5678)
npm run n8n:up

# Launch the real invoice-guardrail MCP server inside official MCP Inspector (http://localhost:6274)
npm run mcp:inspect
```

## 2. Record & Render With Word-Level Animated Subtitles

```bash
# Record live site tour or local n8n/MCP Inspector scenario
npm run demo:build -- --scenario scenarios/site-diagnostic-tour.json

# Use your own real mic voice memo (auto-strips dead air + extracts word timestamps)
npm run demo:build -- --scenario scenarios/site-diagnostic-tour.json --audio-file ~/Downloads/my-voice-memo.mp3

# Render 1:1 LinkedIn native square cut
npm run demo:build -- --scenario scenarios/site-diagnostic-tour.json --format square
```
