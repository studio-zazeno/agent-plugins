# Review

Part of Weniger UI. Read it in rework and build before you show anything, and in audit as the method itself.

The review scores five criteria, one per group of principles: purpose, depth, measure, colour and motion. The honesty group (21 to 24) is scored with purpose. The criteria and what a 1, 3 and 5 look like are in `DESIGN.md`: the project's own, or the template next to `SKILL.md`.

## Who scores

An agent that checks its own work tends to approve it.

- **Rework and build:** if you can start a subagent, start a fresh one. Give it `DESIGN.md` and the address of the built page, nothing else: not your notes, not your reasoning, not what you hoped to achieve. If you cannot, do a separate pass after the build, with only `DESIGN.md` and the page in front of you, and say in the report that the review was not independent.
- **Audit:** you built nothing, so you score it yourself.

## How

- In a browser, at 390, 768 and 1280 px, light and dark.
- Before scoring, run the hard checks in `DESIGN.md`. In rework and build, fix a failed hard check before anyone scores. In audit, report it as a finding.
- Score each criterion from 1 to 5, each with evidence: the element and what was seen. Look for the weakest point first.
- **No evidence, no score.** Whatever could not be seen (no browser, no dark mode, a state that never showed), name as not checked; never fill it in from the code or from memory.

## Pass

A 4 or higher on every criterion. In rework and build: below that, fix and score again. After three rounds, stop and hand the last scores to the user; the call is theirs. In audit there is no pass or fail to fix: the scores and the changes in order of impact are the result.
