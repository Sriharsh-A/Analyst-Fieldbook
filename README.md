<div align="center">
  <img src="./public/favicon.svg" alt="Analyst Fieldbook" width="64" height="64" />
  <h1>Analyst Fieldbook</h1>
  <p><strong>Learn by doing. Build by learning. Prepare for a career in data analytics.</strong></p>
  <p>A project-first workspace for aspiring data analysts.</p>
  <p>
    <img alt="Next.js" src="https://img.shields.io/badge/Next.js-171717?style=flat-square&logo=nextdotjs&logoColor=white" />
    <img alt="React" src="https://img.shields.io/badge/React-262626?style=flat-square&logo=react&logoColor=61DAFB" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-262626?style=flat-square&logo=typescript&logoColor=3178C6" />
    <img alt="Project-based learning" src="https://img.shields.io/badge/Project--based-learning-B88A63?style=flat-square" />
  </p>
  <p>
    <a href="#why-i-built-this">About</a> ·
    <a href="#what-it-offers">Features</a> ·
    <a href="#getting-started">Getting started</a> ·
    <a href="#the-learning-journey">Learning journey</a>
  </p>
</div>

---

## Why I built this

I built **Analyst Fieldbook** to guide my own journey toward becoming a Data Analyst. Learning Excel, SQL, Python and other tools separately felt disconnected. I wanted to understand how they work together on a real analytical problem, rather than simply finish tutorials.

So I created a workspace that brings structured learning, hands-on practice, portfolio development and career preparation together. The goal is to build practical evidence of my skills, stay consistent and work toward an internship and eventually a data analyst role.

## What it offers

| Feature | What you can do |
| :--- | :--- |
| **Guided curriculum** | Work through 27 guided work sessions with a business purpose, software setup, step-by-step instructions, checkable steps, hints, deliverables and understanding checks. |
| **Adaptive daily planner** | Get task recommendations based on your progress, review needs, available study time and internship target. |
| **Skill tracker** | Track self-assessed proficiency separately from demonstrated module progress. |
| **Portfolio project** | Complete an end-to-end Retail Operations Analysis project with a practice dataset and milestone checklist. |
| **Career preparation** | Organize resume tasks, certifications, interview practice and review notes. |
| **Progress and backups** | Save progress locally in your browser, and export or restore it using JSON. |

The interface uses a dark-only espresso palette with subtle warm highlights and responsive layouts, designed for focused study.

## The learning journey

**Excel → SQL → Power BI → Python → Pandas → Statistics**

Rather than treating each tool as a separate course, the curriculum connects them through practical analytical tasks.

1. **Assess** — Set your goals and record your current skill levels.
2. **Learn and practice** — Open the recommended session and follow the numbered steps in your own analytical tools. Check off each action as you complete it.
3. **Demonstrate** — Capture evidence and answer check questions before marking modules complete.
4. **Review and adapt** — Record difficulties and rebalance your daily plan.
5. **Build and prepare** — Assemble portfolio deliverables, update your resume and practice interviews.

### Featured project: Retail Operations Analysis

The included practice dataset contains **720 synthetic orders**, with deliberately introduced duplicates, inconsistent region names and missing ratings.

The project connects data cleaning, querying, analysis and visualization into one portfolio workflow.

> The dataset is synthetic, not actual retailer or customer data. Analyst Fieldbook guides and tracks your practical work; it does not automatically grade external files, execute SQL or replace a full theory course.

## Getting started

**Prerequisites:** Node.js 22.13 or newer and npm.

```bash
git clone https://github.com/Sriharsh-A/Analyst-Fieldbook.git
cd Analyst-Fieldbook
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

- Go to **Settings** to enter your study time and target dates.
- On **Overview**, click **Start the project** to open your first guided session.
- Download the CSV, follow the instructions in Excel, and record your evidence before moving on.
- Use **Daily plan** to schedule subsequent sessions.

### Production build

```bash
npm run typecheck
npm run build
npm start
```

## Tech stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js, React |
| Language | TypeScript |
| Styling | CSS, Lucide icons |
| Storage | Browser localStorage |

### Project structure

```text
app/
  page.tsx        Dashboard, planner, trackers and workflow
  curriculum.ts   Learning modules, exercises and interview bank
  guidance.ts     Beginner-friendly instructions, hints and outcomes
  globals.css     Dark espresso design system
  layout.tsx      App metadata and layout
public/
  retail-operations.csv
  favicon.svg
```

## Storage and privacy

This public repository is a standalone version of my learning workspace. The personal hosted version and its authenticated cloud database are separate and not included.

No account, service credentials or cloud database is required to run this edition. Progress is stored in your current browser, and the JSON backup controls in Settings let you transfer it between browsers or devices.

No personal learning records, private configuration, tokens or production data are included. Browser storage is not encrypted by the app, so avoid entering sensitive or confidential information.

---

<div align="center">
  <strong>Built to make the journey from learning data analytics to becoming a data analyst more practical and intentional.</strong>
</div>
