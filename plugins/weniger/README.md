# Weniger

Weniger is a free skill for coding agents by studio zazeno. It reworks your interface with 24 principles, inspired by Dieter Rams and his motto: less, but better.

It changes the interface: colour, depth, corners, type styles, spacing and motion. Your content, your structure and your links stay where they are.

## Use it

Ask your agent for one of four things:

- **Rework:** "Rework this site with Weniger."
- **Build:** "Build this with Weniger."
- **Audit:** "Audit this page with Weniger." It scores and reports, and changes nothing.
- **Reduce:** "What can go?" It removes or merges only what you agree to.

## Install

In Claude Code:

```
/plugin marketplace add studio-zazeno/agent-plugins
/plugin install weniger@zazeno
```

In any other agent that reads the Agent Skills format:

```
npx skills add studio-zazeno/agent-plugins --skill weniger-ui
```

## What it changes, runs and sends

- **It changes files in your project** when you ask for a rework, a build or a reduce: styles and components. An audit changes nothing, and a reduce changes only what you agree to.
- **It never overwrites your `DESIGN.md`.** Without one, it offers a template and adds it only when you agree.
- **It asks for a second look.** After a rework or a build, your agent may start a subagent that scores the page and has it fixed, at most three times.
- **It says what it did not check.** If your project already passed its own design check (a `zaffo.config.mjs` with a passed result), Weniger relies on that for colours, sizes and contrast, and names it in the report.
- **It sends nothing.** The plugin is one skill: text files your own agent reads. It has no scripts, no hooks and no servers. The first report ends with our email address, for you to use or not.

## If something goes wrong

- The skill does not start: name it, as in "Rework this site with Weniger."
- You want to undo a change: go back in your version control. Commit your work before a rework.
- Something else: [open an issue](https://github.com/studio-zazeno/agent-plugins/issues) or write to hi@zazeno.com.

## More

Before and after, and every component to try: [zazeno.com/weniger](https://zazeno.com/weniger/). License: [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/), free to use, also at work. The `DESIGN.md` template that comes with it is CC0.

Weniger is not affiliated with or endorsed by Dieter Rams or Braun.
