📋 Project Context for "Pill Time" Website
Project Goal: Build a high-performance, aesthetically "expensive" landing page for a mobile application called Pill Time. The app is an offline-first, privacy-focused medication tracker for Android built with React Native and Expo.

Design Aesthetic:

Theme: "Dark Mode Startup" (think Linear.app or Vercel).

Palette: zinc-950 background, zinc-50 text, with glowing blue-600 accents.

Vibe: Premium, trustworthy, and technical. Use smooth animations and gradients.

Tech Stack:

Framework: Next.js 14+ (App Router, TypeScript).

Styling: Tailwind CSS + clsx + tailwind-merge.

Animations: Framer Motion.

UI Components:

Shadcn UI: For base structure.

Aceternity UI: REQUIRED for specific sections (Hero Parallax, Container Scroll, Bento Grid, Infinite Cards).

Page Structure & Content:

Hero Section (Hero Parallax):

Use the HeroParallax component from Aceternity.

Display a waterfall of 15+ portrait screenshots (filenames provided below).

Headline: "Pill Time - The Private, Offline AI Health Companion."

Primary CTA (Call to Action):

A large, glowing button centered below the hero.

Text: "Download APK Free".

Subtext: "v1.0.0 • Android • No Ads".

Link: Points to GitHub Releases.

Tech Stack Ticker (Infinite Moving Cards):

Use InfiniteMovingCards component.

Show off the stack: "Expo", "Drizzle ORM", "SQLite", "Cloudflare", "NativeWind".

Product Showcase (Container Scroll):

Use ContainerScroll component.

Title: "Your Health Data, Secured Locally."

Image: A large landscape view of the Dashboard (use dashboard-dark.jpg centered on a black background).

Features Grid (Bento Grid):

Use BentoGrid component.

4 Items: "Offline Architecture", "Privacy by Design", "Secure AI Assistant", "Smart Inventory".

Each item must use an actual screenshot as the header image.

Image Assets Available in /public/images/:

Portrait: dashboard-dark.jpg, add-dark.jpg, chat-dark.jpg, history-dark.jpg, hub-dark.jpg, profile-dark.jpg (and their light mode versions).

Splash: splash.jpg.

Instructions for the AI:

Scaffold the page using app/page.tsx.

Create the UI components in components/ui/ (paste Aceternity code if needed).

Map the image filenames correctly to the Parallax and Bento Grid arrays.

Ensure the design is fully responsive (mobile-first).