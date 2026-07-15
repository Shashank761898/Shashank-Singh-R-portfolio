# Premium Java Developer Portfolio Website

A futuristic, high-performance personal portfolio website designed to impress recruiters, hiring managers, and tech teams. The architecture combines modern animations, clean glassmorphism styling, and responsive UI structures to present a professional developer identity.

## Live Demo & Host
- Deployed on **Vercel**
- Target domain: `shashanksingh.dev`

---

## 🎨 Theme & Styling System
- **Dark Mode Palette**: Soft, premium dark background (`#0F172A`), card layers (`#1E293B`), primary blue (`#3B82F6`), cyan (`#06B6D4`), and accent purple (`#8B5CF6`) gradients.
- **Light Mode Palette**: Clean background (`#F8FAFC`), card layers (`#FFFFFF`), primary blue (`#2563EB`), and accent purple (`#7C3AED`).
- **Glassmorphism**: Backdrop blur filters (`backdrop-blur-md`), glowing borders, and drop shadows to establish depth.
- **Text-Selection Lock**: Prevents accidental text selection highlights across headings, navigation links, buttons, and card text while preserving select capabilities inside textareas/forms.

---

## ✨ Features & Architecture

### 1. Hero Landing & Typography
- Large circular frame showing your real professional headshot, styled with concentric spinning gradient borders and outer pulse rings.
- Clean typing animation cycling through key roles: `Java Full Stack Developer`, `Software Engineer`, `Problem Solver`, and `Open Source Learner` using isolated states to prevent rendering layout shifts.

### 2. Sticky Glassmorphism Navbar
- Locked, constant-height sticky header (`py-4`) with scroll progress indicators.
- Smooth transitions and active-section highlighting.

### 3. About & Terminal Simulator
- Interactively outputs core developer profiles and system connection sequences on load.
- Uses viewport-scoped `scrollTop` controls instead of window-level scrolling to prevent page jumps on startup.

### 4. Interactive Projects & Timeline
- Project grid with hover glow effects and 3D card tilt triggers.
- Detailed modal popups containing technical overviews, features, and source repository buttons.
- Chronological Experience Timeline detailing intern positions and academic tracks.

### 5. Certifications & Achievements
- Dedicated grid showcasing key credentials:
  - **Oracle Certified Professional: Java SE 17 Developer**
  - **Spring Boot & Spring Framework Masterclass**
  - **AWS Certified Cloud Practitioner**
  - **HackerRank Advanced Skill Certifications**

### 6. GitHub Integration & Live Stats
- MutationObserver syncs stats graphic URLs dynamically with your light/dark system theme selection.

### 7. Form submissions with Confetti
- EmailJS integration for direct form mailing.
- Fallback `mailto:` system that opens pre-filled user mail clients if config keys are empty.
- Successful triggers release a particle spray of success confetti.

---

## 🛠️ Technology Stack
- **Framework**: Next.js 16 (App Router, static prerendering)
- **Library**: React 19, TypeScript
- **Styling**: Tailwind CSS v4, PostCSS
- **Animations**: Framer Motion 12
- **Vector background**: Three.js / WebGL canvas
- **Contact integration**: EmailJS SDK
- **Icons**: Lucide React, React Icons

---

## 🚀 Getting Started

### Local Setup
1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Run the local development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view in browser.

### Production Compiles
Generate the optimized production bundle:
```bash
npm run build
```
The application compiles cleanly into static HTML assets, ready to host on platforms like Vercel.
