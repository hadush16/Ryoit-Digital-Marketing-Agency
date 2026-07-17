# RYOIT Digital Marketing Agency

Welcome to the official repository for **RYOIT Digital Marketing Agency** — a modern, fully responsive, and highly dynamic web presence designed to help individuals and businesses grow in the digital world.

## 🚀 Overview

RYOIT is a comprehensive digital platform offering expertise in digital marketing, technology, online learning, and practical digital skills. This project contains the front-end codebase for the agency's primary website.

### ✨ Key Features

- **Dynamic Theming System**: Built-in Light and Dark themes with seamless switching, persistent local storage preferences, and system preference (`prefers-color-scheme`) detection.
- **Mobile-First Responsiveness**: Engineered with CSS Grid and Flexbox to ensure fluid layouts across all devices, from ultra-wide desktops to small mobile screens.
- **Modern UI/UX**: Premium aesthetic featuring 3D stylized branding, vibrant purple/blue gradients, interactive hover states, and smooth micro-animations.
- **AdSense Ready**: Fully integrated with Google AdSense meta tags, verification scripts, and `ads.txt` for immediate monetization.
- **Performance Optimized**: Lightweight architecture with minimized dependencies, ensuring fast load times and an excellent Core Web Vitals score.

## 🛠️ Technology Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+)
- **Styling**: Custom CSS Variables (Custom Properties), Bootstrap 5.3 Grid & Utilities
- **Animations**: AOS (Animate On Scroll)
- **Icons & Typography**: Bootstrap Icons, Google Fonts (Questrial, Noto Sans, Roboto)

## 📁 Project Structure

```text
/
├── index.html              # Main landing page
├── portfolio-details.html  # Portfolio showcase template
├── service-details.html    # Detailed services description
├── starter-page.html       # Clean layout starter
├── ads.txt                 # AdSense verification file
└── assets/
    ├── css/
    │   └── main.css        # Global styles, variables, theme definitions
    ├── js/
    │   ├── main.js         # Core interactivity (nav, scroll, plugins)
    │   └── theme.js        # Light/Dark mode utility logic
    ├── images/
    │   └── logo/           # RYOIT branding assets (favicon, 3D logo)
    └── vendor/             # Third-party libraries (Bootstrap, Swiper, etc.)
```

## 💻 Local Development

To run the site locally, simply serve the root directory using any local web server.

Using Python:
```bash
python -m http.server 3000
```

Using Node.js (`serve`):
```bash
npx serve .
```

Then, open your browser and navigate to `http://localhost:3000`.

## 🎨 Theme System Architecture

The site uses a robust, scalable CSS Variable approach for theming:

- **Dark Mode (Default)**: Variables are defined in the global `:root` scope to prioritize the brand's primary deep navy and neon purple aesthetics.
- **Light Mode**: Triggered by applying `data-theme="light"` to the `<body>` element. Variables are overridden to provide a clean, high-contrast reading experience.
- **State Management**: `theme.js` runs immediately on page load to prevent FOUC (Flash of Unstyled Content), reading user preference from `localStorage` or falling back to the OS system settings.

## 📜 License

This project is proprietary software belonging to RYOIT Digital Marketing Agency. All rights reserved.
