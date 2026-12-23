# Architecture: Smart Internship Allocation

## Overview

Large internship schemes match thousands of students by simple filters. Good candidates are missed, and nobody can see whether the process is fair. A prototype that matches students to internships and lets officials watch the matching for bias.

## Diagram

```mermaid
flowchart LR
  n0["Role sign-in<br/><small>Kept in the browser</small>"]
  n1["Student<br/><small>Profile and matches</small>"]
  n2["Company<br/><small>Projects, candidates</small>"]
  n3["Administrator<br/><small>Fairness, tuning</small>"]
  n4["Mock data<br/><small>Generated in the app</small>"]
  n5["Supabase schema<br/><small>Written, not connected</small>"]
  n0 --> n1
  n0 --> n2
  n0 --> n3
  n1 --> n4
  n2 --> n4
  n3 --> n4
  n4 --> n5
```

## Components

| Component | Location | Responsibility |
|---|---|---|
| Routes | `src/App.tsx` | Role pages and guards |
| Sign-in | `src/context/AuthContext.tsx` | Browser-based demo session |
| Student screens | `src/components/student/` | Profile, matches, skills, applications |
| Company screens | `src/components/company/` | Projects, matching, diversity |
| Admin screens | `src/components/admin/` | Fairness, bias, tuning |
| Schema | `supabase/migrations/` | SQL tables |

## Data flow

1. Choose a role or sign up
2. The session is saved in the browser
3. The guard opens the matching dashboard
4. Screens read generated sample data

## Key design decisions

- Fairness screens sit beside the matching screens, not in a separate tool
- The front end can be judged before the backend exists

## Limitations and current status

**Status:** Completed prototype - live tested with sample data

- All scores, companies and statistics are sample data
- No matching model or database is connected
- Sign-in is a demo with no password
- The accuracy and fairness figures on the algorithm settings page (such as 94.2%) are fixed values, not measurements
