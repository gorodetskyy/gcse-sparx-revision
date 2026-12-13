# GCSE Mastery — Sparx-Style Revision App

A modular, multi-subject GCSE revision web application styled after **Sparx Science** and deployed automatically to **GitHub Pages**.

Live site: **https://gorodetskyy.github.io/gcse-sparx-revision/**

## Key Features

- **Sparx-Style Mastery Engine**: Adaptive practice loop that shows hints and explanations on mistakes, lets you retry immediately, and re-queues missed concepts later in the session until mastered.
- **6 Interactive Question Types**:
  1. Single-choice Multiple Choice (`mcq`)
  2. Tick All That Apply (`multi-select`)
  3. Word-bank Fill the Blanks with distractors (`fill-blanks`)
  4. Click-to-pair Matching (`matching`)
  5. Drag/Click Categorisation buckets (`categorise`)
  6. Applied Exam Scenarios with live keyword cues & self-marked official mark-scheme checklists (`short-answer`)
- **Smart Modes**: Unified **Practice** (combining recall, interactive tasks, and applied multi-mark exam questions in one mastery flow) and 10-question spaced-repetition **Quick Recall Mix**.
- **Built-In Knowledge Cards**: Slide-over `"Need Help?"` Knowledge Organiser drawer for every subtopic.
- **Automatic Cross-Device Cloud Sync**: Enter a username before starting (no password needed) — progress saves automatically to Supabase + `localStorage`, so entering the same username on any phone, tablet, or computer restores your exact XP, streaks, and topic mastery.
- **Zero-Core-Edit Multi-Subject Architecture**: Add future GCSE subjects by creating a self-contained folder in `src/data/subjects/` and registering it in `src/data/subjects/index.ts`. See [`docs/ADD_SUBJECT_GUIDE.md`](docs/ADD_SUBJECT_GUIDE.md).

## Included Subjects

- **WJEC Level 1/2 ICT Unit 1 — ICT in Society (`5539U1`)**: Full coverage of all 14 specification sections (`1.1.1`–`1.3.7`) with Knowledge Cards and 150+ varied exam-aligned questions.

## Scripts

```bash
npm run dev        # Start local development server
npm run validate   # Validate subject data integrity & unique IDs
npm run lint       # Run oxlint checks
npm run build      # Type-check and build production bundle
```
