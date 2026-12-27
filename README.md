# main — home page + shared design for all study sites

- `index.html` — the student home page that links every summary and practice site.
- `site-theme.css` / `site-theme.js` — the shared design language. Every site loads them from here
  (`../main/site-theme.css`), so a change here updates all sites at once:
  course colors (section 1), reading themes light/sepia/dark (2), footer + theme switcher (3),
  and the hooks that map the course color into each site family (4).
- `site-feedback.js` — "report a problem" / "ask the lecturer" buttons for the quiz-style practice sites.

Each site declares only which course it is, e.g.
`<script src="../main/site-theme.js" data-course="os" data-fam="os" data-footer="main"></script>`.
To change a course color, edit its line in section 1 of `site-theme.css`.

## Writing rules: Hebrew + English on every site

The theme can't fix these in CSS: they are about how the HTML is written. Each rule comes from a bug that shipped.

0. **Mark it while writing, not afterwards.** Whoever writes the sentence knows where it ends; a script run later
   only guesses from characters. Wrap every English token and formula as you write it (in build scripts with helpers
   like `B('RE')` and `S('R ⊆ RE')`), keep Hebrew punctuation outside the marks, and treat the auto-wrappers below
   as checks whose every change is reviewed by eye.
1. **One LTR run per English token, never across punctuation.** Wrap each English word or symbol in its own
   `<bdi dir="ltr">`. A run that spans a sentence end or a list comma flips the order of the sentence:
   - wrong: `R בתוך <bdi dir="ltr">RE. HALT</bdi> ב-RE` (the end of one sentence and the start of the next become one LTR block, so the period and the reading order come out wrong)
   - right: `R בתוך <bdi dir="ltr">RE</bdi>. <bdi dir="ltr">HALT</bdi> ב-RE`
   The auto-wrapper (`wrap_bidi.py` in the study-guide skill, `renderText()` in the practice-site template)
   makes this mistake on its own when it is left to do the writing; `fix_merged_bidi.py` (or `splitMergedRuns()` in the
   template) is the last safety net and must find nothing.
2. **Claim and step labels are Hebrew; the formula comes after the colon.**
   - wrong: `<strong>טענה <span class="ltr nw">1, R ⊆ RE ∩ coRE</span>:</strong>`
   - wrong: `<strong><span class="ltr nw">R ⊆ coRE</span>:</strong>` (a formula as a bold label)
   - right: `<strong>טענה 1:</strong> <span class="ltr nw">R ⊆ RE ∩ coRE</span>.`
3. **Colons go inside the bold label:** `<strong>הוכחה:</strong>`, not `<strong>הוכחה</strong>:`.
4. **No Hebrew inside a formula block** (`.f` / KaTeX). Explain in a Hebrew line above or below it.
   A long chain of `⟹` goes on separate lines in a `.f fl` block instead of wrapping mid-line.
5. **Arrows in Hebrew prose are `←`.** `→` only inside an LTR span, and never `⇒`/`⇐` in prose.
6. **Diagrams must agree with their caption:** every element sits in the region the text says it belongs to,
   and the diagram's title doesn't reuse a symbol that also appears as an element inside it.
7. **The page body is the material, not a report of the lecture.** No "the lecturer said", "a student asked", lecture
   numbers or dates in definitions, proofs, examples, box titles or practice solutions: state the point itself.
   A lecture note is kept only if it helps understanding or matters for the exam, and a short one (a sentence or
   two) is worked into an existing sentence, box or table row as plain material, with no window and no date:
   "במבחן מצפים להסבר במילים, לא רק לנוסחאות". If the page already says it, drop the note.
   Only a long explanation that would interrupt the page goes in a collapsed window next to its topic, with the
   lecture date: `<details class="ctx"><summary>🎓 מההרצאה (21/12): נושא ההערה</summary><p>…</p></details>`.
   Most pages need none.
   No list of quotes at the end of a page. A new update is merged into the existing
   text and boxes; it does not add another box each time.
8. **Stay in scope.** Apply a style fix to the material being added now. Don't rewrite old chapters or other sites
   without asking first, and show one sample page before publishing a style change.
9. **The course source is one line of plain text, not a box.** Which deck and slides a page comes from, and when
   it was taught (or that it wasn't), goes in a single short line right under the page intro, with no box, window
   or "📅 מהקורס" summary: `<p class="src">מצגת ResNet, שקפים 19–24 · נלמד ב-16.12 וב-23.12</p>`.
   This is the one place on a page where lecture dates appear. Anything longer than a line is either material
   (worked into the text, rule 7) or not needed.

Check every change by looking at the rendered page, not the source: bidi bugs are invisible in the HTML.
