# Mingpath skills

Agent skills for [Mingpath (明路)](https://mingpath.app/en/agents/): BaZi (八字) and Zi Wei Dou Shu (紫微斗数) charts, a check
for BaZi charts made by other assistants or apps, and almanac dates, through the Mingpath MCP server
(`https://mcp.mingpath.app/mcp`, no sign-in).

| Skill | What it teaches an agent |
|---|---|
| [`skills/mingpath`](skills/mingpath/SKILL.md) | Collect birth details once, call the right tool, check a pasted chart field by field, explain results with their conventions, and hand over a link for a full question. |

## Dataset

[`datasets/conventions`](datasets/conventions/README.md): twenty invented births cast under four combinations of two chart
conventions (true solar time or clock time; whether the late Zi hour changes the day). Public domain (CC0). Use it to check a
calculator, a library or an assistant against stated rules.

## Install

- **Claude (apps)**: connect [Mingpath in the Claude directory](https://claude.ai/directory/connectors/mingpath); that is enough to use the
  tools. The skill is optional: download `skills/mingpath` as a folder (or zip it) and upload it under Settings → Capabilities →
  Skills.
- **Claude Code**: copy `skills/mingpath` to `~/.claude/skills/mingpath` (or `.claude/skills/` in a project) and add the server:
  `claude mcp add --transport http mingpath https://mcp.mingpath.app/mcp`.
- **Other agents**: `SKILL.md` is plain Markdown with a short front matter; load it as instructions and connect the MCP server.

## 中文 / 中文（繁體）

给 AI 助手用的明路技能包：排八字与紫微盘、核对别的助手或软件排的八字、查择日。在 Claude 里，打开[目录里的明路](https://claude.ai/directory/connectors/mingpath)
连接就能用；别的助手，把 `skills/mingpath` 装进去，再把 `https://mcp.mingpath.app/mcp` 加为连接器。明路这边不用登录。

給 AI 助理用的明路技能包：排八字與紫微盤、核對別的助理或軟體排的八字、查擇日。在 Claude 裡，打開[目錄裡的明路](https://claude.ai/directory/connectors/mingpath)
連接就能用；別的助理，把 `skills/mingpath` 裝進去，再把 `https://mcp.mingpath.app/mcp` 新增為連接器。明路這邊不用登入。

## Privacy

The tools receive only the birth details they need and, for the chart check, the chart as separate fields. See the
[privacy policy](https://mingpath.app/en/privacy/#p2).

## License

MIT, see [LICENSE](LICENSE). Mingpath is a reflection tool, not a prediction of events.
