# User Stories — HTML & CSS

![HTML](https://img.shields.io/badge/HTML-5-orange?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-blue?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen)

> También disponible en [Español](README.es.md)

---

A personal portfolio project developed over three weeks as part of a web development workshop. Each week builds on the previous one, progressively adding structure, visual design, responsiveness, and interactivity.

---

## Table of Contents

- [Project Structure](#project-structure)
- [Week by Week](#week-by-week)
- [How to Run](#how-to-run)

---

## Project Structure

```
User_Stories_Html_CSS/
├── Week_One/        # Base HTML structure
├── Week_Two/        # Visual design with CSS
├── Week_three/      # Responsive layout + JavaScript
└── README.md
```

Each week folder contains the same two pages (`index.html` and `pets.html`) along with their static assets, showing the evolution of the project at each stage.

---

## Week by Week

### Week One — HTML Structure

The foundation of the portfolio. Pure semantic HTML with no styles applied. Focuses on correctly structuring the content: navigation header, about me section, projects list, contact form, and a separate pets gallery page.

**Key concepts:** semantic tags, document structure, forms, internal links.

---

### Week Two — CSS & Visual Design

Styles are applied on top of the Week One structure. The visual identity is defined here: dark theme, purple accent color, CSS custom properties, Flexbox for layout, and CSS Grid for the projects and pets gallery.

**Key concepts:** CSS variables in `:root`, Flexbox, CSS Grid, hover transitions, sticky header with backdrop blur, custom scrollbar.

---

### Week Three — Responsive Design & JavaScript

The Week Two site is made fully responsive and brought to life with JavaScript. Media queries handle layout changes across screen sizes, and a `script.js` file adds the first layer of interactivity.

**Key concepts:** media queries (mobile / tablet / desktop), relative units (`rem`), hamburger menu, welcome banner, toggle button, form confirmation feedback, minified CSS (`style.min.css`).

#### Breakpoints

| Breakpoint | Layout |
|---|---|
| Desktop (> 1024px) | 3-column project grid, mosaic pet gallery |
| Tablet (≤ 1024px) | 2-column project grid, 3-column pet gallery |
| Mobile (≤ 768px) | 1-column layout, hamburger nav, stacked footer |
| Small mobile (≤ 480px) | Reduced font sizes, single-column pet gallery |

#### JavaScript Interactions

- **Welcome banner** — shown on load, dismissed with a close button.
- **Hamburger menu** — toggles navigation on mobile, closes on link click.
- **Toggle info button** — shows or hides an extra paragraph in the about section.
- **Contact form** — displays a green confirmation message for 4 seconds on submit.

---

## How to Run

No build tools or dependencies required. Open any `index.html` directly in a browser.

```bash
# Clone the repository
git clone https://github.com/Zerik-Official/User_Stories_Html_CSS
cd User_Stories_Html_CSS

# Open a specific week
open Week_three/index.html        # macOS
start Week_three/index.html       # Windows
xdg-open Week_three/index.html    # Linux
```

Or serve it locally with Python:

```bash
cd Week_three
python -m http.server 8000
# Visit http://localhost:8000
```
