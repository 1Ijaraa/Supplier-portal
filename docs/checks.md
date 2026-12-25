# Checks — The Corporate Supplier Sustainability Portal

Written against product-spec.md v1.0 · 2026-12-25 · by Project Governor

> What "done" means for this tool. Claude Code runs the rows it can perform and writes the result and date in the last column; the verifier re-runs them; the builder performs the rows marked "builder" on the Deploy Preview before merging. A failing row is fixed in the tool, never in this file.

## Data checks

| # | Given (fixture or action) | Expected result | Performed by | Last result |
|---|---------------------------|-----------------|--------------|-------------|
| D1 | The page text | Shows exactly 690,000 tCO2e (2023), 71%, 2045 and 500+ | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier) |
| D2 | The page text | No reporting-standard codes and no "ESRS" | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier) |
| D3 | The timeline | April 2027; 30 September 2027; Q4 2027; Q1 2028 | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier) |
| D4 | The three files in `site/documents/` | Byte-identical to the source files; each link returns its file | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier) |
| D5 | The repo and the published folder | No charter or strategy file; nothing outside `site/` is published | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier) |
| N1 | netlify.toml | Matches the stack (HTML/CSS/JS: publishes the `site` folder, no build command) | Claude Code | PASS 2026-12-25 (Claude Code) |

## Screen checks

| # | Screen | What must be true | Performed by | Last result |
|---|--------|-------------------|--------------|-------------|
| S1 | Whole page | Sections appear in the order 8.1 to 8.7; no sideways scrolling on a phone | builder, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S2 | Decision tree, on load | Both paths normal; no Reset | builder, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S3 | Click Yes | Path A highlighted and labelled, Path B dimmed, Reset shown | builder, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S4 | Click No | The reverse of S3 | builder, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S5 | Click Reset | Back to S2 | builder, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S6 | Keyboard only | Yes, No, Reset and every link can be reached and used, with visible focus | Claude Code, verifier | PASS 2026-12-25 (Claude Code, verifier); builder |
| S7 | Email buttons | Open a new message with the right address and subject | builder | FAIL 2026-12-25 (builder, Deploy Preview): email button does not open a new message |
| S8 | Download and document links | The Excel file and both PDFs open | builder | PASS 2026-12-25 (builder, Deploy Preview) |
| S9 | A colleague who has not seen the project | Can say what is asked, why, by when and which route they would take, without help | builder | PASS 2026-12-25 (builder, Deploy Preview) |

## Refusal checks

Not applicable: no database, no login.

## How a result is written
`PASS 2026-12-25 (Claude Code)` · `FAIL 2026-12-25 (verifier): [one line why]`.
