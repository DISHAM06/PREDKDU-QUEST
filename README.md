# Pre-KDU Quest — Disha's Engineering Edge

20-day preparation tracker, 3–22 December 2026. Frontend only; progress is saved in your browser.

## Run on Windows

Needs Node.js (LTS). Check with `node -v`; if it is missing, run `winget install OpenJS.NodeJS.LTS`
(or install from https://nodejs.org), then open a new Command Prompt.

In Command Prompt, with prekdu-quest.zip in Downloads:

    cd %USERPROFILE%\Downloads
    tar -xf prekdu-quest.zip
    cd prekdu-quest
    npm install
    npm run dev

Open http://localhost:5317. Stop with Ctrl+C.

Updating from an earlier copy: stop the app, extract the new zip over the old folder and run again. Progress stays in the browser.

Every later day:

    cd %USERPROFILE%\Downloads\prekdu-quest
    npm run dev

Other commands: `npm test` (logic tests), `npm run build`, `npm run preview`.

## Your data

- Saved in LocalStorage for http://localhost:5317 in the browser you use. Use the same browser each day.
- Clearing site data or using a private window loses it. Export a JSON backup (Backup & Reset) regularly.
- The CSV download on the Tracker Sheet is for reading in Excel. Only the JSON backup can be imported.

## Structure

    src/data/plan.js           schedule, phases, deliverables, XP values   <- edit to change the plan
    src/data/subpoints.js      tickable sub-points under each task
    src/data/diaryTemplate.js  the 8-section diary
    src/lib/                   progress/XP/streak calculations, saving, backup, dates, CSV
    src/state/store.jsx        shared state, written to LocalStorage
    src/components/            Nav, ProgressBar, TaskCard, AchievementCard, DayPicker, DiaryForm
    src/pages/                 one file per screen
    tests/logic.test.js

## Data model

    tasks:        { "d01-course": { done, completedOn, note } }
    diary:        { "1": { mainFocus, topics, ..., status, updatedAt } }
    debug:        [ { id, date, tech, error, rootCause, identified, fixed, learned } ]
    revision:     [ { id, concept, added, revised, understands, needsRevision } ]
    deliverables: { "p1-0": true }
    dates:        { "2": "2026-12-05" }        only days you have moved
    links:        { course, chatgpt }
    sub-points are saved in tasks as "d01-course.0"

XP, progress, achievements and streak are calculated from `tasks`, never stored separately.

## Rules used where the plan did not specify

- Sub-points are the plan's lines split up. They move the progress bars; XP is given when all points of a track are ticked.
- Dates can be changed on the Tracker Sheet. Phase dates follow their days. Reset keeps your dates and links.
- Each day has one task per track, using the plan's wording, plus Evening Revision and Learning Diary.
- 20–22 Dec: the Focus is the project task (with its Expected Outcome). No course or Engineering Edge task.
- A phase, and its achievement, completes when every task in it is ticked, including revision and diary.
- "Pre-KDU Ready" means all of 20–22 Dec is ticked.
- Streak: consecutive calendar days on which you ticked at least one task. Catching up counts for the day you do it.
- Saving a diary entry does not tick the diary task; you tick it yourself.
- Deliverable ticks on the Phase Map are for review only: no XP.
