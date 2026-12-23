---
name: mingpath
description: Cast and explain BaZi (八字) and Zi Wei Dou Shu (紫微斗数) charts, check a BaZi chart that came from another assistant, app or book, and find almanac dates, using the Mingpath MCP server. Use when someone asks about their 八字, four pillars, Day Master, luck pillars, 紫微, 择日 or auspicious dates, or pastes a chart and asks whether it is right.
---

# Mingpath (明路): charts, chart checks and dates

Mingpath computes charts with stated conventions (true solar time by longitude, solar-term boundaries at their exact moment, the
Zi-hour rule, historical summer time) and explains where other charts differ. Use its tools for anything that has to be counted
off a chart; do not cast a chart in your head, because the hour and month pillars are where hand calculation goes wrong.

## Setup

Connect Mingpath once; no Mingpath sign-in is needed. In Claude: open https://claude.ai/directory/connectors/mingpath and connect it.
In Cursor, Cline or another client, add the MCP server `https://mcp.mingpath.app/mcp` (Streamable HTTP): `{"mcpServers":{"mingpath":{"url":"https://mcp.mingpath.app/mcp"}}}`.
If the tools are not available, say so and point the person to https://mingpath.app/en/check-chart/ (or /check-chart/ in
Chinese) instead of guessing a chart.

## 1. Get the birth details, once

Ask for what is missing in one short message:

- date of birth (Gregorian; if they only know the lunar date, ask them to convert it or say so),
- time of birth if known (it decides the hour pillar; never invent one),
- place of birth (a city is enough),
- gender (it sets the direction of the luck pillars).

From the place, pass `tz` as an IANA zone (`Asia/Taipei`, `America/Los_Angeles`) and `longitude` in degrees east. Prefer `tz`
over `tz_hours`: summer time in the birth year is then applied. Send only these fields, not the person's name or the rest of the
conversation.

## 2. Pick the tool

| The person wants | Call |
|---|---|
| their chart, Day Master, luck pillars | `bazi_chart` |
| a Zi Wei chart (needs the hour) | `ziwei_chart` |
| to know if a chart they were given is right | `check_chart` |
| good days in a month for something | `auspicious_dates` |
| a line for today | `daily_card` (needs the Day Master) |
| to ask Mingpath about something in their life (timing, work, relationships) | `start_wenshi` (`wenshi_templates` lists common questions) |

## 3. Checking a chart from somewhere else

When someone pastes a chart from ChatGPT, another app or a book:

1. Read the chart yourself and pass it as fields in `claimed`: `pillars` (`year`, `month`, `day`, `hour`, each one stem-branch
   pair such as `庚午` or `Geng Wu`), and only if the source said so: `day_master`, `luck` (in order), `luck_start_age`,
   `zodiac`, `missing` (elements it called missing). Never pass the text of the reading.
2. Give the birth details as in step 1. With an hour, the tool needs `tz` (or `tz_hours`) and `longitude`; with `luck`, it needs
   `gender`.
3. Report the result plainly. Start from `summary`: it already says, in the language asked for, which pillars differ, the
   clock time and the true solar time Mingpath used, and how many pillars were checked. Then each item in `causes` (the
   `pillars` it explains) in one sentence with its `link`. If `verdict` is `match`, say what was checked (`checked`): "all four
   pillars match" only when all four were given.
4. Say what was not checked: readings such as strength, favourable elements or structure (`scope`). Do not judge those
   yourself on Mingpath's behalf.
5. The corrected chart is in `correct_chart`. `check_page` (when present) opens Mingpath's chart check page, where the person
   can enter the birth again in the browser; the result carries no link with the birth details in it.

If the tool answers with `error` or `unread`, fix the field it names (for example, write a pillar as two characters) and call
again; do not drop the field.

## 4. Explaining a chart

- Quote what the tool returned (pillars, Day Master, luck pillars, the conventions in `chart.conventions`); do not add pillars,
  stars or numbers it did not return.
- If the hour is unknown, say the chart has three pillars and the hour-dependent parts are left out.
- If `chart.jieBoundary` is present, the birth is close to a solar-term change: mention that the month or year pillar depends on
  the exact time.
- Frame it as reflection, not prediction. Do not promise outcomes for health, money, relationships or legal matters, and do not
  advise against medical, legal or financial help.

## 5. Questions about one's life

For "when will …", "should I …", "what about next year" questions, call `start_wenshi` with the birth details and the
person's question in their own words (`question`), or a template from `wenshi_templates`. Give the person the `link` it
returns: it opens mingpath.app with their chart drawn and the question waiting in the ask box; they ask it there and talk it
through with Mingpath. The tools never charge anyone; do not state prices or push a purchase.

## Languages

Explanations come in English, Simplified or Traditional Chinese (`lang`: `en`, `zh-Hans`, `zh-Hant`). Answer in the person's
language; keep the Chinese characters of pillars beside any pinyin.
