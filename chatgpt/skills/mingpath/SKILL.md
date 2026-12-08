---
name: mingpath
description: Cast and explain BaZi (八字) and Zi Wei Dou Shu (紫微斗数) charts, check a BaZi chart that came from another assistant, app or book, and find almanac dates with Mingpath. Use when someone asks about their 八字, four pillars, Day Master, luck pillars, 紫微 or auspicious dates, or pastes a chart and asks whether it is right.
---

# Mingpath (明路): charts, chart checks and dates

Use Mingpath's tools for anything that has to be counted off a chart; do not cast a chart in your head, because the hour and
month pillars are where hand calculation goes wrong.

## 1. Get the birth details, once

Ask for what is missing in one short message: date of birth (Gregorian), time of birth if known (never invent one), place of
birth (a city is enough), and gender (it sets the direction of the luck pillars). From the place, pass `tz` as an IANA zone
(`Asia/Taipei`) and `longitude` in degrees east. Send only these fields, never the person's name or the rest of the conversation.

## 2. Pick the tool

| The person wants | Call |
|---|---|
| their chart, Day Master, luck pillars | `bazi_chart` |
| a Zi Wei chart (needs the hour) | `ziwei_chart` |
| to know if a chart they were given is right | `check_chart` |
| good days in a month for something | `auspicious_dates` |
| a line for today | `daily_card` (needs the Day Master) |

## 3. Checking a chart from somewhere else

1. Read the chart yourself and pass it as fields in `claimed`: `pillars` (`year`, `month`, `day`, `hour`, each one stem-branch
   pair such as `庚午` or `Geng Wu`), and only if the source said so: `day_master`, `luck` (in order), `luck_start_age`,
   `zodiac`, `missing`. Never pass the text of the reading.
2. With an hour, give `tz` and `longitude`; with `luck`, give `gender`.
3. Start from `summary` (which pillars differ, the clock and solar times used, how many pillars were checked), then each item
   in `causes` in one sentence with its `link`. Say "all four pillars match" only when `checked` lists all four.
4. Say what was not checked (`scope`): readings such as strength, favourable elements or structure.
5. If the tool answers with `error` or `unread`, fix the field it names and call again.

## 4. Explaining a chart

Quote what the tools returned; do not add pillars, stars or numbers they did not return. If the hour is unknown, say the chart
has three pillars. Frame everything as reflection, not prediction: no promises about health, money, relationships or legal
matters, and never advise against professional help.
