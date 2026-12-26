# AGENTS.md

The house contract for every AI assistant working in this repository: Cursor,
Claude Code, Copilot, Codex, and whatever replaces them next.

This file is the single contract. `CLAUDE.md` is a pointer to it, not a second
opinion. When it disagrees with this file, this file wins; fix the pointer.

Humans: the same rules apply to you, in longer form, in
[`CONTRIBUTING.md`](CONTRIBUTING.md).

## 1. Start from the remote tip, never from what is on disk

Several people and several assistants share this repository, and a cloned
working copy is stale the moment it is made.

```bash
git fetch origin main
git log --oneline origin/main -5
```

Read `origin/main`, branch from `origin/main`, and diff against `origin/main`.
If a file you were told about is missing from the checkout, the checkout is
behind: fetch before you conclude the file does not exist.

Before you write anything, check whether someone else already has uncommitted
work in the tree. `git status` costs nothing and prevents the worst class of
collision.

## 2. Direct to `main` for the owner, pull requests for everyone else

- **The owner pushes directly to `main`.** An assistant working for the owner
  commits atomically on `main` and hands the owner the push; it does not push on
  its own initiative.
- **Everyone else uses a branch and a pull request.** Branch off `main` and name
  the branch for the change: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`,
  `chore/<slug>`. One pull request per concern; a diff nobody can hold in their
  head gets approved on trust, and trust is not review.
- Never force-push `main`, and never force-push a branch that someone else may
  have pulled.
- Do not merge your own pull request, do not enable auto-merge, and do not
  dismiss a review. A human decides when something lands.

## 3. Respect CODEOWNERS

`.github/CODEOWNERS` says who reviews what. Changing a file under `/.github/`,
`SECURITY.md`, `LICENSE`, `.github/gitleaks.toml`, or `.pre-commit-config.yaml`
changes the rules everyone else works under, so those paths are reviewed
separately and deliberately.

Never edit `CODEOWNERS` to route a review around its owner, and never weaken a
ruleset, a required check, or a secret-scanning gate to make a pull request
mergeable. If a gate blocks the change, the gate has found something.

## 4. No secrets, ever

- No credentials, tokens, private keys, AWS access keys, connection strings, or
  customer identifiers in the tree, in a workflow file, in an issue, or in a
  commit message.
- `gitleaks` is a hard gate on your machine: the pre-commit hook reads the staged
  files, so it only works once `pre-commit install` has run. CI does not scan for
  secrets. A finding is the bug: fix the change, never relax the config to land it.
- The game needs no secret and has nowhere to keep one: the repository is public,
  and so is the live site built from it.
- If a secret does reach a commit, stop and report it: see
  [`SECURITY.md`](SECURITY.md). Deleting it in a later commit does not remove it
  from history.

Example and placeholder values must be unmistakably fake. `EXAMPLE-NOT-A-REAL-SECRET`
is a placeholder; a plausible-looking key is a liability even when it is invalid.

## 5. Point at doctrine, do not clone it

House doctrine, platform runbooks, and the production CI estate live in the
repositories that own them. Link to them.

- Do not copy a production platform's workflow estate into this repository. It
  is sized for a production platform and bills runner minutes for nothing here.
- Do not copy customer trees, customer configuration, or customer names into
  this repository.
- Do not vendor another repository's documentation here so it can drift. A link
  that is occasionally stale beats a copy that is silently wrong.

## 6. Write in English

Every file, comment, commit message, pull request description, issue, and wiki
page in this repository is written in English, regardless of the language of the
conversation that produced it. The owner reads and reviews this repository
in English, and a mixed-language tree is unreviewable.

Section 10 lists the exceptions: the game, the README and the wiki home page.

Write plainly. Explain _why_ where the diff cannot. Skip the marketing voice.

## 7. Commits

- Conventional commits: `feat(scope):`, `fix(scope):`, `docs(scope):`,
  `chore(scope):`, `ci(scope):`.
- Atomic, split by concern. One commit per concern.
- **No `Co-Authored-By` trailers and no assistant attribution.** Not in the
  commit message, not in the pull request body, not in a file header. The author
  of record is the human who owns the change.
- Never amend or force-push a commit that is already on `main`.

On a pull request this one is enforced, not requested; on a direct push it is on
you. The `attribution guard` job reads every commit in the pull request, plus its
title and body, and fails on an author or committer address that is not in
`.github/attribution-allow.txt`, on an author or committer **name** that reads as
a tool even when the address is fine, on a `Co-authored-by:` trailer naming
anybody else or a tool, and on an assistant footer: a "Generated with …" line, an
agent run link, the body markers a tool wraps a description in. Commit as the
human who owns the change, with that human's name as well as their address, write
the title and the description yourself, and do not touch the allow-list to get a
green check: adding the identity you are running as, or deleting the file, is the
one thing the rule exists to stop.

## 8. Before you open the pull request

```bash
pre-commit run --all-files
npm test
scripts/tests/attribution-guard-test.sh   # when you touched scripts/
```

Then describe the change honestly in the pull request: what changed, how you
verified it, and what you did not verify.

## 9. Scope discipline

Do what was asked. Do not reformat files you were not asked to touch, do not
rename things in passing, do not add a dependency to save three lines, and do
not add a workflow that a job in `ci.yml` could have done.

If the task turns out to need something outside its scope, say so and stop:
an unexpected change is worse than an unfinished one.

## 10. This repository's own rules

Calcul Flash is a public, static mental-math game for ages 8 to 14, covering the
French collège programme from 6e to 3e. [`CONTRIBUTING.md`](CONTRIBUTING.md) and
[`wiki/Architecture.md`](wiki/Architecture.md) say how it is built; in short:

- **The game stays in the tab.** No analytics, no cookies, no CDN, no backend, no
  third-party request at runtime. Fonts are self-hosted in `fonts/`, and the
  Content-Security-Policy in `index.html` stays `default-src 'self'`. Only four
  things go to `localStorage`: the language, the age, the school level and the
  records. Never a name: `js/store.js` is the one module that writes there, and
  `test/store.test.mjs` holds it to that.
- **GitHub Pages serves the root of `main`** as it is (`.nojekyll`, no build), so a
  push to `main` is a release, and every tracked file outside `.github/`, this one
  included, is on the live site. Do not move the app to `docs/`: the live URL breaks.
- **Versioning moves together.** A change to the live app bumps `APP_VERSION` in
  `js/version.js`, `CACHE` in `sw.js` and `version.json` in the same commit, with a
  `CHANGELOG.md` entry. A new `js/` module joins the `SHELL` list in `sw.js`.
- **The wiki is `wiki/`.** The `wiki` workflow publishes it on a push to `main`.
  Never edit pages in the GitHub wiki UI, and never publish from a laptop.
- **What is French.** The game is French first with an English toggle: player-facing
  copy and question text exist in both languages. The README introduction and
  `wiki/Home.md` are bilingual too, and `js/sources.js` describes the official
  programme in French. Everything else is English.
- **Every question is on the programme.** An answer is one number on the pad or a
  tap on one of the `choices`, and every item carries a source tag registered in
  `js/sources.js`. A new question family comes with tests in `test/`.
- **Actions are pinned** to a full commit SHA with the version in a trailing
  comment. CI fails on anything looser.
- **The licence is MIT.** `LICENSE` stays as it is.

## Repository map

| Path                           | What it is                                               |
| ------------------------------ | -------------------------------------------------------- |
| `index.html`                   | The cabinet screens and the Content-Security-Policy      |
| `404.html`                     | Redirect to the game                                     |
| `js/`, `sw.js`, `version.json` | The game, module by module in `wiki/Architecture.md`     |
| `css/`, `fonts/`, `assets/`    | Arcade styles, self-hosted fonts (OFL), icons and images |
| `test/`                        | `node --test` suites, no browser                         |
| `wiki/`                        | Source of the GitHub wiki                                |
| `scripts/`                     | Wiki sync, and the attribution guard with its tests      |
| `.github/workflows/`           | `ci.yml` (the gate), `attribution-guard.yml`, `wiki.yml` |
