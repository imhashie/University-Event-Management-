# IQRA EVENTS: Iqra University Event Registration Portal

A clean, responsive university event registration landing page built with **pure HTML5, CSS3, and basic JavaScript** (no frameworks or external UI libraries). Developed as a first-semester Computer Science Complex Computing Problem (CCP) project.

> **Disclaimer:** This is a front-end academic demonstration project. Sample event dates, contact email details, and form confirmations are for illustrative purposes only. No registration data is stored or sent to Iqra University.

## Folder Structure

```text
IQRA-Events/
├── index.html          # Main semantic HTML5 webpage
├── css/
│   └── style.css       # Responsive CSS3 stylesheet
├── js/
│   └── script.js       # Mobile menu, event quick-select, and form validation
├── images/
│   ├── logo.png        # Official Iqra University logo
│   ├── hero.jpg        # Iqra University auditorium hero backdrop
│   ├── technology.jpg  # Technology & Innovation Seminar card image
│   ├── workshop.jpg    # Web Development Workshop card image
│   └── sports.jpg      # University Sports Festival card image
└── README.md           # Project documentation and GitHub Pages guide
```

## Features

- **Responsive Sticky Navigation Bar:** Single-row layout with smooth section links and a compact mobile menu toggle.
- **Two-Column Hero Section:** Event introduction overlaid on a dark auditorium photograph alongside a prominent white registration card.
- **Registration Form with Validation:** Checks required fields (name, email, mobile number, registration number, department, event, and ticket category) and displays a local preview confirmation summary.
- **Upcoming Events Layout:** Featured split row for the main seminar plus a two-column pair below, each with a quick **Register** button that pre-selects the event inside the form.
- **Event Schedule Table:** Responsive HTML table with tabular numerals displaying illustrative sample dates, times, and venues.
- **About & Contact Sections:** Includes unordered (`<ul>`) and ordered (`<ol>`) lists plus clearly marked placeholder contact information.

## HTML5 Concepts Demonstrated

- Semantic structure: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Headings and text: `<h1>`, `<h2>`, `<h3>`, `<p>`, `<strong>`, `<em>`
- Media and navigation: `<img>`, `<a>`
- Lists: `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, `<dd>`
- Data table: `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`
- Form controls: `<form>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>`, `<button>`

## How to Run Locally

1. Download or clone the repository.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari). All CSS, JavaScript, and image files use relative paths (`./css/`, `./js/`, `./images/`).

## How to Deploy on GitHub Pages

1. Create a new public repository on GitHub (for example, `iqra-events`).
2. Upload `index.html`, the `css/`, `js/`, and `images/` folders, and `README.md` to the repository root.
3. Open **Settings** &rarr; **Pages** in your GitHub repository.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes and open the live GitHub Pages URL displayed at the top of the Pages settings page.

## Manual Testing Checklist

- [ ] Every navigation link scrolls smoothly to its matching section.
- [ ] Mobile navigation menu opens and closes cleanly on narrow screens.
- [ ] All five images (`logo.png`, `hero.jpg`, `technology.jpg`, `workshop.jpg`, `sports.jpg`) load properly with no broken frames.
- [ ] Clicking **Register** on any event card scrolls up and pre-selects that event.
- [ ] Empty or invalid fields show clear validation messages.
- [ ] Valid submissions display the local preview confirmation without claiming official submission.
- [ ] Layout stacks cleanly on laptop, tablet, and phone widths with no horizontal scrolling.
