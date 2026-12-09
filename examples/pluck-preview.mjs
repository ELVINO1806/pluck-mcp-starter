// pluck-preview.mjs — live Pluck preview demo. No dependencies, no keys,
// no payment. Uses the free /api/v1/* preview mirrors and inspects one real
// HTTP 402 x402 payment challenge plus the MCP endpoint.
// Run: node examples/pluck-preview.mjs

const BASE = "https://plucklive.com";

async function getJson(path) {
  const res = await fetch(BASE + path);
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text.slice(0, 500);
  }
  return { status: res.status, body };
}

async function main() {
  const calls = [
    ["url-markdown", "/api/v1/url-markdown?url=https%3A%2F%2Fplucklive.com"],
    ["email-verify", "/api/v1/email-verify?email=hello%40example.com"],
    ["domain-intel", "/api/v1/domain-intel?domain=plucklive.com"],
    ["github-repo", "/api/v1/github-repo?repo=vercel%2Fnext.js"],
    ["score-hook", "/api/v1/score-hook?hook=Stop%20scrolling%2C%20this%20serum%20changed%20my%20skin%20in%207%20days"],
  ];

  for (const [name, path] of calls) {
    const { status, body } = await getJson(path);
    console.log(`--- ${name} (HTTP ${status})`);
    console.log(JSON.stringify(body));
  }

  // Paid endpoint without payment: expect HTTP 402 with an x402 v2 challenge.
  const paid = await fetch(
    BASE + "/api/x402/shopify-extract?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
  );
  const challenge = await paid.json();
  console.log(`--- shopify-extract x402 challenge (HTTP ${paid.status})`);
  console.log(
    JSON.stringify({
      x402Version: challenge.x402Version,
      error: challenge.error,
      accepts: challenge.accepts,
    })
  );

  // MCP endpoint: a plain GET must answer 405 telling clients to POST JSON-RPC.
  const mcp = await fetch(BASE + "/api/mcp");
  console.log(`--- MCP server GET probe (HTTP ${mcp.status})`);
  console.log((await mcp.text()).trim());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
