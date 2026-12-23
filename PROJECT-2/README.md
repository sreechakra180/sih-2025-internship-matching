# Smart Internship Allocation

<!-- demo-kit:generated -->

A prototype that matches students to internships and lets officials watch the matching for bias.

## Why it exists

Large internship schemes match thousands of students by simple filters. Good candidates are missed, and nobody can see whether the process is fair.

## Features

- Three roles: student, company and administrator
- Match list with a score for each internship
- Skill analysis and application tracker
- Fairness and bias screens for administrators
- Database schema prepared for Supabase

## Tech stack

React, TypeScript, Vite, Tailwind CSS, Recharts

## Project structure

| Path | Purpose |
|---|---|
| `src/App.tsx` | Role pages and guards |
| `src/context/AuthContext.tsx` | Browser-based demo session |
| `src/components/student/` | Profile, matches, skills, applications |
| `src/components/company/` | Projects, matching, diversity |
| `src/components/admin/` | Fairness, bias, tuning |
| `supabase/migrations/` | SQL tables |

## Setup and run

```
npm install
npm run dev
```

**Demo video:** https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/
