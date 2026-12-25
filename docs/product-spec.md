# Product Spec — The Corporate Supplier Sustainability Portal

**Version:** 1.0
**Date:** 25 December 2026
**Author:** Larry Abdullai
**Status:** Confirmed

---

## Section 1 — Tool Summary

**Tool name:** The Corporate Supplier Sustainability Portal

**What it does:** A public, single-page landing page that explains The Corporate's supplier sustainability engagement programme (the Supplier Engagement Programme 2026) and tells each supplier how to respond: by emailing a valid EcoVadis scorecard, or by completing the Excel questionnaire offline and emailing it back.

**Who uses it:** The Corporate's 500+ Tier 1 suppliers, who receive the link directly. No account.

**Why it exists:** The Corporate needs sustainability data from its supply chain for reporting and cannot contact 500 suppliers in person. A supplier who lands here should understand what is asked, why it matters and how to respond, with nobody walking them through it.

**Build status:** First build — no prior version.

---

## Section 2 — Classification

### Data Model

**Decision:** D1 — all content is written into the page. Nothing is entered, stored or sent by the page. The Yes/No answer lives only in the open tab and is never transmitted.

### Access Model

**Decision:** A1 — anyone with the link can open it. No login.

### Tier

**Tier:** 1 — a static page on Netlify, with no database.

### Standalone or Stack

**This tool is:** Standalone.

---

## Section 3 — Arms

| Arm | Active | Note |
|-----|--------|------|
| AI API | No | |
| Export | No | The questionnaire download is a fixed file, served unchanged |
| Email | No | The page sends nothing. Email buttons are `mailto:` links that open the supplier's own mail app |
| Scheduled Automation | No | |

**Public-tool protections and bot check:** Not applicable. There is no form, AI arm or email arm.

---

## Section 4 — Stack and Deployment

| Detail | Answer |
|--------|--------|
| Frontend | Plain HTML, CSS and JavaScript. No framework, no build step, no third-party scripts |
| Folder layout | Everything served lives in `site/`: `site/index.html`, `site/styles.css`, `site/script.js`, `site/documents/`, `site/fonts/`, `site/robots.txt` |
| Netlify settings | `netlify.toml` at the repo root: publish directory `site`, no build command. **Only `site/` is ever published**, so the spec, intent note and other project files are never served |
| Deployment | GitHub push → Netlify auto-deploy. One branch per session, ending in a pull request with a Deploy Preview. The builder checks the preview, merges and deletes the branch. Claude Code never merges and never pushes to main. On the first build the builder connects the repo to a Netlify site once. No Netlify connector is used |
| Platform owner | The builder, on their own account (assumed; see Section 15) |
| Repository | `1ijaraa/supplier-portal`. To be made private by the builder (Section 15) |

---

## Section 5 — Data Architecture

Not applicable (D1).

## Section 6 — Access and Permissions

Not applicable (A1).

## Section 7 — GDPR

**GDPR outcome:** Not applicable to the page. It has no forms or uploads, sets no cookies, uses no analytics and loads nothing from third parties. Fonts are served from the site itself. Netlify, as host, processes ordinary server request data.

Suppliers' emails and questionnaires contain contact details (the questionnaire asks for a contact name, title and email, and a signatory). They arrive in The Corporate's mailbox, outside this tool. The privacy contact should confirm that an existing supplier privacy notice covers them (Section 15).

---

## Section 8 — Screen and UI Structure

One view: a single scrolling page at `/`, in this order. It must read well on a phone.

**Rules for all page text:**
- Strategic and general tone, partnership rather than demand.
- Themes are named only as **climate, pollution, water, circular economy, people, governance**.
- **No reporting-standard codes anywhere on the page** (nothing such as E1, E2, E3, E5, S2, G1 or their datapoint numbers). CSRD is mentioned by name as context. "ESRS" does not appear.
- No figure, date or requirement beyond those in this spec.

The text below is the content to use. Claude Code may tighten wording but not change its meaning.

### 8.1 Hero and headline figures

