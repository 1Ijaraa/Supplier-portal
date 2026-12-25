# The Corporate Supplier Sustainability Portal

## Identity
A public single page that tells The Corporate's Tier 1 suppliers what is asked of them, why, and how to respond; they open it from a link, with no login.
Tier: 1 — a static page, no database, nothing collected by the page (D1+A1)
Spec version governed: v1.0 — the version of docs/product-spec.md these rules were derived from.
Position: Standalone

## Session Protocol
You open in plan mode (.claude/settings.json). You read and propose; you change nothing until the builder approves the plan.

At the start of every session:
1. Pull the latest from main before reading anything else.
2. Branch rule: never work on main, push to main or merge. Work on the session's branch (`claude/...`). Every session ends with a pull request the builder merges.
3. If docs/product-spec.md is newer than the governed version above, STOP and tell the builder to re-run the Project Governor.
4. Read PROGRESS.md (recreate it with the structure below if missing) and docs/checks.md. If Live URL reads "none yet" but the builder has connected Netlify and merged, ask for the address and record it.
5. Increment the session number and date in PROGRESS.md.
6. If "Notes for next session" has content, repeat it back, treat it as priority, then clear it.
7. Plan first. State the lane: **fix** (the tool is not yet what the spec says) or **change** (something the spec does not say). A change with an unmoved spec version: STOP, tell the builder to describe it in a new session, and offer to add it to the Backlog. Otherwise propose what changes, in what order, which checks prove it and what could break. Wait for approval, write the plan into PROGRESS.md, then build.
8. In session 1, run First Session Setup before any build work.

Save point, after any module, fix or change: update PROGRESS.md; commit and push the branch; confirm with `git ls-remote origin <branch>`; tell the builder "Save point pushed: [what changed]". Never end a session without one.

Done means the checks pass: run every row of docs/checks.md you can, write result and date; run the verifier agent and paste its report under "Check results"; only then report the phase done and hand the builder their rows. Fix the tool, never the row.

End of session:
1. First build: before the pull request, ask the builder to connect Netlify once (Add new project → Import an existing project → GitHub → this repo; Branch to deploy: main; keep the settings from netlify.toml).
2. Push, confirm, open the pull request (or give https://github.com/1ijaraa/supplier-portal/compare/main...[branch]?expand=1).
3. When the builder says *checks*, give every builder row as a numbered list of actions with what they should see; they reply with failed numbers or "all pass". Record results and fix failures in this session.
4. When they pass, record First deploy, push, and ask the builder to merge and delete the branch. After a first merge, ask for the site address and check the live site.

First Session Setup (session 1 only):
1. Create docs/ and move product-spec.md, intent.md (and any intent-[date].md) and checks.md into it. Stop if one is missing.
2. Write netlify.toml: `[build]` with `publish = "site"` and no command.
3. Commit and push before building.

PROGRESS.md structure: header (Session / Last updated / Live URL / First deploy / Stage), Plan for this session, Current state, Last session, Remaining work, Check results, Build decisions, Known issues, Backlog, Notes for next session.

## Commands
```
npx serve site
```

## Tech Stack
HTML · CSS · JavaScript · Netlify. No framework, build step or third-party requests. GitHub push → Netlify auto-deploy; no Netlify connector. No environment variables or keys.

## Hard Rules
- Only `site/` is published. Never publish the repo root: it holds project documents.
- Never commit the Program Charter or the Procurement Sustainability Strategy.
- Page text carries no reporting-standard codes and no "ESRS". Themes are only: climate, pollution, water, circular economy, people, governance.
- No figure, date, address or requirement beyond docs/product-spec.md.
- No form, upload, analytics, cookies or external scripts and fonts. The answer to the question is never stored or sent.
- Publish the three document files unchanged, and only while the builder's clearance stands.
- Complexity: build no rate limit, queue, retry, scan, monitor or test framework.
- Never edit docs/checks.md to make a check pass.
- One intent per session.

## Things Claude gets wrong
Read before every save point. A mistake corrected twice is added here as one line.
- Writing a key value into a file or a command.
- Publishing a file that was not cleared, or serving anything outside `site/`.
- Reporting a phase done without running its checks and the verifier.

## Project Structure
```
/                 CLAUDE.md, PROGRESS.md, netlify.toml
/.claude/settings.json
/docs             intent.md, product-spec.md, checks.md
/site             index.html, styles.css, script.js, robots.txt
/site/documents   the three downloadable files
/site/fonts
```

## Brand
No brand skill. These rules apply until one is added:
- Background #F2F2F2 · text and primary blocks #000000 · accent #C8F135 (on black or behind black text, never as text on light)
- Playfair Display headings, DM Sans body, self-hosted
- Logo: black square with "C" beside "THE CORPORATE"
- No drop shadows; corners 4px maximum

## Business Rules
- Decision tree: no answer = both paths normal, no Reset. Yes = Path A highlighted and labelled "Your route", B dimmed. No = the reverse. Reset returns to no answer; reload forgets it.
- A dimmed path stays readable with working links. Without JavaScript both paths show and the buttons are hidden.
- A valid EcoVadis scorecard means issued within the last 12 months; it replaces the assessment only.

Out of scope — do not build: in-page form or upload; database, accounts, login; response summary or tracking; scoring or Scope 3 calculation; automatic EcoVadis validation; automated emails; online signing; other languages.

## Reference Docs
- docs/intent.md — why the tool exists
- docs/product-spec.md — page text, behaviour and files
- docs/checks.md — what done means
