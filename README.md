# 💖 Valentine's Heartbeat

A premium, interactive romantic proposal web application designed with a high-end aesthetic. This project combines modern web technologies with delightful animations to create a memorable experience for that special someone.

## ✨ Features

- **Interactive Proposal Logic:** A playful "No" button that intelligently dodges the cursor, making "Yes" the only true option.
- **Romantic Mode:** A dedicated toggle in the header that enhances the atmosphere with pulsating overlays, increased particle density, and glowing effects.
- **Dynamic Personalization:** A built-in setup screen allowing users to customize the recipient's name and a dedicated memory video URL.
- **Immersive Visuals:** 
  - **Floating Hearts:** Ambient background animations.
  - **Click Particles:** Burst effects on every interaction.
  - **Custom Glitter Cursor:** A smooth, spring-animated cursor trail.
  - **Glassmorphism:** Elegant UI components using frosted glass effects and high-contrast typography.
- **Celebratory State:** Full-screen confetti and a dedicated video section once the proposal is accepted.
- **Audio Support:** Ambient background music with a custom-styled toggle.

## 🚀 Tech Stack

- **React 19:** For building a robust and reactive user interface.
- **Framer Motion:** Powering all smooth transitions, spring physics, and complex layout animations.
- **Tailwind CSS:** For high-performance, utility-first styling and glassmorphism effects.
- **Vite:** Next-generation frontend tooling for an ultra-fast development experience.
- **Canvas Confetti:** For high-performance celebratory effects.
- **ESM.sh:** Leveraging modern ES Modules to load dependencies without a heavy build step.

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Local Installation

1. **Clone or Download:**
   Organize your files in a folder (e.g., `valentines-app/`). Ensure your structure matches:
   ```text
│   .env.local
│   .gitignore
│   index.html
│   metadata.json
│   package-lock.json
│   package.json
│   README.md
│   tsconfig.json
│   vite.config.ts
│
└───src
    │   App.tsx
    │   index.tsx
    │
    └───components
            ClickParticles.tsx
            CustomCursor.tsx
            FloatingHearts.tsx
            Header.tsx
            KissButton.tsx
            ProposalCard.tsx
            SetupScreen.tsx
            VideoSection.tsx
   ```

2. **Launch via Vite:**
   Navigate to the project root in your terminal and run:
   ```bash
   npx vite
   ```

3. **Open in Browser:**
   Visit the local URL provided by Vite (usually `http://localhost:5173`).

## 🎨 Customization

### Background Music
The app uses a default track. You can change the `src` attribute of the `<audio>` tag in `App.tsx` to use any direct audio link (webm, mp3, etc.).

### Videos
Users can input their own video links during setup. The app includes logic to automatically transform shared Google Drive and Dropbox links into direct streamable formats.

## 📜 License
This project is open-source and intended for personal, romantic use. Feel free to fork it and make it your own!

---
*Crafted with love and a little bit of magic.* 🌹
