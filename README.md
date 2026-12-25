# Analyst Fieldbook

I built Analyst Fieldbook as a personal learning and career management platform to guide my journey toward becoming a Data Analyst. Instead of studying tools in isolation, I wanted a structured way to learn by solving real analytical problems, build practical evidence of my skills, and stay consistent while working toward an internship and a data analyst role.

The app turns that goal into an actionable, project-first workspace, where learning, practice, portfolio development and career preparation happen together.

## Features

- **Guided curriculum:** 27 hands-on modules spanning Excel, SQL, Power BI, Python, Pandas and statistics, each with an exercise, deliverable, completion criteria and check question.
- **Adaptive daily planning:** recommended tasks reflect your current progress, modules needing review, available study time and internship target.
- **Skill tracker:** record self-assessed proficiency separately from demonstrated module progress.
- **Portfolio development:** build an end-to-end Retail Operations Analysis project using the included synthetic dataset and milestone checklist.
- **Career preparation:** manage resume tasks, certifications, interview questions and a review journal.
- **Progress persistence:** browser-local storage with JSON export and restore for portability.
- **Dark-only interface:** espresso tones, subtle warm highlights and responsive layouts.

## Getting started

### Prerequisites

- Node.js 22.13 or newer
- npm

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). In **Settings**, enter your study time and target dates. Download the CSV from **Portfolio project**, then use **Daily plan** to build your first study session.

For a production build:

```bash
npm run typecheck
npm run build
npm start
```

## Learning workflow

1. Set goals and assess your current skills.
2. Work through the curriculum by completing the exercises in your own tools.
3. Capture evidence and answer the check question before marking a module complete.
4. Record difficulties in the review journal and rebalance the daily plan.
5. Assemble the project deliverables, update your resume and practice interviews.

The included data is **synthetic practice data**, not actual retailer or customer records. It contains 720 generated orders with deliberate duplicates, inconsistent region names and missing ratings for cleaning exercises. The app guides and tracks practical work; it does not automatically grade external files, execute SQL or provide a full theory course.

## Technology

Next.js · React · TypeScript · CSS · Lucide icons · browser localStorage

```text
app/
  page.tsx        Dashboard, planner, trackers and workflow
  curriculum.ts   Learning modules, exercises and interview bank
  globals.css     Dark espresso design system
  layout.tsx      App metadata and layout
public/
  retail-operations.csv
  favicon.svg
```

## Storage and privacy

This public repository contains a standalone version of the same learning workspace. The published personal Site and its authenticated cloud database are separate and are not included. This edition saves progress in your current browser; it requires no service credentials, account or cloud database. Use the JSON backup controls in Settings to move your progress between devices or browsers.

No personal learning records, private Site configuration, tokens or production data are included in this repository. Browser storage is not encrypted by the app, so do not enter sensitive or confidential information.

