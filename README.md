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

**One place for the page design.** Title, intro, lead, text and heading sizes, column width, and box colors and spacing are variables in
section 1b of `site-theme.css` (`--pg-…`, `--bx-…`). Section 11 applies them to all ten summary sites, comsum included. To change how
pages look, change the value in 1b; never set these in a site's own CSS or in a page. Exception: dbsum keeps its own wide split screen.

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
9. **The course source is one short note line, not a box.** Which deck and slides a page comes from, and when
   it was taught (or that it wasn't), goes in a single short note in the page
   header, on the same row as the chapter label ("פרק 9 · חלק 1 מתוך 3") and never between the intro and the text:
   `<div class="chaprow"><div class="chapnum">…</div><p class="src">מצגת ResNet, שקפים 19–24 · נלמד ב-16.12 וב-23.12</p></div>`.
   The theme shows it as a small note with a 📅; don't type an emoji in the text.
   This is the one place on a page where lecture dates appear. Anything longer than a line is either material
   (worked into the text, rule 7) or not needed.
10. **Every study page is built like comsum: one concept at a time.** The model is `comsum/07-trans-udp.html`. In this order:
   1. title with the source note above it (rule 9), then a one-sentence intro;
   2. a 2–3 sentence lead with the main terms in bold. A diagram of the whole picture may come after it, never before it, and only
      if the lead already explains everything in it. A diagram that needs a term taught later goes next to that term.
      Every part of a diagram has a short Hebrew label;
   3. a heading per concept, named after the concept or the question it answers ("Pooling", "למה צריך אי-ליניאריות?"),
      not a vague one ("שכבות נוספות", "נקודות חשובות");
   4. under it, the definition where the concept is taught: the term in bold, then one plain sentence. Then a short list,
      formula, table or example. **No box of definitions at the top of the page**;
   5. exercises with a hidden full solution, when the page has them. The solution opens with the purple button and holds
      one card per step (`<div class="st"><div class="st-l">label</div>…</div>`) and, last, the final answer (`<div class="fin">…</div>`);
   6. a "סיכום החלק" box, one line per concept, as the last thing before the pager.

   A box answers one question, and its title says which. Kinds and colors as in comsum: explanation (blue), formula (yellow),
   example (green), common mistake (red), exercise (purple), summary (gray). The shared styles are in
   `site-theme.css` sections 1b, 10h and 11 (`.kbox`, `.klead`, `.kflow`); use them on every new or reworked page, not a site's own `.box`.
   Pick the color by meaning, not by habit: a trap, mistake or "don't confuse" is always red, and a table of common mistakes sits
   inside a red box; a rule, formal definition or formula to memorize is yellow; a worked case is green; blue is only for explanation.
   **Headings above boxes** (as in comsum): exercises that close a page get a heading, "תרגיל" for one and "תרגילים" for more. Trap and summary
   boxes never get a heading above them: their title bar already says it. A summary box is called "סיכום החלק", or "סיכום הפרק" on a chapter's last page.
   **When to draw:** if the lecturer drew it, the page draws it too; text alone is not a replacement. Also draw anything with parts that move, nest,
   connect or change over time (tapes, stacks, memory, reductions, compilers, sets): before and after one step, or the blocks with arrows.
   The drawing comes right after its explanation, uses the numbers of the page's own example, and has a one or two sentence caption that says what to look at.
   Don't flood: at most one drawing per idea, none where a table or an interactive tool on the page already shows it. A new drawing goes in
   `<figure class="dg">`; its look (colors, fonts, dark mode) is in `site-theme.css`. A table wider than the column must be made to fit, never cut on a computer.
   **Diagrams (SVG):** the page is RTL, so give every `<text>` a direction and a text-anchor, or it grows to the wrong side. No text outside the drawing,
   over a box edge or under a line (class `halo`). Scripts that wrap words (glossary) must skip everything inside `<svg>`, or the words disappear.
   **Hover explanations** (`<span class="gt" data-tip="..." tabindex="0">`): once per page, at the first place in the text, never in a heading, a formula
   or the sentence that defines the term. The bubble script is `gtips.js` here (dbsum, dlsum and nlpsum carry the same code in `guide.js`; comsum and ossum have their own). Check the meaning in context (common words match by accident). A rewrite of a page must keep them.
   Live example: `dlsum/cnn-pool.html`. Don't stack boxes where a sentence or a list
   is enough. Types of the same thing go in one list, or in a table when they are compared, never in side-by-side cards;
   a property (parameters, backprop) is not listed as if it were another type. Bold is for terms and labels, not whole paragraphs.

   **No menu inside a page.** Moving between a chapter, its parts and its exercises is done from the side menu, the previous/next buttons and the
   "to the chapter's exercise" link at the end. No tabs or switchers under the title.

   Each unit also ends with a summary page (`sum-*.html`), and each site has one general summary page (formulas and glossary).
   Exercise pages, past exams, code appendices and home pages are exempt.
11. **Page length: aim for 1,000–1,500 words.** Above 2,000 words, not counting code, split the page. Split where one concept
   ends and the next begins, never at a word count, and keep a proof or worked example on one page. The parts are nested under
   their chapter in the side menu (8.1, 8.2, …), the "חלק X מתוך Y" label is updated on all of them, and each part gets its own
   intro and summary. Group chapters by topic, not by lecture date. Exercise and exam pages are exempt.

12. **Every sentence makes sense to someone who opened this page first.** Before publishing, read only the titles, the first
   sentence under each heading, and the summary, and fix whatever needs something the reader hasn't seen:
   - explain a term the first time it appears on the page (window, map, channel, stride), even if an earlier page did;
   - a title says of what: "מה גודל המפה שיוצאת מהשכבה?", not "גודל הפלט"; "למה המפה קטנה יותר מהתמונה?", not "למה מתכווץ?";
   - every letter in a formula is explained next to it, in the summary too;
   - summary lines are full sentences, not note fragments ("גודל הפלט: ⌊…⌋+1, מעוגל למטה").

Rules 10–12 apply to new pages and to pages being reworked; for existing pages, rule 8 comes first.

Check every change by looking at the rendered page, not the source: bidi bugs are invisible in the HTML.