- **Eyebrow:** The Corporate · Supplier Engagement Programme 2026
- **Heading:** Supplier Sustainability Portal
- **Intro:** This is where our Tier 1 suppliers join our sustainability engagement programme: what we are asking, why it matters, and how to respond.
- **Deadline, visible without scrolling on a laptop:** Please respond by 30 September 2027.
- **Button:** "Find your route" (jumps to 8.4).
- **Four figures, shown large:**

| Figure | Label |
|--------|-------|
| 690,000 tCO2e | Total carbon footprint (2023) |
| 71% | of it in Scope 3, our value chain |
| 2045 | Net-zero target year |
| 500+ | Tier 1 suppliers |

### 8.2 Why we are asking

- **Heading:** Why we are asking
- **Lead:** We cannot reach our targets, or report on them, without our suppliers. This is the start of a shared journey, not a one-off audit.
- **Three short blocks:**
  - **Our value chain.** Around 71% of our footprint is created in our supply chain, not inside our own plants. Working with suppliers is our single largest lever.
  - **Our ambition.** We are committed to net-zero across our full value chain by 2045, and to cutting market-based emissions 50% by 2030 against our 2023 baseline.
  - **CSRD readiness.** Under the EU Corporate Sustainability Reporting Directive (CSRD), we report value-chain sustainability performance from the 2026 reporting cycle. We cannot report what we cannot see.
- **Priority themes**, six labelled items:

| Theme | One line |
|-------|----------|
| Climate | Value-chain emissions and reduction plans |
| Pollution | Substances of concern, including PFAS |
| Water | Water use and risk, especially in water-stressed areas |
| Circular economy | Waste, recycled content and critical raw materials |
| People | Human and labour rights |
| Governance | Responsible business conduct |

- **Closing line:** Strong performers earn preferential standing, and we work with prioritised suppliers on joint improvement plans.

### 8.3 How it works: Smart Intake

- **Heading:** How it works: Smart Intake
- **Lead:** We recognise the work you have already done. Ask once, then partner.
- **Two items:**
  - **You hold a valid EcoVadis scorecard** (issued within the last 12 months): share it with us. You are exempt from the full assessment.
  - **You do not:** complete one structured assessment. Once, clearly.

### 8.4 What you do now

- **Heading:** What you do now
- **Question:** "Do you hold a valid EcoVadis scorecard issued within the last 12 months?" with **Yes** and **No** buttons.
- **Two path cards beneath, side by side** (stacked on a phone, Path A first). Both are fully visible before any answer.

**Path A — Share your EcoVadis scorecard**
1. Get your current scorecard (issued within the last 12 months).
2. Email it, or its link, to us, with your company's legal name and registered country.
- Button: **Email your scorecard** → `mailto:sustainability-submissions@example.com?subject=EcoVadis%20scorecard%20-%20%5Byour%20company%20name%5D`
- The address is also shown as text.
- Line: You do not need to complete the questionnaire.

**Path B — Complete the questionnaire**
1. Download the Excel file.
2. Complete it offline with your team.
3. Email it back to us.
- Button: **Download the questionnaire (Excel)** → `documents/the-corporate-supplier-questionnaire-2026.xlsx`
- Button: **Email your completed questionnaire** → `mailto:sustainability-submissions@example.com?subject=Supplier%20questionnaire%202026%20-%20%5Byour%20company%20name%5D`
- Line: Attach the file yourself before sending. The address is also shown as text.

- **Note under both paths, always visible:** A valid EcoVadis scorecard replaces the assessment only. Every Tier 1 supplier also needs a signed Supplier Code of Conduct on file (return the signed copy to supplier.compliance@the-corporate.com), and we may ask you for a declaration on PFAS and other substances of concern.

There is **no form or file upload** in the page.

### 8.5 What happens next

A four-step timeline:

| Step | Stage | When | One line |
|------|-------|------|----------|
| 1 | Portal Launch | April 2027 | The portal is shared and both routes open |
| 2 | Data Submission | Deadline 30 September 2027 | You send your scorecard or completed questionnaire |
| 3 | Review & Scoring | Q4 2027 | Our EHS and Procurement teams review submissions and identify gaps |
| 4 | Partnership Plans | Q1 2028 | We agree joint decarbonization and improvement plans with prioritised suppliers |

