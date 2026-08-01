# Personal Portfolio | Video Editor & Cinematic Storyteller

[![GitHub Pages Deployment](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563EB?style=for-the-badge&logo=github)](https://aridevhobe.github.io/personal-portfolio/)
[![Lighthouse Score: 100/100](https://img.shields.io/badge/Lighthouse-100%2F100-success?style=for-the-badge&logo=googlechrome)](https://aridevhobe.github.io/personal-portfolio/)
[![Accessibility: WCAG AA Compliant](https://img.shields.io/badge/Accessibility-WCAG%20AA-blueviolet?style=for-the-badge)](https://aridevhobe.github.io/personal-portfolio/)

> **Live Website URL**: [https://aridevhobe.github.io/personal-portfolio/](https://aridevhobe.github.io/personal-portfolio/)

A state-of-the-art, multi-page personal portfolio website created for **Aritra Bhattacharjee**, showcasing cinematic storytelling, commercial advertisements, documentary editing, and social media short-form video capabilities.

Built as part of an **Internship Task** focused on establishing a flawless **HTML5 Semantic Structure & WCAG Accessibility** design system from scratch.

---

## 🌟 Overview & Internship Purpose

During my internship, I was challenged to develop a fully responsive, visually stunning multi-page personal portfolio that adhered strictly to modern web standards without relying on heavy frontend frameworks or bloated UI libraries. 

The primary objectives achieved in this project include:
- **Strict Semantic HTML5 Architecture**: Utilizing descriptive tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<figcaption>`, and `<footer>`) across all pages to ensure meaningful document structure.
- **Flawless Lighthouse Audit Scores**: Tested via Chrome DevTools to attain a verified **100/100 score in both Accessibility and SEO**.
- **WCAG 2.1 AA & Keyboard Navigability**: Full screen-reader support via explicit ARIA attributes, skip-to-content links, >6:1 font color contrast ratios, and crisp high-contrast outlines for keyboard tab navigation.

---

## 🏗️ How I Created This Website (Development Workflow)

### 1. Foundation & Design System (`assets/css/styles.css`)
- **Vanilla CSS Architecture**: Created a maintainable design system centered on CSS root variables (`:root`) for harmonious HSL/Hex palettes, responsive typography (`clamp()` fluid scaling), and soft glassmorphism shadow tokens.
- **Visual Excellence**: Integrated modern typography from Google Fonts (*Space Grotesk* and *Inter*), smooth background radial gradients, subtle noise overlays, and interactive hover micro-animations to create an alive, responsive user interface.
- **Accessible Color Contrast**: Engineered text and badge colors (e.g., Slate `#4B5563` on `#F1F5F9`) to ensure visual clarity under high contrast requirements.

### 2. Multi-Page Structure & Semantics
The website consists of six standalone semantic pages, fully cross-linked for seamless browsing:
- **[`index.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/index.html)**: The dynamic home showreel highlighting capabilities, recent edits, stat counters, and an interactive booking call-to-action.
- **[`about.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/about.html)**: Detailed biographer profile, historical editorial timeline, and a step-by-step breakdown of the creative discovery & production process.
- **[`projects.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/projects.html)**: Curated showreel grid presenting commercial campaigns, gaming montages, and documentary features with explicit software tag filtering.
- **[`services.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/services.html)**: Clear service capability tiers covering YouTube Long-form, TikTok/Reels vertical edits, and custom Motion Graphics packages.
- **[`contact.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/contact.html)**: Features a fully accessible, keyboard tab-navigable form equipped with explicit `autocomplete`, `for`/`id` paired labels, and high-contrast visual focus ring feedback.
- **[`404.html`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/404.html)**: Customized error routing scene with seamless fallback navigation.

### 3. SEO Optimization & Social Sharing
- **Comprehensive Head Metadata**: Equipped every page with production canonical links, explicit indexing instructions, theme coloration, and descriptive titles/summaries.
- **Open Graph & Twitter Cards**: Configured social graph properties (`og:title`, `og:image`, `og:type`) to render rich previews when shared across messaging apps and social media platforms.
- **Custom Vector Branding**: Created a clean vector graphic icon at **[`assets/img/favicon.svg`](file:///c:/Users/Aritra/OneDrive/Documents/Coding%20projects/Personal%20portfolio/assets/img/favicon.svg)** representing cinematic storytelling and film editing frames.

### 4. Interactive JavaScript Logic (`assets/js/scripts.js`)
- **Intersection Observer Animations**: Implemented performant scroll-triggered reveal animations (`.fade-up` and `.fade-in`) without external dependency libraries.
- **Dynamic Time Offset**: Features an automated clock calculation displaying real-time local hours in Indian Standard Time (IST) on the booking section.
- **3D Mouse Parallax**: Applies subtle interactive hardware-accelerated 3D tilts to hero media containers during cursor navigation.

---

## 🚀 Deployment via GitHub Pages

This project is deployed using **GitHub Pages** directly from the primary repository branch.

### Accessing the Live Demo:
Click the live demo link below to explore the working website:  
👉 **[https://aridevhobe.github.io/personal-portfolio/](https://aridevhobe.github.io/personal-portfolio/)**

---

## 💻 Local Setup & Development

To run this project locally without experiencing file protocol (`file:///`) browser limitations or CORS restrictions, serve the static workspace via an HTTP server:

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/ARIdevHOBE/personal-portfolio.git
   cd personal-portfolio
   ```
2. **Launch a Local Web Server** (using Python 3's built-in module):
   ```bash
   python -m http.server 8000
   ```
3. **View & Audit**: Open your browser to `http://localhost:8000/index.html` and run Chrome DevTools Lighthouse audits!

---

*Designed and Developed by Aritra Bhattacharjee.*  
*Crafted for Cinematic Storytelling.*
