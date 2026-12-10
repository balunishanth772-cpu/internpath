# InternPath – Academic Internship & Training Portal

Full-stack web application for academic internship documentation, student daily progress journals, attendance streak tracking, Internshala role selection, public internship registry viewing, and private coordinator oversight.

## Features

- **Student Authentication & Google Sign-In**: Register and sign in via University Register Number, Institutional Email, or Google Account (`scrypt` salted password hashing + HMAC-SHA256 tokens + optional live Google Identity Services OAuth verification).
- **Academic Internship Filing (One Internship Per Student)**: Searchable catalog of 74+ Internshala internship titles grouped by domain, organization/company details, work mode, compensation/stipend, duration, and validated `internshala.com` listing URLs.
- **Daily Progress Journal & Streak Maintenance**: Daily work logs (hours, tasks completed, technical learnings, blockers, completion %) that automatically compute current/longest streaks and render a 42-day activity heatmap.
- **Public Registry & Internshala Catalog**: Publicly accessible tabs to browse all Internshala internship titles and view the privacy-safe student internship directory.
- **Private Coordinator Portal (`Nishanth BL • 25UINT033`)**: Server-enforced coordinator-only dashboard with KPI analytics, SVG status charts, student/report inspection, status review (`Pending`, `Selected`, `Completed`, `Revision Requested`, `Rejected`), category & Google OAuth settings, live audit logs, **Excel (`.xlsx`)** and **PDF (`.pdf`)** exports, and in-app **Source Code Preview / ZIP Export**.
- **Academic UI & Theme Support**: Institutional typography, flowing aurora backdrop, cursor-spotlight hover cards, workflow pipeline, and persisted Dark / Light mode.

## Quick Start

Requires **Node.js 18+** (zero external npm dependencies).

```bash
cd internpath-single
npm start
```

Open **http://localhost:3000** in your browser. On first visit to the **Coordinator** tab, initialize the private password for **Nishanth BL (`25UINT033`)**.

## Automated Tests

```bash
cd internpath-single
npm test
```

## Optional Environment Variables

- `PORT` (default `3000`)
- `HOST` (default `0.0.0.0`)
- `INTERNPATH_SECRET` (optional custom HMAC signing key; auto-generated in `store.json` if omitted)
- `GOOGLE_CLIENT_ID` (optional Google OAuth 2.0 Web Client ID for live Google Sign-In popup)
- `ADMIN_GOOGLE_EMAIL` (optional authorized coordinator Google email)
