# SIH Portal - Smart Matchmaking Internship Platform

A role-based, full-stack Vite React and TypeScript internship matching platform developed for the Smart India Hackathon.

# Overview
University internship drives often suffer from manual resume screening, inefficient communication between companies and applicants, and fragmented tracking. `SIH Portal` introduces a role-based, matching platform. Built with React and TypeScript, it implements workspaces for Students (tracking applications and matching scores), Companies (publishing templates and review queues), and Admins (auditing drives), providing a structured frontend portal for academic internship coordination.

# Core Engineering Highlights
* **Role-Based Workspace Isolation**: Configures distinct UI workflows and component subtrees for Students, Companies, and Administrators.
* **Dynamic Matching Layouts**: Tracks student eligibility percentages against published company requirements.
* **Polished Verification Queue**: Built-in admin panels to approve pending drives and review participant credentials.
* **Strict Type Safety**: Outlines interfaces for applications, user profiles, and internship templates in TypeScript.

# What Makes This Project Different
The platform is designed to handle high-frequency dashboard interactions. Rather than relying on simple state variables, it implements structured UI component subtrees (e.g. StudentDashboard, CompanyDashboard, AdminDashboard) linked to state filters, ensuring fast navigation and data updates.

# System Architecture
```mermaid
graph TD
    UserClient[React Frontend] --> |Auth Routing| Router[React Router]
    Router --> |Student Role| Student[StudentDashboard]
    Router --> |Company Role| Company[CompanyDashboard]
    Router --> |Admin Role| Admin[AdminDashboard]
```
* **Interface Layer**: Component-driven views built with Tailwind CSS.
* **State Manager**: Manages drive listings, user states, and matching qualifications.

# Tech Stack & Engineering Rationale
* **React + Vite** -> Fast compilation, modular components, and responsive state rendering.
* **TypeScript** -> Guarantees type stability across drive structures and user states.
* **TailwindCSS** -> Sleek UI Styling with component isolation.
* **Lucide Icons** -> Modern, lightweight vector iconography.

# Future Expansion
* **Supabase Database Sync**: Connect the frontend to a PostgreSQL database with real-time listeners.
* **AI Matchmaker**: Integrate semantic similarity models to match student resumes with job descriptions.

# Developer Notes
This portal was built to prototype structured workspace interfaces. Iterative design focused on layouts and user roles, showing how modular UI codebases can simplify role-based platforms.
