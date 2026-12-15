# BaZi conventions set

Twenty invented birth moments, each cast under four combinations of two chart conventions. Different charting
conventions can produce different pillars for the same birth. This set shows which pillar moves under which convention
in BaZi (八字, Four Pillars), and lets a calculator or an assistant be checked against stated rules instead of against
another tool's unstated ones.

Every birth here is made up. No row describes a real person.

## Files

| File | What it holds |
|---|---|
| `cases.json` | The 20 births, the true solar time for each, and the four pillars under each of the four settings. Also lists, per birth, which pillars depend on the setting. |
| `cases.csv` | The same as a flat table: 80 rows (20 births × 4 settings). |
| `observed/chatgpt-free-2026-12-09.csv` | The pillars ChatGPT (free version) returned for 18 of these births on 2026-12-09, one question per birth, no convention named in the question. |
| `verify_clock.mjs` | Re-computes the two `clock` rows with the open-source lunar-javascript library and compares them with `cases.csv`. |
| `img/` | A picture of worked example W01 (Singapore, clock 13:10, true solar time 11:59). |

## The two conventions that vary

| Column | Value | Meaning |
|---|---|---|
| `hour_from` | `true_solar` | Hour and day pillars from true solar time at the birthplace: clock time, corrected for longitude and the equation of time. |
| | `clock` | Hour and day pillars from the clock time exactly as read off the record. Summer time, where it was in force, is **not** removed. |
| `late_zi` | `keep_day` | A birth from 23:00 to 23:59 keeps that day's pillar; the hour stem comes from the next day. |
| | `next_day` | The day pillar changes at 23:00. |

Held fixed in every row: Gregorian input; the year pillar changes at Lichun (立春) and the month pillar at each jie
term, with the birth and the term compared at the same instant.

`clock_time` is the wall-clock time and `utc_offset` the offset in force at that moment, summer time included (for
example `D02`, New York, 03:01 at −04:00). The `true_solar` rows take summer time out as part of the conversion; the
`clock` rows use the time as read. If your tool removes summer time but does not apply true solar time, neither
setting represents that rule on the eight `D` cases (some pillars may still coincide).

Mingpath's default is `true_solar` + `keep_day`. The other three settings are shown because other tools use them, not
because they are wrong.

## Two rows to paste into a comparison

Use these two fictional cases to test two specific charting conventions. W01 checks clock time versus true solar time; W02 checks whether the day changes at 23:00. See which result each calculator matches, if either.

| id | input (Gregorian, clock time, place) | setting A | chart under A (year month day hour) | setting B | chart under B | what changes |
|---|---|---|---|---|---|---|
| W01 | 1990-07-21 13:10, Singapore (UTC+8, 103.82°E) | hour from true solar time (11:59) | 庚午 癸未 丁亥 **丙午** | hour from clock time | 庚午 癸未 丁亥 **丁未** | hour pillar |
| W02 | 1990-03-15 23:20, Taipei (UTC+8, 121.56°E) | late Zi keeps the day | 庚午 己卯 **己卯** 丙子 | day changes at 23:00 | 庚午 己卯 **庚辰** 丙子 | day pillar, and with it the Day Master |

