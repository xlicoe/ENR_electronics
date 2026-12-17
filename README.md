# Basic Electronics & Laboratory — MIT OCW-Style Courseware Site

A **zero-build, pure HTML/CSS/JS** course website designed around **Curtis A. Meyer's *Basic Electronics: An Introduction to Electronics for Science Students* & *Carnegie Mellon Lab Manual***, styled after **MIT OpenCourseWare (`course_v2`)**.

Works both **locally** (double-click `index.html` with no server or CORS issues) and on **GitHub Pages / university web hosting**.

---

## Project Structure

```text
Electronics/
├── index.html               # Main MIT OCW-style application shell
├── css/
│   └── ocw-theme.css        # MIT OCW course_v2 design system + print worksheet stylesheet
├── data/
│   ├── course-config.js     # SINGLE centralized config: metadata, syllabus, schedule, datasheets, links
│   └── labs-data.js         # All 11 Curtis Meyer lab modules + Capstone project
├── js/
│   ├── storage.js           # Browser localStorage persistence for student lab checklists & scratchpad
│   ├── search.js            # Full-site instant search engine (⌘K / "/")
│   ├── renderers.js         # Modular page renderers (Home, Syllabus, Calendar, Labs, Download, etc.)
│   └── app.js               # Hash router, expandable nav, mobile drawers, filter controls
├── assets/images/
│   └── course-hero.jpg      # Lab bench hero photograph for MIT OCW course card
├── slides/                  # Drop lecture slide PDFs & readings here
├── labs/                    # Drop lab manual & pre-lab PDFs here
├── assignments/             # Drop problem sets, pop quizzes, keys & survival guides here
├── datasheets/              # Drop local component datasheet PDFs / bench guides here
└── source/                  # Drop Colab .ipynb notebooks & optional logo (e.g., BW_COE.jpeg) here
```

---

## Quick Customization Guide

### 1. Update Course Metadata, Term, Office Hours, or Policies
Open [`data/course-config.js`](data/course-config.js) and edit:
- `siteBrand`: institution name, department, optional `logoPath` (defaults gracefully to a geometric OCW emblem if `source/BW_COE.jpeg` is not present).
- `course`: course number (`PHY 245 & 245L`), term, meeting times, Moodle URL, syllabus PDF link.
- `instructor`: name, email, office, booking calendar URL.
- `syllabus`: grading table, lab notebook ink rules, and **AI Policy ("AI tools as skates, not crutches")**.

### 2. Publish Weekly Slides, Assignments, or Colab Notebooks
In `data/course-config.js`, under `phases → weeks → resources`, each file entry looks like:

```js
{
  title: "Slides EP06: BJT Physics, Operating Regions & Buffers",
  type: "pdf",          // "pdf" or "ipynb"
  category: "slides",   // "slides", "reading", "assignment", "prelab", "quiz", "exam", "project", "code"
  href: "slides/PHY245_EP06_BJT_Follower.pdf",
  size: "2.0 MB",
  status: "upcoming"    // Change to "published" once uploaded!
}
```

Flip `status: "upcoming"` to `status: "published"` whenever you drop the matching file into `slides/`, `labs/`, `assignments/`, or `source/`. Unreleased materials stay cleanly displayed as `(Upcoming)` without causing 404 links.

### 3. Edit Lab Procedures, Parts, or Pre-Lab Questions
Open [`data/labs-data.js`](data/labs-data.js) to edit any of the 11 Curtis Meyer lab modules (`lab-01` through `lab-11`) or the `capstone` module. Each lab supports:
- Interactive equipment & parts checklists (with `datasheetId` deep links into the Datasheet Library)
- Preliminary lab questions with toggleable concept hints
- Step-by-step procedures with crimson-highlighted italicized ink-in-notebook checkpoints
- Per-lab local browser scratchpad & one-click **Print Worksheet**

---

## Preview Locally or Deploy to GitHub Pages

- **Local preview**: Double-click `index.html` directly, or run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`.
- **GitHub Pages**: Push this repository to GitHub and enable **Settings → Pages → Deploy from branch (`main`, `/ (root)`)**. No build step or GitHub Actions required.
