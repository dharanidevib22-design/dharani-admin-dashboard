#Northstar — Responsive Admin Dashboard
A polished, responsive admin dashboard built with semantic HTML, modern CSS, and vanilla JavaScript.

#Preview
Open index.html in a browser. No build tools or dependencies are required. Google Fonts are loaded from Google Fonts; the dashboard otherwise works offline.

#Features
Sidebar navigation with active/hover states and a mobile slide-in menu
Header search, profile, notifications, and action buttons
Four responsive KPI summary cards
Revenue chart and sales-channel donut visualization built with inline SVG/CSS
Recent orders table with horizontal scrolling on narrow screens
Recent activity feed and footer
CSV export for the sample recent orders
Toast feedback for interactive controls
Entrance, donut, and greeting animations; hover transitions and transforms
Reduced-motion support for accessibility
CSS concepts demonstrated
Flexbox: header, sidebar navigation, card internals, activity feed, footer
CSS Grid: app shell, KPI cards, chart/content columns, responsive sections
Advanced Grid: repeat(), minmax(), fractional sizing
Responsive design: desktop, tablet, and mobile breakpoints
Motion: transitions, transforms, @keyframes, and prefers-reduced-motion


#Project structure
responsive-admin-dashboard/
├── index.html
├── styles.css
├── script.js
└── README.md
Run locally
Download or clone this repository.
Open index.html in Chrome, Edge, Firefox, or Safari.
Resize the browser to inspect desktop, tablet, and mobile layouts.
GitHub submission
Create a new public GitHub repository (for example, responsive-admin-dashboard), then run:

git init
git add .
git commit -m "Build responsive admin dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/responsive-admin-dashboard.git
git push -u origin main

Replace YOUR-USERNAME with your GitHub username. Your repository URL will be:

https://github.com/YOUR-USERNAME/responsive-admin-dashboard

Screenshot checklist for submission
Capture these from your browser after opening index.html:

Desktop: viewport around 1440 × 900
Mobile: viewport around 390 × 844 (use browser responsive/device mode)
Hover/animation: capture a KPI card while hovered, a navigation item while hovered, and the entrance/chart animations. A short screen recording is ideal for showing the transitions and mobile menu.