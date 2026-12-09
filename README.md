# Pluck MCP Starter

A clean, working starter kit for [Pluck](https://plucklive.com) — the ecommerce and TikTok Shop API platform for AI agents. Connect the official MCP server to Claude Code or Cursor in one line, or call the live APIs from a plain Node.js script with zero dependencies.

Built as an open-source example for a Pluck Taskmarket bounty.

## What Pluck is

Pluck exposes 16 pay-per-call APIs on [plucklive.com/agents](https://plucklive.com/agents): URL-to-Markdown, email verify, domain intel, GitHub repo, Reddit thread, Shopify extract, SEO/GEO audit, and a TikTok 3-second hook scorer. Paid calls cost $0.002-$0.05 in Base USDC via x402 v2 (or OUSD/USDC.e on Tempo via MPP). No API keys or subscriptions are required. Free `/api/v1/*` preview mirrors return live data without payment, which is what the examples in this repo use.

## Quick start: MCP server

One-line install in Claude Code:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Or paste this into Claude Desktop / Cursor / Codex (`mcp.json` in this repo):

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

The official registry entry is `com.plucklive/pluck`.

## Quick start: plain Node script (no dependencies)

Requires Node 18+ (uses the built-in `fetch`).

```bash
node examples/pluck-preview.mjs
node examples/tiktok-hook-scorer.mjs "Stop scrolling, this serum changed my skin in 7 days"
```

`pluck-preview.mjs` calls four free preview endpoints live, inspects a real
HTTP 402 x402 payment challenge, and probes the MCP endpoint. It prints JSON
to stdout and needs no key, wallet, or payment.

## Live sample output

Real responses captured from https://plucklive.com on 2026-12-09 (see
`examples/sample-outputs/` for the full files).

URL-to-Markdown preview:

```json
{"url":"https://plucklive.com/","title":"Pluck | Ask the video. Buy what answers.","wordCount":7,"latencyMs":33}
```

TikTok hook scorer preview (free mirror, ~250ms):

```json
{"score":0.71,"verdict":"weak","probabilities":{"0":0.44,"1":0.42,"2":0.11,"3":0.02},"engine":"gemini-decision-1","latencyMs":237}
```

Paid endpoint without payment (expected — this is the x402 flow working):

```
HTTP/1.1 402 Payment Required
{"x402Version":2,"error":"Payment Required via x402 v2 (Base USDC) or pass x-pluck-key header.",
 "accepts":[{"scheme":"exact","network":"eip155:8453","amount":"5000","asset":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"}]}
```

That `amount` of `5000` is $0.005 USDC for `shopify-extract` on Base.

## Endpoints covered

| Endpoint | Price | What it returns |
| --- | --- | --- |
| `GET /api/x402/url-markdown?url=...` | $0.002 | Clean Markdown, title, headings, price, links, JSON-LD |
| `GET /api/x402/email-verify?email=...` | $0.002 | DNS MX lookup, syntax, disposable/role check |
| `GET /api/x402/domain-intel?domain=...` | $0.002 | DNS records, SPF/DMARC, HTTPS security headers |
| `GET /api/x402/github-repo?repo=owner/name` | $0.003 | Stars, forks, license, topics, latest release |
| `GET /api/x402/reddit-thread?url=...` | $0.004 | Post + top 15 comments as clean JSON |
| `GET /api/x402/shopify-extract?url=...` | $0.005 | Price, currency, variants, stock, images, facts |
| `GET /api/x402/score-hook?hook=...` | $0.01 | 0-3 TikTok retention score and verdict |
| `GET /api/x402/competitor-audit?url=...` | $0.03 | CRO score, trust signals, checkout blockers |
| `GET /api/x402/product-pack?url=...` | $0.05 | Full AI shopping host spec sheet |

Free preview mirrors live under `/api/v1/*` with the same paths (for example
`/api/v1/score-hook?hook=...`). Full list and prices:
https://plucklive.com/agents — machine-readable discovery at
https://plucklive.com/openapi.json and https://plucklive.com/.well-known/x402.json.

## Honest notes

- The free previews are genuinely live and fast (33ms for url-markdown,
  237ms for the hook scorer on 2026-12-09), but they are mirrors: the paid
  x402 endpoints are the ones with the full feature set.
- The MCP server speaks Streamable HTTP JSON-RPC 2.0. A plain GET returns
  `405 Method Not Allowed: use POST with JSON-RPC 2.0 Streamable HTTP`, which
  is the correct behaviour, not an error.
- Paid calls need either a Base USDC x402 payment or an `x-pluck-key` header
  ($5 one-time at https://plucklive.com/pricing). Nothing in this repo spends
  money or holds keys.

## License

MIT. See [LICENSE](LICENSE).
