# PROGRESS — The Corporate Supplier Sustainability Portal

> Claude Code: read this file at the start of every session, before touching
> anything. Update it at every save point. Replace content — do not append.
> History lives in git.

**Session:** 1
**Last updated:** 2026-12-25 — page built
**Live URL:** none yet [Rule: fill in after the first successful deploy]
**First deploy:** not yet [Rule: the date the first pull request was merged with all builder checks passing]
**Stage:** business logic (no database) [Rule: advance only by what exists.]

## Plan for this session
Build lane, approved by the builder: build files, First Session Setup, the page and its documents, checks and verifier, pull request.
[Rule: state the lane, propose, write the approved plan here. Replaced each session.]

## Current state
The portal page is built in site/ with the three documents and self-hosted fonts. docs/ holds the spec, intent note and checks; netlify.toml publishes site/. Not yet deployed. Netlify is connected; pull request https://github.com/1Ijaraa/Supplier-portal/pull/1 is open.
[Rule: what exists and works now, never what is planned.]

## Last session
First Session Setup and the page build. Claude Code rows pass.
[Rule: 3–5 lines, replaced each session.]

## Remaining work
- [ ] Builder: merge the pull request and delete the branch → main deploys; send the site address
[Rule: completed items are absorbed into Current state. This list only shrinks.]

## Check results
2026-12-25, verifier, commit 17e6391: D1–D5, N1, S1–S6 PASS; secrets PASS; database not applicable. S7–S9 are the builder's. Verdict: ready for the builder's checks.
2026-12-25, builder on Deploy Preview: checks 1–5, 7, 8 (S1–S5, S8, S9) PASS; check 6 (S7) FAIL, no new message opens.
[Rule: verifier and builder results with dates. Kept, never cleared.]

## Build decisions
- netlify.toml publishes `site/` only, so project documents are never served.
- 2026-12-25: the builder chose to keep the repository public, so it holds the documents, spec and notes openly. This replaces the spec's "make private" step.
[Rule: one line per decision not in the spec.]

## Known issues
- Before suppliers get the link: replace sustainability-submissions@example.com and ehs-helpdesk@example.com with real addresses.
- Before suppliers get the link: privacy contact to confirm a notice covers emailed contact details.
- The questionnaire asks EcoVadis holders to paste a link in the file; the page asks them to email the scorecard.
- Check S7 fails on the builder's device: the email button opens no new message. Addresses are shown as text. Accepted by the builder 2026-12-25; no change made.
- supplier.compliance@the-corporate.com comes from the Code of Conduct; confirm the mailbox is monitored.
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
