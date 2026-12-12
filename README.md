# Salesforce Campus Club Website

Official website for the **Salesforce Campus Club** (Amrita Vishwa Vidyapeetham, Coimbatore Campus) — a student community exploring **Salesforce**, **Agentforce**, **AI**, and emerging technologies through workshops, build sessions, and hackathons.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (App Router, `16.3.5`)
- **UI Library:** [React](https://react.dev) (`19.2.8`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Linting:** ESLint (`eslint-config-next`)

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Home page (Landing, About, What We Do, Community, Events, Join, Footer) |
| `/about` | Club overview and core activities |
| `/events` | Workshops, build sessions, and club events |
| `/join` | Why join Salesforce Campus Club and community highlights |
| `/projects` | Club projects showcase *(currently under construction)* |
| `/team` | Club team page *(currently under construction)* |

## Project Structure

```text
├── .github/
│   ├── CODEOWNERS
│   ├── ISSUE_TEMPLATE/
│   │   └── bug_report.md
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── ci.yml
├── app/
│   ├── about/
│   ├── events/
│   ├── join/
│   ├── projects/
│   ├── team/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Landing/
│   ├── about/
│   ├── activities/
│   ├── community/
│   ├── footer/
│   ├── header/
│   ├── join/
│   └── navbar/
└── public/
    └── images/
```

## Getting Started

### Prerequisites

- Node.js 20+ (Node 22 LTS recommended)
- npm

### Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Chittesh249/AgentBlazer-Website.git
   cd AgentBlazer-Website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run TypeScript type checking |

## CI & Contributing

- Pull requests and pushes to `main` automatically run the [CI workflow](.github/workflows/ci.yml) (`npm ci`, `npm run lint`, `npm run build`, and `npx tsc --noEmit`).
- Please use the [Pull Request template](.github/PULL_REQUEST_TEMPLATE.md) when opening PRs and the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md) when reporting issues.
