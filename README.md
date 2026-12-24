# Smart Internship Allocation

A prototype that matches students to internships and lets officials watch the matching for bias.

<!-- demo:start -->
[![Watch the demo of Smart Internship Allocation](https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/thumb.jpg)](https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/)

**[Watch the video](https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/)** (3:08, AI voice) · [Google Drive](https://drive.google.com/file/d/1oCg8nUSBuwZWFE1SM3mIgOoKTLr6EKo6/view) · **[MP4 file](https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/video.mp4)** · [Architecture](./ARCHITECTURE.md) · [Narration script](./DEMO_SCRIPT.md)

**Status:** Completed prototype - live tested with sample data
<!-- demo:end -->

## The problem

Large internship schemes match thousands of students by simple filters. Good candidates are missed, and nobody can see whether the process is fair.

## What it does

- Three roles: student, company and administrator
- Match list with a score for each internship
- Skill analysis and application tracker
- Fairness and bias screens for administrators
- Database schema prepared for Supabase

## How it works

```mermaid
flowchart LR
    n00["Role sign-in<br/>Kept in the browser"]
    n10["Student<br/>Profile and matches"]
    n11["Company<br/>Projects, candidates"]
    n12["Administrator<br/>Fairness, tuning"]
    n20["Mock data<br/>Generated in the app"]
    n30["Supabase schema<br/>Written, not connected"]
    n00 --> n10
    n00 --> n11
    n00 --> n12
    n10 --> n20
    n11 --> n20
    n12 --> n20
    n20 --> n30
```

| Part | Where | What it does |
|---|---|---|
| Routes | `PROJECT-2/src/App.tsx` | Role pages and guards |
| Sign-in | `PROJECT-2/src/context/AuthContext.tsx` | Browser-based demo session |
| Student screens | `PROJECT-2/src/components/student/` | Profile, matches, skills, applications |
| Company screens | `PROJECT-2/src/components/company/` | Projects, matching, diversity |
| Admin screens | `PROJECT-2/src/components/admin/` | Fairness, bias, tuning |
| Schema | `PROJECT-2/supabase/migrations/` | SQL tables |

## Design decisions

- Fairness screens sit beside the matching screens, not in a separate tool
- The front end can be judged before the backend exists

## Run it

```
cd PROJECT-2
npm install
npm run dev
```

## Built with

React, TypeScript, Vite, Tailwind CSS, Recharts

## Known limits

- All scores, companies and statistics are sample data
- No matching model or database is connected
- Sign-in is a demo with no password
