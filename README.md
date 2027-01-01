# Free design skills for your AI agent

By [studio zazeno](https://zazeno.com). For Claude, Codex, Grok Build and other agents.

## Weniger: less, but better

<a href="https://zazeno.com/weniger/play/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/weniger-board-dark.webp"><img src="assets/weniger-board-light.webp" width="100%" alt="Components of the Weniger board at work: a dial, a clock, a keypad, switches and a slider"></picture></a>

```
npx skills add studio-zazeno/agent-plugins --skill weniger-ui
```

Then ask: "Rework this site with Weniger." · [Try all 31 components](https://zazeno.com/weniger/play/) · [More about Weniger](https://zazeno.com/weniger/)

## LGTU: a design review before you ship

<a href="https://zazeno.com/lgtu/"><img src="assets/lgtu-review.webp" width="100%" alt="LGTU reviews a parking screen that an agent built, from the question Does this LGTU? to the answer Ship it"></a>

```
npx skills add studio-zazeno/agent-plugins --skill lgtu
```

Then ask: "Does this LGTU?" · [See example reviews](https://zazeno.com/lgtu/)

## Install

**Claude Code**

```
/plugin marketplace add studio-zazeno/agent-plugins
/plugin install <plugin>@zazeno
```

**claude.ai and the Claude desktop app:** Customize → Plugins → Add marketplace → `studio-zazeno/agent-plugins`, then add the plugin.

**Other agents (Grok Build, Codex, GitHub Copilot and more):** the skills follow the open Agent Skills format. Install them with

```
npx skills add studio-zazeno/agent-plugins
```

## Plugins

| Plugin | What it does | Install |
|---|---|---|
| `weniger` | Gives a site the Dieter Rams treatment in four modes (rework, build, audit, reduce): 24 principles for purpose, depth, measure, colour, motion and honesty, with recipes for controls. Skill `weniger-ui`. Page: [zazeno.com/weniger](https://zazeno.com/weniger/) | `/plugin install weniger@zazeno` |
| `lgtu` | LGTU (Looks Good To Users): a senior product designer's review of what you or your agent built, before you ship it. Skill `lgtu`. Page: [zazeno.com/lgtu](https://zazeno.com/lgtu/) | `/plugin install lgtu@zazeno` |

## License

Skills (everything under `plugins/*/skills/`): © 2026 studio zazeno, [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/). Use them, also at work, and share them unchanged with credit and a link to zazeno.com. Two things that come with Weniger are the exception: the `DESIGN.md` template is CC0, and the React parts are MIT, both yours to change. Everything else: MIT. See `LICENSE`.
