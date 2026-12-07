# ChatGPT app package (Mingpath)

Zip the contents of this folder (plugin.json, mcp.json, skills/, assets/ at the top level of the zip) and upload it in the
OpenAI developer platform's app submission. It points at `https://mcp.mingpath.app/mcp-chatgpt`, the endpoint with the free
tools only (bazi_chart, ziwei_chart, check_chart, auspicious_dates, daily_card): no question books, no prices, no purchase
links, as OpenAI's app rules require (§5.1, checked 2026-12-07).

Before submitting:

1. Domain verification: the portal gives a token. It is served from `https://mcp.mingpath.app/.well-known/openai-apps-challenge`
   once the MCP Worker variable `OPENAI_APPS_CHALLENGE` holds it.
2. `demo_recording_url`: record a short walkthrough (connect the app in ChatGPT developer mode, run the five positive prompts)
   and put its URL in plugin.json.
3. Re-read the current submission guidelines; they change.
