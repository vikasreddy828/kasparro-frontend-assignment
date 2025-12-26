# Kasparro | AI-Native SEO Platform

A frontend engineering implementation of the Kasparro platform, designed to demonstrate systems thinking, structured data modeling, and rigorous component architecture for the AI-first search era.

## 🚀 Live Demo
[Insert your Vercel/Netlify link here]

## 🛠️ Tech Stack & Constraints
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS + `clsx` + `tailwind-merge`
- **State Management:** React Hooks + Context (Theme)
- **Animation:** Framer Motion (Purposeful micro-interactions)
- **Icons:** Lucide React

## 🏗️ Architecture & Folder Structure

I adopted a feature-based architecture to strictly separate "Marketing" concerns from "Product" concerns, ensuring the system is scalable and modular.

```text
src/
├── app/
│   ├── (public)/          # Marketing Surface (Home, Platform, About)
│   │   └── layout.tsx     # Public Shell (Navbar-based)
│   └── app/               # Product Surface (Dashboard, Audit)
│       └── layout.tsx     # Authenticated Shell (Sidebar-based)
├── components/
│   ├── ui/                # Reusable primitives (Card, Skeleton, etc.)
│   ├── layout/            # Global shell components (Navbar, Sidebar)
│   └── dashboard/         # Feature-specific widgets (ScoreCard)
├── lib/
│   ├── types.ts           # Strict Data Interfaces
│   └── utils.ts           # Tailwind class merger
└── data/
    └── mock.ts            # Structured JSON data source