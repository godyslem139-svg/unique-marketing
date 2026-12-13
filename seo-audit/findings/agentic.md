# Agent readiness: www.uniquee-ws.com (2026-12-06)

## Lighthouse Agentic Browsing
Unavailable: PSI HTTP 429 (daily quota, no API key) for both mobile and desktop. No X/N reported. Retry with a Google API key (/seo google setup). No local Lighthouse run was made.

## Agent-UX heuristic (separate from Lighthouse): 96/100, complete
132 interactive nodes (23 buttons, 108 links), 0 unnamed interactive, 21 landmarks, 0 div-onclick widgets. 4952 a11y nodes. Issue: 1 input without accessible label (-4). Contact form and WhatsApp CTAs: no unnamed controls found; the one unlabeled input should be located and labelled (aria-label or label).

## Findings
- P1 (fix): robots.txt Sitemap line uses the apex host (https://uniquee-ws.com/sitemap.xml), which redirects to www. Use https://www.uniquee-ws.com/sitemap.xml. robots.txt is served identically on www.
- P2: 1 input lacks an accessible label (agent-UX).
- P2: llms.txt exists and passes Lighthouse rules, but has format notes: "Website:" line is not a [name](url) link, "## Optional & ..." should be "## Optional", 7 list items without links, 62 of 80 links without notes. Two Arabic-slug blog links answer 308 (percent-encoding redirect). llms-full.txt is 404 (optional). Contains a personal gmail address and prices (owner to confirm).
- P3 (info): no Content-Signal line; no named AI groups (all agents fall to `*`). Draft in fixes/03-robots-or-llms.txt.
- Pass: server-rendered (5132 words without JS), robots.txt reachable, true 404s (no catch-all 200), no AI crawler blocked at root.
- Opportunity, not defect: Markdown delivery (Accept: text/markdown 200 html, /index.md 404), WebMCP (0 registerTool, 0 forms in static homepage HTML; the contact form is probably on /contact or JS-injected, unverified), ai-catalog.json (404), API catalog, OAuth, A2A agent card, UCP all 404/na.

## Access policy (robots.txt, all via `*` Allow: /)
- Training (GPTBot, ClaudeBot): allowed
- Search (OAI-SearchBot, Claude-SearchBot, PerplexityBot): allowed
- User-triggered (ChatGPT-User, Claude-User, Perplexity-User, Google-Agent): allowed; vendor behavior: Claude-User honours robots, ChatGPT-User may not apply, Perplexity-User and Google-Agent generally ignore it.

## Standards status (facts checked 2026-09-23)
WebMCP: W3C Community Group draft, not a standard. Content-Signal: Cloudflare policy plus IETF draft, a preference only; Google does not act on it. ai-catalog.json (ARD 1.0): draft/proposal. llms.txt: community proposal; Google Search ignores it. No ranking, citation or traffic effect is promised.

Browser sandbox: render ran with no sandbox warning on stderr.
