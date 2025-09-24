# Project Context

## Overview
Daily AI Challenge is a public, shareable playground for 30 mini AI projects. Participants deploy once and unlock one route per day via Cursor prompts that modify code.

## Audience
- Devs doing a 30-day challenge
- They will deploy to Cloudflare Pages and share specific day URLs as portfolio pieces

## UX Goals
- Sidebar-first navigation with clear "Day n" labels
- Locked states visible; unlocking occurs only by code edits
- Clean, modern dark theme with legible type
- Project Canvas per day to build within
- Collapsible PromptPanel that reads Markdown when present

## Technical Architecture
- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: TailwindCSS with custom dark theme
- **Routing**: React Router v6 with dynamic imports
- **Deployment**: Cloudflare Pages + Pages Functions
- **Unlocking**: Code-only (no localStorage/URL params)

## Responsiveness
- Mobile-first design
- Sidebar becomes a slide-over drawer on small screens
- Responsive grid layouts for day cards

## Deployment
- Cloudflare Pages with Pages Functions
- Clear README for newcomers
- Sample API endpoint at `/api/hello`

## Key Features
- 30 day challenges with progressive difficulty
- Locked/unlocked state management
- Project Canvas for building within
- PromptPanel for reading challenge details
- Progress tracking
- Settings modal with project info
