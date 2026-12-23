# Demo script: Smart Internship Allocation

Video: [watch the video](https://sreechakra180.github.io/project-videos/sih-2025-internship-matching/) (3:04, 1080p)

| Time | On screen | Narration |
|---|---|---|
| 0:00 | The problem, on the live app | Big internship programmes match thousands of students with simple filters. Good students are missed, and nobody can see if it is fair. |
| 0:08 | The problem, on the live app | This prototype shows how a fairer system could look. First, the student view. |
| 0:14 | The problem, on the live app | All people, scores and companies here are sample data. |
| 0:18 | The company and the administrator | A company sees its projects, the candidates, and how diverse the list is. |
| 0:23 | The company and the administrator | The administrator can check for bias and see the settings of the matching. |
| 0:28 | What it can do | These are the main features. Three roles: student, company and administrator. Match list with a score for each internship. Skill analysis and application tracker. |
| 0:40 | What it can do | Also: fairness and bias screens for administrators. Database schema prepared for Supabase. |
| 0:47 | Architecture | You sign in with a role: student, company or administrator. |
| 0:52 | Architecture | Today, every screen reads from sample data inside the code. |
| 0:56 | Architecture | A database design for Supabase is ready, but it is not connected. |
| 1:01 | One run, step by step | Here is one run, step by step. Choose a role or sign up. The session is saved in the browser. |
| 1:08 | One run, step by step | Then: the guard opens the matching dashboard. Screens read generated sample data. |
| 1:14 | How the code is organised | The code has 6 main parts: routes, sign-in, student screens, company screens, admin screens and schema. |
| 1:23 | How the code is organised | The best place to start reading is the first one. Its job: role pages and guards. |
| 1:29 | One page for each role | The router is short and clear. Each role has one page, and one guard around it. |
| 1:35 | The demo sign-in | The chosen role is kept in the browser. There is no password, so this is only for a demo. |
| 1:42 | The planned database | The tables are planned well. An internship belongs to a company, and an application joins a student to it. |
| 1:49 | Privacy rules | Some tables already have rules, so that users can read only their own data. The other tables still need them. |
| 1:56 | Numbers without a model | This is the settings screen for the algorithm. It says ninety four percent accuracy, but that is a fixed value. Nothing was measured. |
| 2:05 | Design choices | Why is it built this way? Fairness screens sit beside the matching screens, not in a separate tool. |
| 2:11 | Design choices | Another choice: the front end can be judged before the backend exists. |
| 2:17 | Size and tools | It is built with React, TypeScript, Vite, Tailwind CSS and Recharts. |
| 2:23 | Size and tools | In total, it has about 5,655 lines of code in 43 files. There are no automated tests yet. |
| 2:32 | What a reviewer should know | The most important point: there is no matching model. The scores you saw are typed into the code. |
| 2:38 | What a reviewer should know | The same is true for the fairness charts. They show what to measure, not a real result. |
| 2:44 | What a reviewer should know | There are also no automated tests. |
| 2:47 | Run it yourself | To run it yourself, there are two commands. You find them in the README. |
| 2:52 | Run it yourself | Its status today: completed prototype, live tested with sample data. |
| 2:57 | Closing card | Next: connect the database, then start with a simple, explainable match score. |

<!-- detailed-video:end -->
