# Vision Atlas — Deep Learning for Computer Vision

An exam-oriented Computer Vision study website covering
the complete 12-week course syllabus.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?logo=github&logoColor=white)

## Live Website

**[Open Vision Atlas](https://23f3003492.github.io/Deep-Learning-for-Computer-Vision/)**

## About

Vision Atlas is a responsive study notebook designed for
learning and revising Deep Learning for Computer Vision.

The website organizes course material by Unit, Week and Topic,
with explanations, mathematical formulas, examples, diagrams
and reference links.

## Course Coverage

| Unit | Weeks | Main Topics |
|------|-------|-------------|
| 1 | 1–3 | Image processing, visual features, neural networks |
| 2 | 4–6 | CNNs, architectures, detection, segmentation |
| 3 | 7–8 | RNNs, video understanding, attention, transformers |
| 4 | 9–10 | Vision Transformers, GANs, VAEs |
| 5 | 11–12 | Diffusion models, contrastive learning, VLMs |

## Features

- 68 original lesson entries
- Unit-wise and week-wise navigation
- Mathematical equations
- Relevant diagrams and illustrations
- Image zoom
- Search functionality
- Bookmarks and study progress
- Light and dark themes
- Mobile-friendly responsive layout
- Print-friendly notes
- Automatic GitHub Pages deployment

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- SVG
- Browser Local Storage
- GitHub Actions
- GitHub Pages

No external framework or build process is required.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/23f3003492/Deep-Learning-for-Computer-Vision.git
cd Deep-Learning-for-Computer-Vision
```

Start a local development server:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

Alternatively, use the Live Server extension in VS Code.

## Repository Structure

```text
Deep-Learning-for-Computer-Vision/
├── index.html
├── assets/
│   ├── diagrams/
│   └── favicon.svg
├── css/
├── js/
├── content/
│   ├── unit-1.js
│   ├── unit-2.js
│   ├── unit-3.js
│   ├── unit-4.js
│   ├── unit-5.js
│   └── lessons.js
├── .github/workflows/deploy.yml
├── .gitignore
├── .nojekyll
└── README.md
```

## Deployment

The website is deployed using GitHub Pages and GitHub Actions.

1. Open repository Settings.
2. Navigate to Pages.
3. Select GitHub Actions as the deployment source.
4. Push changes to the main branch.

The deployment workflow runs automatically.

## References and Attribution

Original lecture references and external image attribution
are retained within the corresponding lessons.

External reference images may require internet access.
Third-party materials remain subject to their respective
copyright and licensing terms.

## Repository

https://github.com/23f3003492/Deep-Learning-for-Computer-Vision