Neither column is the "right" one: they are different conventions, and a tool should say which it uses. See [Re-running it](#re-running-it) for both the clock-time script and the true-solar-time MCP instructions; all 20 births and four settings are in `cases.csv`.

## What the set shows

- 10 of the 20 births give the same four pillars under all four settings.
- For the other 10, only the hour pillar, only the day pillar, or both change. The year and month pillars never change
  with these two conventions.
- `W01` (Singapore, 21 July 1990, 13:10): clock time gives the hour pillar 丁未, true solar time (11:59) gives 丙午.
  Singapore's clock runs about 70 minutes ahead of the sun.
- `W02` (Taipei, 15 March 1990, 23:20): the hour pillar is 丙子 under every setting, but the day pillar is 己卯 if the
  day is kept until midnight and 庚辰 if it changes at 23:00. The Day Master changes with it.

Both examples are worked through step by step at <https://mingpath.app/en/check-chart/why-different/#examples>.

## About the observed file

It records what one assistant answered on one day. Two of the 20 questions we asked are missing because our capture cut
the replies off. Of the 18 here, 10 match the `true_solar` + `keep_day` row, 6 match a `clock` row, 1 matches a `clock`
row except for the hour stem of a late Zi birth, and 1 (`T02`) matches none of the four. This is not an accuracy score
for any tool: the births were chosen to sit on boundaries, and an answer that follows clock time is following a
convention. The table with every pillar side by side is at <https://mingpath.app/en/check-chart/chatgpt-test/>.

## Re-running it

**Re-run the two `true_solar` rows via MCP.** The `bazi_chart` tool on the Mingpath MCP server
(`https://mcp.mingpath.app/mcp`, no sign-in) always casts from true solar time. Its `zi_rule` argument switches the late
Zi convention: `zi_rule: 2` (the default) is the `late_zi = keep_day` row, `zi_rule: 1` is the `next_day` row. It cannot
produce the `clock` rows.

`W02`, for example:

```json
{ "name": "bazi_chart", "arguments": { "year": 1990, "month": 3, "day": 15, "hour": 23, "minute": 20,
  "tz": "Asia/Taipei", "longitude": 121.56, "gender": "female", "zi_rule": 2 } }
```

Expected pillars: 庚午 己卯 己卯 丙子 (year, month, day, hour). With `"zi_rule": 1` the day pillar becomes 庚辰 and the
other three stay the same. `gender` does not affect the four pillars.

**Re-run the two clock-time settings for each of the 20 cases with `verify_clock.mjs`.** It depends only on the open-source
[lunar-javascript](https://github.com/6tail/lunar-javascript) library, feeds it `clock_time` as it stands, and compares
all four pillars: `late_zi = keep_day` against the library's sect 2, `next_day` against sect 1.

```
npm install lunar-javascript@1.7.8
node verify_clock.mjs
```

It should print `20 of 20 rows the same` for each rule (checked with lunar-javascript 1.7.8). Any other calculator
that lets you turn true solar time off can be compared the same way. The script that generated these files is not
public; this one only checks them.

**Checking another chart**: pass the birth and that chart's pillars to the `check_chart` tool. It names the convention
that explains each difference, or says that none does.

**Your own calculator**: feed it the `date`, `clock_time`, `utc_offset` and `longitude` columns and compare with the
row whose settings match yours. If your tool has no setting for one of the two conventions, compare with both rows.

The files are generated by Mingpath's engine (`engine_commit` in `cases.json`); the two worked examples are asserted
against the site's pages when the files are built.

## Found a difference?

If your calculator, library or almanac disagrees with a row whose settings match yours, please open an issue here with
the row id and your output. A disagreement on a stated convention is exactly what this set is for, and we will correct
the set if it is ours.

## Licence

The files in this folder that Mingpath authored (`cases.json`, `cases.csv`, this README) are released under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/): use them without asking or crediting. The observed file is a
record of a third party's output, provided as is for reference. The rest of this repository is MIT.

## 中文

二十個虛構的出生時刻，每個按兩條排盤約定的四種組合各排一次：時柱和日柱用真太陽時還是鐘錶時間；晚子時（23:00 至
23:59）當天還是 23:00 就換日。年柱以立春為界、月柱以節為界，這兩條在每一列都固定不變。其中 10 個生辰在四種設定下
四柱完全相同，另外 10 個只有時柱、日柱會變。所有生辰都是編的，不對應任何真人。用公開的 MCP 工具 `bazi_chart`
只能重跑真太陽時的兩列（`zi_rule` 2 對應晚子時不換日，1 對應 23:00 換日），鐘錶時間的兩列要用能關掉真太陽時的排盤工具來對。
逐步算例見
<https://mingpath.app/zh-hant/check-chart/why-different/#examples>。

二十个虚构的出生时刻，每个按两条排盘约定的四种组合各排一次：时柱和日柱用真太阳时还是钟表时间；晚子时（23:00 到
23:59）算当天还是 23:00 就换日。年柱以立春为界、月柱以节为界，这两条在每一行都固定不变。其中 10 个生辰在四种设定下
四柱完全相同，另外 10 个只有时柱、日柱会变。所有生辰都是编的，不对应任何真人。用公开的 MCP 工具 `bazi_chart`
只能重跑真太阳时的两行（`zi_rule` 2 对应晚子时不换日，1 对应 23:00 换日），钟表时间的两行要用能关掉真太阳时的排盘工具来对。
