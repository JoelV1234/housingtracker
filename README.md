# 🏠 Housing Tracker

A Canadian civic platform empowering local residents to track and shape municipal housing policy. Stay informed on who's running for office, what they stand for, who's funding them, and how your community is responding.

## Features

### 👤 Candidate Profiles
Browse candidates running in your local municipality. View their housing platforms, promised policies, current polling data, conflicts of interest, and full donor breakdowns. Click any candidate to see their complete profile on a dedicated page.

### 📰 Municipal News
Stay up to date with the latest housing-related news from your municipality — sourced from major Canadian outlets.

### 💰 Money in Politics
Track donors and lobbying interests influencing housing policy. See who is funding which candidates, from what sector, and how much they've contributed — all in a sortable, transparent table.

### 📊 Track Records
Evaluate incumbent performance with a scorecard-style layout. See their pro-housing voting rate, vote-by-vote history, and a simple rating based on their housing-related decisions.

### 💬 Community Discourse
Follow and participate in discussions about local housing developments. See what your neighbours are saying about policy changes, candidates, and community issues.

### 📢 Activism & Events
Stay updated on protests, town halls, campaigns, rallies, and workshops related to housing policy in your area.

### 🏙️ Municipality Selector
Switch between Canadian municipalities (Vancouver, Toronto, Calgary, Montréal, Ottawa) to see localized data across all sections.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework with App Router |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe development |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [React Context](https://react.dev/) | Municipality state management |

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd housingtracker

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
housingtracker/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (Header, Footer, providers)
│   ├── page.tsx                  # Home / dashboard
│   ├── globals.css               # Design tokens and theme
│   ├── candidates/
│   │   ├── page.tsx              # Candidate listing grid
│   │   └── [id]/
│   │       └── page.tsx          # Individual candidate profile
│   ├── news/
│   │   └── page.tsx              # Municipal news feed
│   ├── money/
│   │   └── page.tsx              # Donor & lobbying tracker
│   ├── track-record/
│   │   └── page.tsx              # Incumbent voting scorecards
│   ├── discussions/
│   │   └── page.tsx              # Community discourse threads
│   └── events/
│       └── page.tsx              # Activism & events calendar
├── components/                   # Shared React components
│   ├── Header.tsx                # Navigation bar with municipality selector
│   ├── Footer.tsx                # Site footer
│   ├── MunicipalityProvider.tsx  # React context for municipality state
│   └── CandidateCard.tsx         # Candidate summary card
├── lib/                          # Data layer
│   ├── types.ts                  # TypeScript interfaces
│   └── data.ts                   # Mock data and helper functions
└── public/                       # Static assets
```

## Design

- **Theme**: Institutional and professional — clean borders, subtle shadows, generous whitespace
- **Colours**: Canada red (`#D52B1E`), white background, light grey cards (`#dedede`), charcoal text (`#2D2D2D`)
- **Typography**: Geist Sans — modern, clean system font

---

## License

This project is open source and available for civic use.
