// tiktok-hook-scorer.mjs — score a TikTok Shop opening hook with Pluck's
// free /api/v1/score-hook preview mirror (live, ~250ms, no key, no payment).
// The paid endpoint is GET /api/x402/score-hook?hook=... ($0.01 Base USDC).
// Run: node examples/tiktok-hook-scorer.mjs "Your hook text here"

const hook = process.argv.slice(2).join(" ");
if (!hook) {
  console.error('Usage: node examples/tiktok-hook-scorer.mjs "Your hook text here"');
  process.exit(1);
}

const url =
  "https://plucklive.com/api/v1/score-hook?hook=" + encodeURIComponent(hook);
const res = await fetch(url);
const data = await res.json();
console.log(JSON.stringify({ hook, httpStatus: res.status, ...data }, null, 2));
