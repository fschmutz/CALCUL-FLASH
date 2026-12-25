# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code
in this repository.

**Follow [`AGENTS.md`](AGENTS.md)**, section 10 included. It is the house contract
for every assistant working here: read it first and in full. This page adds the
commands and the Claude-specific notes; it does not restate or override it.

## Commands

```bash
python3 -m http.server 8080              # http://localhost:8080
npm test                                 # every suite under test/, no dependencies
node --test test/generate.test.mjs       # one suite
pre-commit run --all-files               # workflow syntax and hygiene, as CI runs them
scripts/tests/attribution-guard-test.sh  # the attribution guard, against its fixtures
```

## Claude-specific notes

- **Plan mode on anything that touches `/.github/`.** Workflows, `CODEOWNERS` and
  the gitleaks config change the rules everyone else works under. Show the plan
  before the diff.
- **Read the file before you describe or change it.** The tree is small enough to
  read end to end.
- **Never run `git commit --amend`, `git push --force`, `git rebase` on a pushed
  branch, or `gh pr merge`** unless the instruction to do so was explicit.
- **No "generated with" footers** in commits, pull request bodies, issue comments
  or files (`AGENTS.md` section 7).
- **Subagents inherit this contract.** If you delegate, restate the constraints.
- **Look at the game after a visible change.** Open it in a browser at phone and
  desktop width, in French and in English: the suites under `test/` never load the
  page.