### 8.6 Resources

| Item | Link |
|------|------|
| Supplier Code of Conduct (version 3.0, PDF) | `documents/the-corporate-supplier-code-of-conduct-2026.pdf` |
| Global Environmental Policy (version 3.1, PDF) | `documents/the-corporate-global-environmental-policy.pdf` |
| EHS help desk | `mailto:ehs-helpdesk@example.com`, address shown as text |

### 8.7 Footer

- The Corporate · Supplier Engagement Programme 2026
- **Confidentiality line:** Confidential. Shared with The Corporate's Tier 1 suppliers for this programme. Please do not forward outside your organisation.

No "About this tool" view (that applies to database tools only).

---

## Section 9 — Logic and Calculations

The decision tree is the only logic. It calculates nothing.

| State | Path A | Path B | Reset control |
|-------|--------|--------|---------------|
| No answer (on load) | Normal | Normal | Hidden |
| Yes | Highlighted, labelled "Your route" | Visibly dimmed | Shown |
| No | Visibly dimmed | Highlighted, labelled "Your route" | Shown |

- The chosen button shows as selected (`aria-pressed`). Choosing the other button switches directly.
- **Reset** returns to the "No answer" state.
- A dimmed card stays readable and its links still work.
- Highlighting is shown by the label and border as well as colour.
- The answer is not saved; reloading the page resets it.
- Without JavaScript, both paths are shown normally and the Yes/No buttons are hidden.

---

## Section 10 — Brand and Visual Direction

**Brand reference:** No brand file. The values below are taken from the attached The Corporate documents.

- **Background:** `#F2F2F2`
- **Text and primary blocks:** `#000000`
- **Accent:** `#C8F135` (lime). Use on black, or as a fill behind black text; never as text on the light background.
- **Fonts:** Playfair Display for headings, DM Sans for body. Self-hosted in `site/fonts/`; if the font files cannot be obtained, use a system serif and sans-serif.
- **Logo:** no logo file. Use a small black square with a "C" beside the words "THE CORPORATE", as on the documents.

**Visual feel:** Clean, professional and corporate. Generous spacing, large headline figures.

---

## Section 11 — API and Credentials

No external services, keys or environment variables.

**Files the build needs.** Copy these, unchanged, into `site/documents/`, under the names given. They were attached to the spec session; if they are not available in the build session, ask the builder to add them.

| Source file | Published as |
|-------------|--------------|
| The_Corporate_Supplier_Questionnaire_2026.xlsx | `the-corporate-supplier-questionnaire-2026.xlsx` |
| The_Corporate_Supplier_Code_of_Conduct_2026.pdf | `the-corporate-supplier-code-of-conduct-2026.pdf` |
| The_Corporate_Global_Environmental_Policy.pdf | `the-corporate-global-environmental-policy.pdf` |

**Do not commit the Program Charter or the Procurement Sustainability Strategy** anywhere in the repo.

**Publishing clearance:** given by the builder on 25 December 2026 for the headline figures and the three files above.

The files contain reporting-standard codes, and the questionnaire is headed "Confidential". The builder has agreed to publish them unchanged. The no-codes rule applies to the page only.

`site/robots.txt` disallows all crawling and `index.html` carries a `noindex` tag, so the page is not listed in search engines. This does not stop anyone who has the link.

---

## Section 12 — Out of Scope — Phase 2

| Deferred feature | Reason |
|------------------|--------|
| Form or file upload in the page | Not in this version; suppliers reply by email |
| Database and saved progress, supplier accounts, login | MVP is frontend only |
| Sustainability manager's summary of all responses, and who has / has not answered (intent note) | Needs stored data; until then the team tracks replies from the mailbox |
| Automated scoring and in-tool Scope 3 calculation | Out of scope this phase |
| Automatic EcoVadis validation | Out of scope this phase |
| Automated confirmation or reminder emails | No email arm |
| Signing the Code of Conduct online | Signed copies are returned by email |
| Other languages | Not needed to validate the first version |

