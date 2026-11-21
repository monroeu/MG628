# MG628 Week 11 Lab — SQL Data Extraction

Live URL after publishing: `https://monroeu.github.io/MG628/week11/`

This folder uses the shared `lab-engine/` already in the repository (added with Week 9). Nothing outside `week11/` changes.

What's inside:
- `frames/` — 249 slide images, one per click of the narrated Week 11 deck (circles and boxes included)
- `narration.mp4` — the ElevenLabs narration, 42 minutes, timed to every click
- `data.js`, `content.json` — 6 modules: concepts, flip cards, knowledge checks, checkpoints
- `lab.sql` — the 49 slides and 36 graded mastery-quiz questions for Supabase (lab id `sql-extraction`)
- `sql-workspace.js` and `sql/` — the **Try it in SQL** stage: real PostgreSQL running in the student's browser with the dvdrental database, 22 prepared queries, keyword buttons, a table browser and Copy results for Excel. Nothing in this stage is sent to a server.

## 1. Supabase (one time)

In the Monroe participation project's **SQL Editor**, run `week11/lab.sql`. It loads the lab's 49 slides and 36 graded questions under the lab id `sql-extraction`. (`lab-engine/schema.sql` was already run for Week 9.)

## 2. Participation system (recommended)

Publish a Week 11 assignment for MG-628-159W in the Instructor Control Center with page path `week11/index.html`, so Week 11 shows as available on the home page and in the top navigation. To record active study time centrally, paste the assignment's ID into `participationAssignmentId` in `week11/lab-config.js`.

## 3. Publish with GitHub Desktop

1. Extract this package into `Documents\GitHub-Clean\MG628-Verified`, so `week11` sits beside `week10`.
2. In GitHub Desktop, check **Current branch** is **main**.
3. Commit with the summary `Add Week 11 SQL lab`, then **Push origin**.

## 4. Check it

Open `https://monroeu.github.io/MG628/week11/`, sign in with a test Student ID, watch one slide through to its last build, then open **Try it in SQL** and click **Paste it for me** on the first exercise. The badge should read **Ready · dvdrental** and the query should return 10 rows.
