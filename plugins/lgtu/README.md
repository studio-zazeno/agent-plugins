# LGTU: Looks Good To Users

LGTU is a free design review skill for Claude, Grok Build and Codex by studio zazeno. Your agent reviews what you built like a senior product designer and gives a verdict before you ship.

It is for product managers, developers and founders without a designer at hand. Point it at a screenshot, a page, a flow, a prototype, a pull request with UI changes or a feature spec.

## Use it

Ask your agent, in your own words:

- "Does this LGTU?"
- "Is this ready to ship?"
- "Review what my agent built."

You get a verdict first, then what to fix, in order of what matters most to the user, and what to tell your agent.

## Install

In Claude Code:

```
/plugin marketplace add studio-zazeno/agent-plugins
/plugin install lgtu@zazeno
```

In any other agent that reads the Agent Skills format:

```
npx skills add studio-zazeno/agent-plugins --skill lgtu
```

## What it runs, sends or stores

Nothing. The plugin is one skill: text files your own agent reads. It has no scripts, no hooks and no servers, and it sends nothing to studio zazeno.

## More

Example reviews and answers: [zazeno.com/lgtu](https://zazeno.com/lgtu/). License: [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/), free to use, also at work.
