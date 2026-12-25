# PROGRESS — The Corporate Supplier Sustainability Portal

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 0 — build not started
**Last updated:** 2026-12-25 — by Project Governor, pre-build
**Live URL:** none yet [Rule: fill in after the first successful deploy]
**First deploy:** not yet [Rule: the date the first pull request was merged with all builder checks passing]
**Stage:** business logic and database [Rule: advance only by what exists. This tool has no database.]

## Plan for this session
None yet. [Rule: state the lane, propose, write the approved plan here. Replaced each session.]

## Current state
Nothing built. Repo contains CLAUDE.md, PROGRESS.md, product-spec.md, intent.md, checks.md, .claude/settings.json.
[Rule: what exists and works now, never what is planned.]

## Last session
None.
[Rule: 3–5 lines, replaced each session.]

## Remaining work
- [ ] First Session Setup: create docs/, move the spec, intent note and checks.md, write netlify.toml, commit
- [ ] Builder: make the GitHub repository private, before the document files are committed
- [ ] Build the portal page (spec Sections 8–10) with its three documents — then run its rows in docs/checks.md and the verifier
- [ ] Checks pass for this stage; verifier report pasted under Check results
- [ ] First build only: builder connects the repo to a Netlify site (Branch to deploy: main)
- [ ] Push the branch, confirm it, open the pull request and give the builder its link
- [ ] Builder checks: the builder rows of docs/checks.md on the Deploy Preview; fix failures
- [ ] Builder: merge the pull request and delete the branch → main deploys; send the site address
[Rule: completed items are absorbed into Current state. This list only shrinks.]

## Check results
None yet. [Rule: verifier and builder results with dates. Kept, never cleared.]

## Build decisions
- netlify.toml publishes `site/` only, so project documents are never served.
[Rule: one line per decision not in the spec.]

## Known issues
- Before suppliers get the link: replace sustainability-submissions@example.com and ehs-helpdesk@example.com with real addresses.
- Before suppliers get the link: privacy contact to confirm a notice covers emailed contact details.
- The questionnaire asks EcoVadis holders to paste a link in the file; the page asks them to email the scorecard.
- Netlify and GitHub account ownership not confirmed (assumed the builder's own).
[Rule: one line each; remove when resolved.]

## Backlog
- Form or file upload in the page — suppliers reply by email in this version
- Database, saved progress, supplier accounts, login — MVP is frontend only
- Sustainability manager's summary and who-has-answered view — needs stored data
- Automated scoring and Scope 3 calculation — out of scope this phase
- Automatic EcoVadis validation — out of scope this phase
- Automated confirmation or reminder emails — no email arm
- Online signing of the Code of Conduct — signed copies are emailed
- Other languages — not needed for the first version
[Rule: deferred items live here; nothing is built without being promoted.]

## Notes for next session
None.
[Rule: builder writes here; read aloud, act, clear.]
