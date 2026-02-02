🌐 Personal Portfolio Website

A modern, high-performance personal portfolio website built to showcase my projects, experience, and engineering approach through a clean, interactive, and visually engaging interface.

The site is designed with a strong focus on performance, accessibility, and maintainability, while incorporating subtle motion and visual effects to enhance the user experience without compromising usability.

🔗 Live Site: https://mattscript.vercel.app

✨ Features

Modern UI & Motion Design
Subtle animations, glowing gradients, and an interactive particle background powered by tsParticles, creating a polished but professional visual experience.

Dark & Light Mode Support
Fully theme-aware design using system and user preferences, with dynamic particle styling that adapts to the active color mode.

Component-Driven Architecture
Modular, reusable Vue components for navigation, hero sections, project listings, experience timelines, and layout structure.

Performance-Conscious Effects
Particle effects are dynamically loaded and optimized to avoid unnecessary bundle size and performance degradation.

Fully Responsive Layout
Optimized for desktop, tablet, and mobile devices with fluid layouts and adaptive spacing.

🛠️ Tech Stack

Vue 3 – Composition API with <script setup>

TypeScript – Strong type safety and improved maintainability

Nuxt – Routing, layouts, and optimized application structure

Tailwind CSS – Utility-first styling for responsive and consistent UI

tsParticles – Lightweight, configurable particle animation engine

Vercel – Fast, global deployment and hosting

🧠 Technical Highlights

Dynamic Particle Engine Loading
Particle scripts are imported asynchronously to reduce initial load time and improve runtime performance.

Theme-Aware Visual Effects
Particle colors, opacity, and link behavior dynamically update when switching between light and dark mode.

Clean Separation of Concerns
Layout, visuals, and logic are organized into clearly defined components and composables.

Scalable Design
Built with extensibility in mind—new sections, animations, or projects can be added without restructuring the codebase.

📁 Project Structure
components/
├── Navigation.vue
├── HeroSection.vue
├── ShortInfo.vue
├── Projects.vue
├── Experience.vue
└── Footer.vue

pages/
└── index.vue        # Main layout and page composition

assets/
└── styles/          # Global styles and theme configuration

🚀 Getting Started
Prerequisites

Node.js 18+

npm or pnpm

Installation
git clone https://github.com/yourusername/portfolio.git
cd portfolio
npm install

Development
npm run dev


Open http://localhost:3000 in your browser.

Production Build
npm run build
npm run preview

🎯 Purpose

This portfolio serves as both a personal brand site and a technical showcase, demonstrating how I approach frontend engineering, UI/UX decisions, performance optimization, and clean code structure.

Rather than focusing on flashy visuals alone, the goal is to balance aesthetic quality with engineering discipline—the same mindset I bring to production applications.

👨‍💻 Author

Fagoroye Ayobami
Frontend / Full-Stack Engineer

Portfolio: https://mattscript.vercel.app

GitHub: https://github.com/matthew0072-design

📄 License

This project is open source and available under the MIT License.