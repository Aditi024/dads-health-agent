# Dad's Health Agent — Plan

## Overview
A mobile-first, light-mode PWA health companion for a senior Indian vegetarian father (born 1960).
Focused on diabetes remission support, heart health, daily habits, medication tracking, and food guidance.

## Status: v1 Complete

### Completed Features
- [x] Time-aware home dashboard (morning/afternoon/evening)
- [x] Daily greeting ("Good morning, Papa") with motivational quote
- [x] One-tap daily goal tracking (walk, food, water, stretch, medicines)
- [x] Daily streak counter with warm messaging
- [x] "Did You Know?" rotating health nugget
- [x] Medication Manager (view, add, edit, delete, mark as taken)
- [x] 6 preloaded medicines with timing groups
- [x] Today's Plate — daily meal suggestions from weekly plan
- [x] Profile page with BMI calculator
- [x] BMI-based weekly meal plan (3 plans: weight management, balanced, nourishing)
- [x] 7-day meal plan view with today highlighted
- [x] 14 Indian vegetarian recipes with tags and "why it's good for you"
- [x] 8 gentle senior-friendly workouts with safety notes
- [x] Food guide (16 recommended + 8 to limit) with explanations
- [x] 30 motivational messages for Indian fathers
- [x] 24 rotating health facts
- [x] 6 education topics (walking, protein, fiber, strength, sleep, stress)
- [x] PWA manifest and service worker
- [x] 8 AM morning notification support
- [x] 4-tab bottom navigation (Home, Medicines, Recipes, More)
- [x] Light mode only, 20px base font, bold text, high contrast
- [x] Disclaimer on every relevant page

### Future Scope
- [ ] Blood sugar logging (manual entry)
- [ ] Weight tracking over time
- [ ] Doctor notes section
- [ ] Push notification reminders
- [ ] Medicine adherence insights/charts
- [ ] Multi-language support (Hindi)

## Tech Stack
- Next.js 16 (App Router) + React 19
- Tailwind CSS 4
- TypeScript
- localStorage for persistence
- PWA (manifest + service worker)

## Content Guardrails
- Uses "diabetes remission support" — never "reversal" or "cure"
- No medication advice beyond tracking
- Disclaimer present: educational and habit-support only
- Non-judgmental tone for foods to limit