---

## Section 13 — Acceptance Criteria (the checks)

### Data checks

| # | Given | Expected result | Performed by |
|---|-------|-----------------|--------------|
| D1 | The page text | Shows exactly 690,000 tCO2e (2023), 71%, 2045 and 500+ | Claude Code, verifier |
| D2 | The page text | No reporting-standard codes and no "ESRS" | Claude Code, verifier |
| D3 | The timeline | April 2027; 30 September 2027; Q4 2027; Q1 2028 | Claude Code, verifier |
| D4 | The three files in `site/documents/` | Byte-identical to the source files; each link returns its file | Claude Code, verifier |
| D5 | The repo and the published folder | No charter or strategy file; nothing outside `site/` is published | Claude Code, verifier |

### Screen checks

| # | Screen area | What must be true | Performed by |
|---|-------------|-------------------|--------------|
| S1 | Whole page | Sections appear in the order 8.1 to 8.7; no sideways scrolling on a phone | builder, verifier |
| S2 | Decision tree, on load | Both paths normal; no Reset | builder, verifier |
| S3 | Click Yes | Path A highlighted and labelled, Path B dimmed, Reset shown | builder, verifier |
| S4 | Click No | The reverse of S3 | builder, verifier |
| S5 | Click Reset | Back to S2 | builder, verifier |
| S6 | Keyboard only | Yes, No, Reset and every link can be reached and used, with visible focus | Claude Code, verifier |
| S7 | Email buttons | Open a new message with the right address and subject | builder |
| S8 | Download and document links | The Excel file and both PDFs open | builder |
| S9 | A colleague who has not seen the project | Can say what is asked, why, by when and which route they would take, without help | builder |

### Refusal checks

None: no login and no database.

---

## Section 14 — Build Path

**This tool's tier:** 1

### Pre-build steps

- [x] GitHub repo exists (`1ijaraa/supplier-portal`)
- [x] Intent saved as `intent.md`
- [x] Tool Architect: spec written and confirmed
- [ ] Builder makes the repository private
- [ ] Project Governor: CLAUDE.md, PROGRESS.md, checks.md and `.claude/settings.json`

### Build session

- [ ] First Session Setup (create `docs/`, move reference files) on the session's branch
- [ ] Claude Code reads the spec, CLAUDE.md, PROGRESS.md and docs/checks.md, proposes the plan; the builder approves
- [ ] Claude Code builds, runs the checks it can, records results in PROGRESS.md, runs the verifier
- [ ] First build only: builder connects the repo to a Netlify site (branch to deploy: main; publish directory comes from `netlify.toml`)
- [ ] Claude Code pushes the branch and opens the pull request
- [ ] Builder does their checks on the Deploy Preview, then merges and deletes the branch
- [ ] Before sending the link to suppliers: resolve the blocking items in Section 15

---

## Section 15 — Open Questions

| Question | Who answers it | Blocking? |
|----------|----------------|-----------|
| Make the repository private (GitHub → Settings → Danger Zone → Change visibility) before the document files are committed | Builder | Yes — before the files are committed |
| Real submissions address to replace `sustainability-submissions@example.com` | Builder | Yes — before suppliers get the link |
| Real EHS help desk address to replace `ehs-helpdesk@example.com` | Builder | Yes — before suppliers get the link |
| Does an existing supplier privacy notice cover the data suppliers email? | Privacy contact | No — but confirm before suppliers get the link |
| The questionnaire asks EcoVadis holders to paste a scorecard link into the file, while the page asks them to email the scorecard. Confirm email alone is acceptable | Builder | No |
| Are the Netlify and GitHub accounts yours personally or your organisation's? | Builder | No |

---

## Section 16 — Tool Version History

| Version | Date | What changed in the tool |
|---------|------|--------------------------|
| v1.0 | 25 December 2026 | Initial build |

---

*Dates note: the charter gives April 2026, 30 September 2026, Q4 2026 and Q1 2027. The builder moved the timeline to 2027, so each is one year later here. The programme keeps its "2026" name; 2023 and 2045 are unchanged.*
