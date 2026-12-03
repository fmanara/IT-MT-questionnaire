# MT supervision questionnaire — book-style edition

A small, build-free questionnaire for GitHub Pages, with a lecture-note layout: left chapter navigation, central reading column, right question contents, note boxes, and expandable answer panels. It includes a starting selection from the supervision question bank, the full bank, one branching mesh check, LaTeX-style previews with an explicit Render button, local draft saving, JSON export/import, and a printable record.

## Update an existing questionnaire

Replace only `index.html`, `styles.css`, and `app.js` in your repository to apply this design. Leave `questions.js` and `model.js` unchanged if you have edited your questions. The answer schema, question IDs, and browser storage key have not changed, so existing saved drafts and downloaded JSON records remain compatible.

This edition uses custom static HTML/CSS; it does not require installing Jupyter Book, Python, npm, or a theme. The lecture-note reference informed the layout; its text, images, and source code were not copied.

The right contents list follows the current chapter and branch. Open “Write or review your answer” to enter text; existing text reopens its answer panel when you return to that chapter. On small screens the chapter navigation becomes a horizontal list, and the right contents list is hidden.

## Publish on GitHub Pages

1. Create a **public** GitHub repository named `mt-questionnaire` (or use your existing one).
2. Extract the downloaded ZIP on your computer. Open the extracted `mt-questionnaire` folder.
3. In the repository, choose **Add file > Upload files**. Upload the **contents** of that folder, so `index.html` is directly at the repository root. Commit the files. `.nojekyll` is optional for these ordinary filenames.
4. Open **Settings > Pages**. Under **Build and deployment**, select **Deploy from a branch**. Choose **main**, **/(root)**, then **Save**.
5. Wait for GitHub's deployment to finish. Open the site link shown in Pages settings, normally `https://YOUR-USERNAME.github.io/mt-questionnaire/`.
6. Test the live site: answer one question, navigate to the mesh section, change each choice, save a JSON record, reload the page, and load the saved file. Test Print record as well.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

No npm, build command, server, or database is needed. The student does not need a GitHub account.

## How to use it

- Default mode shows 13 starting questions plus the mesh gate. Selecting a gate answer adds its matching follow-up. The full bank contains the original 48 questions plus the gate and its three possible follow-ups.
- Work through the sections in any order. Question counts refer to the current selection and route, not a score.
- Initial answers and revisions each have a full-width text area, a Render button beneath it, and a full-width rendered answer underneath. The preview is initially hidden. Editing hides the previous preview; click Render to refresh it. Saving and printing always use the current answer text, whether or not you clicked Render.
- Use `$...$` for inline mathematics and `$$...$$` for display mathematics. Example: `$d=F(m)+\varepsilon$`.
- MathJax is loaded from a pinned CDN URL. Internet access is needed for maths rendering, including its supporting assets. It is not a full LaTeX document compiler. The question and answer interface still works if the renderer fails.
- For a figure, give its filename or a link in Evidence. This version does not upload images.
- **Save answers** downloads a JSON file with session details, answers, question text snapshots, and route information.
- **Load answers** replaces the browser draft after confirmation. It accepts known question IDs; it never executes imported text as HTML.
- **Print record** prepares the selected questions and answers for the browser print dialog. Choose Save as PDF to retain a readable record. Previously answered questions outside the current route are listed separately.
- Changing a branch or switching between starting/full mode does not delete answers.
- Save a dated JSON file for each supervision meeting. A new browser record is not a new account.

## Where answers are saved

Drafts are saved to this browser profile's local storage. This is a convenience, not a backup or an access-controlled account. Clearing site data, private browsing, or changing devices can remove or hide that draft. Anyone with access to the same browser profile can access it.

No answers are sent to GitHub or the supervisor by this worksheet. The participant downloads the file and shares it separately. The page requests the external mathematics library from jsDelivr; ordinary hosting/CDN access logs are separate from the answer storage.

**Do not upload answer files to this public repository.** Keep collected responses in private research storage. There is no central database, participant login, individual access control, or automatic submission in this version.

## Edit questions

Edit `questions.js` in GitHub and commit your changes. The deployment updates afterwards.

Each question has:

```javascript
{
  "id": "example-followup",
  "section": "7",
  "title": "Explain your test",
  "prompt": "What did you compare?",
  "starter": true,
  "type": "text",
  "when": { "id": "mesh-check", "equals": "yes" }
}
```

Remove `when` for an unconditional question. The starting selection includes questions with `starter: true`. Choice questions have `type: "choice"` and an `options` array containing `value` and `label` entries. Conditions match a choice question's value exactly. Keep the parent and child in the same section for the current layout. Branching controls visibility; participants may navigate sections freely.

Keep question IDs stable once answers have been collected. Increase the questionnaire `version` if wording or routing changes materially. Add new sections in the `sections` array before assigning questions to them. Preserve the JavaScript wrapper `window.QUESTIONNAIRE = ...;` and valid JSON-style quoting.

## Files

- `index.html`: interface and pinned MathJax loader
- `questions.js`: editable question bank and branch definitions
- `model.js`: answer validation, route logic, and export format
- `app.js`: interface, preview, saving, loading, and printing
- `styles.css`: responsive layout and print styles
- `.nojekyll`: optional instruction to bypass Jekyll processing

## Scope

This version intentionally has no backend, administrative credentials, automatic grading, accounts, or online response collection. A database and authentication can be added later without changing the existing question IDs.

## Verification of this draft

Automated checks covered all branch choices, answer preservation across route changes, starting/full selections, JSON save/load round trips, validation of incompatible records, unique question IDs, local asset references, and JavaScript syntax. A live browser preview was unavailable in the creation environment. Test the live math preview, layout, downloads, reload, and printing before sharing with participants.

## Manual rendering update

Replace `app.js`, `styles.css`, and `index.html` to apply the full-width editor and explicit Render controls. Keep your edited `questions.js`. Existing answer files and browser drafts remain compatible. Printing still renders the current saved text automatically.

## Strict manual-preview fix

Replace `app.js`, `styles.css`, and `index.html`. The HTML includes a cache-version suffix so browsers request the updated script and stylesheet. Preview output remains hidden until MathJax finishes, so the LaTeX source is not flashed as a preview. Focusing or editing the writing area hides the output without reprocessing it. Only Render refreshes and shows an answer preview; Hide preview also lets the writer conceal it explicitly. In-flight results stay hidden if typing resumes. Question text and printed records can still be typeset independently.
