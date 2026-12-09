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

## Demo video script (about 2 minutes)

Record in ChatGPT developer mode with Mingpath connected. Use a new chat for each prompt, and keep both the prompt and the
tool result visible on screen. Use only these made-up birth details. Do not mention prices.

| Time | Prompt | Hold the screen on |
|---|---|---|
| 0:00–0:10 | (none) | Mingpath enabled in ChatGPT, with its name and icon |
| 0:10–0:32 | Cast my BaZi chart. I was born on 3 March 1988 at 7:45 am in Taipei, female. | The four pillars 戊辰 甲寅 丁巳 甲辰, Day Master 丁, and the luck pillars |
| 0:32–0:58 | Another AI said my chart is 庚午 癸未 丁亥 丁未. I was born 21 July 1990 at 1:10 pm in Singapore, female. Is that right? | Only the hour pillar differs (丁未 given, 丙午 by Mingpath); 1:10 pm clock time is about 11:59 true solar time; the cause is clock time |
| 0:58–1:18 | Can you verify my four pillars? Born 21 July 1990, 1:10 pm, Singapore, female. Pillars: 庚午 癸未 丁亥 丙午. | "All four pillars match", plus the note that readings such as strength are not checked |
| 1:18–1:40 | Show my Zi Wei Dou Shu chart: 14 August 1992, 10:00, Singapore, female. | The twelve palaces and the main stars |
| 1:40–2:00 | Which days in March 2027 are traditionally good for signing a contract? | The contract days from matching_days (22, 25 and 28 March) and "Not a guarantee of outcome". Record this segment only after Mingpath release with PR #68 is live |

(Script by Big Brother, 2026-12-08.)
